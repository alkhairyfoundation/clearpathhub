'use strict';

/**
 * Idempotent seed runner for the Primary 1 - SS 2 entrance examination catalogue.
 *
 * Usage (from the repository root):
 *   node scripts/populate-entrance-exams.js --check      # validate + report (default, no writes)
 *   node scripts/populate-entrance-exams.js --apply      # validate, seed Neon, mirror to Supabase
 *   node scripts/populate-entrance-exams.js --verify     # read-only Neon/Supabase audit
 *   node scripts/populate-entrance-exams.js --mirror-only # retry Supabase mirror from Neon
 *
 * The catalog is authored in scripts/entrance-data/*.js. No existing exam,
 * application, question or analytics row is modified or deleted.
 */

const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env.local') });

const { Pool } = require('pg');
const { createClient } = require('@supabase/supabase-js');
const { v5: uuidv5 } = require('uuid');
const { CATALOGUE, EXAMS, quotaFor } = require('./entrance-data');

const MODE = process.argv[2] || '--check';
const VALID_MODES = new Set(['--check', '--apply', '--verify', '--mirror-only']);
if (!VALID_MODES.has(MODE)) {
  console.error(`Unknown mode: ${MODE}. Use ${[...VALID_MODES].join(', ')}`);
  process.exit(1);
}

const STABLE_NAMESPACE = uuidv5('6ba7b811-9dad-11d1-80b4-00c04fd430c8', uuidv5.URL); // fixed namespace URL
const SEED_NAMESPACE = uuidv5('eduhub-entrance-p1-ss2-2026-2027', STABLE_NAMESPACE);
const LEGACY_EXAM_TITLES = [
  'JSS1 Entrance Exam 2026/2027',
  'JSS1 Entrance Exams',
  'JSS2 ENTRANCE EXAM',
  'Primary 5 Entrance Exam',
  'SS2 ENTRANCE EXAM',
];
const ALLOWED_LEVELS = new Set(['PRIMARY', 'JSS', 'SS1', 'SS2', 'SS3']);
const ALLOWED_DIFFICULTIES = new Set(['EASY', 'MEDIUM', 'HARD', 'VERY_HARD']);

function stableUuid(label) {
  return uuidv5(label, SEED_NAMESPACE);
}

// Stable comparison across pg (Date objects) and supabase-js (ISO strings).
function canonical(value) {
  if (value instanceof Date) return value.toISOString().slice(0, 19);
  if (Array.isArray(value)) return value.map(canonical);
  if (value && typeof value === 'object') {
    const out = {};
    for (const key of Object.keys(value).sort()) out[key] = canonical(value[key]);
    return out;
  }
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/.test(value)) {
    return value.slice(0, 19);
  }
  return value;
}

function sameRows(neonRows, supabaseRows) {
  return JSON.stringify(canonical(neonRows)) === JSON.stringify(canonical(supabaseRows));
}

function validateCatalogue() {
  const errors = [];
  const seenQuestionText = new Map();
  const seenCodes = new Set();
  if (CATALOGUE.length !== 11) errors.push(`Expected 11 exams, found ${CATALOGUE.length}`);

  for (const exam of CATALOGUE) {
    const definition = EXAMS.find((item) => item.key === exam.key);
    if (!definition) {
      errors.push(`${exam.key}: no exam definition`);
      continue;
    }
    if (!ALLOWED_LEVELS.has(exam.level)) errors.push(`${exam.key}: invalid level ${exam.level}`);
    if (exam.academicYear !== '2026/2027') errors.push(`${exam.key}: unexpected academic year ${exam.academicYear}`);
    if (exam.totalQuestions !== 40) errors.push(`${exam.key}: totalQuestions ${exam.totalQuestions}`);
    if (exam.passingScore !== 50) errors.push(`${exam.key}: passingScore ${exam.passingScore}`);
    if (seenCodes.has(exam.code)) errors.push(`${exam.key}: duplicate code ${exam.code}`);
    seenCodes.add(exam.code);

    const expectedQuota = quotaFor(definition);
    const counts = {};
    const difficulties = {};
    const positions = new Set();
    if (!Array.isArray(exam.questions) || exam.questions.length !== 40) {
      errors.push(`${exam.key}: expected 40 questions, found ${exam.questions ? exam.questions.length : 0}`);
    }
    exam.questions.forEach((question, index) => {
      const prefix = `${exam.key}#${index}`;
      counts[question.subject] = (counts[question.subject] || 0) + 1;
      difficulties[question.difficultyLevel] = (difficulties[question.difficultyLevel] || 0) + 1;
      if (question.orderIndex !== index) errors.push(`${prefix}: orderIndex ${question.orderIndex}, expected ${index}`);
      if (positions.has(question.orderIndex)) errors.push(`${prefix}: duplicate orderIndex`);
      positions.add(question.orderIndex);
      if (!exam.subjects.includes(question.subject)) errors.push(`${prefix}: subject ${question.subject} not in exam subjects`);
      if (!ALLOWED_DIFFICULTIES.has(question.difficultyLevel)) errors.push(`${prefix}: difficulty ${question.difficultyLevel}`);
      if (!Array.isArray(question.options) || question.options.length !== 4) errors.push(`${prefix}: options length ${question.options ? question.options.length : 0}`);
      if (new Set(question.options).size !== 4) errors.push(`${prefix}: duplicate option text`);
      if (!Number.isInteger(question.correctAnswer) || question.correctAnswer < 0 || question.correctAnswer > 3) errors.push(`${prefix}: bad correctAnswer`);
      if (!question.question || !question.explanation || !question.topic || !question.subtopic) errors.push(`${prefix}: incomplete metadata`);
      if (question.options && question.options[question.correctAnswer] === undefined) errors.push(`${prefix}: answer out of range`);
      const key = question.question.trim().toLowerCase();
      if (seenQuestionText.has(key)) errors.push(`${prefix}: duplicate question text with ${seenQuestionText.get(key)}`);
      seenQuestionText.set(key, prefix);
    });
    for (const subject of exam.subjects) {
      const expected = typeof expectedQuota === 'number' ? expectedQuota : expectedQuota[subject];
      if ((counts[subject] || 0) !== expected) errors.push(`${exam.key}/${subject}: ${counts[subject] || 0} questions, expected ${expected}`);
    }
    for (const [level, count] of Object.entries(definition.difficulty)) {
      if ((difficulties[level] || 0) !== count) errors.push(`${exam.key}/${level}: ${difficulties[level] || 0}, expected ${count}`);
    }
  }
  return errors;
}

function neonPool() {
  const connectionString = process.env.NEON_DATABASE_URL;
  if (!connectionString) throw new Error('NEON_DATABASE_URL is not set');
  return new Pool({ connectionString });
}

function supabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error('Supabase URL/anon key is not set');
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

async function legacySnapshot(pool) {
  const { rows } = await pool.query(
    `SELECT e.id, e.title, COUNT(DISTINCT q.id)::int AS questions,
            COUNT(DISTINCT a.id)::int AS applications,
            COUNT(DISTINCT a.answers)::int AS answer_sets
     FROM entrance_exams e
     LEFT JOIN entrance_questions q ON q.exam_id = e.id
     LEFT JOIN entrance_applications a ON a.exam_id = e.id
     WHERE e.title = ANY($1::text[])
     GROUP BY e.id, e.title ORDER BY e.title`,
    [LEGACY_EXAM_TITLES],
  );
  return rows;
}

function snapshotsEqual(before, after) {
  return JSON.stringify(before) === JSON.stringify(after);
}

async function reportNeonState(pool) {
  const { rows } = await pool.query(
    `SELECT e.id, e.title, e.level, e.total_questions, COUNT(q.id)::int AS question_count
     FROM entrance_exams e LEFT JOIN entrance_questions q ON q.exam_id = e.id
     WHERE e.title = ANY($1::text[])
     GROUP BY e.id, e.title, e.level, e.total_questions ORDER BY e.title`,
    [CATALOGUE.map((exam) => exam.title)],
  );
  return rows;
}

async function checkNeon(pool) {
  const legacy = await legacySnapshot(pool);
  console.log('Neon legacy snapshot:');
  console.log(JSON.stringify(legacy, null, 2));
  console.log('Neon seeded-exam state:');
  console.log(JSON.stringify(await reportNeonState(pool), null, 2));
}

async function applyNeon(pool) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const before = await legacySnapshot(client);

    for (const exam of CATALOGUE) {
      const examId = stableUuid(`exam:${exam.key}`);
      await client.query(
        `INSERT INTO entrance_exams
           (id, title, description, level, academic_year, exam_date, duration_minutes,
            passing_score, total_questions, is_published, is_active, created_by,
            created_at, shuffle_questions, require_fullscreen, prevent_tab_switch,
            max_tab_switches, subjects)
         VALUES ($1, $2, $3, $4, $5, NULL, $6, $7, $8, TRUE, TRUE, NULL, NOW(),
                 FALSE, FALSE, FALSE, 3, $9::text[])
         ON CONFLICT (id) DO NOTHING`,
        [examId, exam.title, exam.description, exam.level, exam.academicYear,
          exam.durationMinutes, exam.passingScore, exam.totalQuestions, exam.subjects],
      );

      const expiry = new Date();
      expiry.setDate(expiry.getDate() + 90);
      await client.query(
        `INSERT INTO entrance_codes (id, exam_id, code, max_uses, used_count, is_active, expires_at, created_at)
         VALUES ($1, $2, $3, 100, 0, TRUE, $4, NOW())
         ON CONFLICT (id) DO NOTHING`,
        [stableUuid(`code:${exam.key}`), examId, exam.code, expiry.toISOString().slice(0, 19).replace('T', ' ')],
      );

      for (const question of exam.questions) {
        await client.query(
          `INSERT INTO entrance_questions
             (id, exam_id, question, question_image, options, option_images, correct_answer,
              points, question_type, subject, created_at, subtopic, explanation,
              difficulty_level, topic, order_index)
           VALUES ($1, $2, $3, NULL, $4::text[], NULL, $5, 1, 'multiple_choice', $6, NOW(),
                   $7, $8, $9, $10, $11)
           ON CONFLICT (id) DO NOTHING`,
          [stableUuid(`question:${exam.key}:${question.orderIndex}`), examId,
            question.question, question.options, question.correctAnswer,
            question.subject, question.subtopic, question.explanation,
            question.difficultyLevel, question.topic, question.orderIndex],
        );
      }
    }

    const after = await legacySnapshot(client);
    if (!snapshotsEqual(before, after)) {
      throw new Error(`Legacy snapshot changed during apply: ${JSON.stringify({ before, after })}`);
    }
    await client.query('COMMIT');
    console.log('Neon apply committed. Legacy snapshot unchanged.');
    console.log(JSON.stringify(await reportNeonState(pool), null, 2));
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

async function mirrorSupabase(pool) {
  const supabase = supabaseClient();
  let failures = 0;
  for (const exam of CATALOGUE) {
    const examId = stableUuid(`exam:${exam.key}`);
    const { rows } = await pool.query(
      `SELECT id, title, description, level, academic_year, exam_date, duration_minutes,
              passing_score, total_questions, is_published, is_active, created_by,
              created_at, shuffle_questions, require_fullscreen, prevent_tab_switch,
              max_tab_switches, subjects
       FROM entrance_exams WHERE id = $1`,
      [examId],
    );
    if (!rows.length) throw new Error(`${exam.key}: exam missing from Neon; run --apply first`);
    const examRow = rows[0];
    const result = await supabase.from('entrance_exams').upsert(examRow, { onConflict: 'id' });
    if (result.error) {
      failures++;
      console.error(`Mirror exam ${exam.key} failed: ${result.error.message}`);
      continue;
    }

    const codeRows = await pool.query(
      `SELECT id, exam_id, code, max_uses, used_count, is_active, expires_at, created_at
       FROM entrance_codes WHERE exam_id = $1`,
      [examId],
    );
    for (const row of codeRows.rows) {
      const mirrored = await supabase.from('entrance_codes').upsert(row, { onConflict: 'id' });
      if (mirrored.error) {
        failures++;
        console.error(`Mirror code ${exam.key} failed: ${mirrored.error.message}`);
      }
    }

    const questionRows = await pool.query(
      `SELECT id, exam_id, question, question_image, options, option_images, correct_answer,
              points, question_type, subject, created_at, subtopic, explanation,
              difficulty_level, topic, order_index
       FROM entrance_questions WHERE exam_id = $1 ORDER BY order_index`,
      [examId],
    );
    if (questionRows.rows.length !== 40) {
      failures++;
      console.error(`Mirror ${exam.key}: Neon has ${questionRows.rows.length} questions, expected 40`);
      continue;
    }
    const mirrored = await supabase.from('entrance_questions').upsert(questionRows.rows, { onConflict: 'id' });
    if (mirrored.error) {
      failures++;
      console.error(`Mirror questions ${exam.key} failed: ${mirrored.error.message}`);
    } else {
      console.log(`Mirrored ${exam.key}: exam, code, 40 questions`);
    }
  }
  if (failures) throw new Error(`Supabase mirror finished with ${failures} error(s)`);
}

async function verify() {
  const pool = neonPool();
  const supabase = supabaseClient();
  try {
    const problems = [];
    console.log('Neon legacy snapshot (expected to be unchanged):');
    console.log(JSON.stringify(await legacySnapshot(pool), null, 2));
    for (const exam of CATALOGUE) {
      const examId = stableUuid(`exam:${exam.key}`);
      const n = await pool.query(
        `SELECT e.*, COUNT(q.id)::int AS question_count,
                COUNT(DISTINCT q.order_index)::int AS distinct_positions,
                COUNT(DISTINCT c.id)::int AS code_count
         FROM entrance_exams e
         LEFT JOIN entrance_questions q ON q.exam_id = e.id
         LEFT JOIN entrance_codes c ON c.exam_id = e.id
         WHERE e.id = $1 GROUP BY e.id`,
        [examId],
      );
      const row = n.rows[0];
      if (!row) {
        problems.push(`${exam.key}: exam missing in Neon`);
        continue;
      }
      const actual = {
        title: row.title,
        level: row.level,
        academicYear: row.academic_year,
        totalQuestions: row.total_questions,
        questionCount: row.question_count,
        distinctPositions: row.distinct_positions,
        codeCount: row.code_count,
      };
      const expected = {
        title: exam.title,
        level: exam.level,
        academicYear: exam.academicYear,
        totalQuestions: 40,
        questionCount: 40,
        distinctPositions: 40,
        codeCount: 1,
      };
      if (JSON.stringify(actual) !== JSON.stringify(expected)) problems.push(`${exam.key}: ${JSON.stringify(actual)}`);

      const detail = await pool.query(
        `SELECT COUNT(*) FILTER (WHERE question_type <> 'multiple_choice')::int AS bad_type,
                COUNT(*) FILTER (WHERE points <> 1)::int AS bad_points,
                COUNT(*) FILTER (WHERE correct_answer < 0 OR correct_answer > 3)::int AS bad_answer,
                COUNT(*) FILTER (WHERE options IS NULL OR array_length(options, 1) <> 4)::int AS bad_options,
                COUNT(*) FILTER (WHERE difficulty_level NOT IN ('EASY','MEDIUM','HARD','VERY_HARD'))::int AS bad_difficulty,
                COUNT(*) FILTER (WHERE subject IS NULL OR topic IS NULL OR explanation IS NULL)::int AS bad_metadata
         FROM entrance_questions WHERE exam_id = $1`,
        [examId],
      );
      for (const [key, value] of Object.entries(detail.rows[0])) {
        if (Number(value) !== 0) problems.push(`${exam.key}: ${key}=${value}`);
      }

      const questionColumns = 'id,exam_id,question,options,correct_answer,points,question_type,subject,topic,subtopic,explanation,difficulty_level,order_index';
      const neonQuestions = (await pool.query(
        `SELECT ${questionColumns} FROM entrance_questions WHERE exam_id = $1 ORDER BY order_index`,
        [examId],
      )).rows;
      const codeColumns = 'id,exam_id,code,max_uses,used_count,is_active,expires_at';
      const neonCodes = (await pool.query(
        `SELECT ${codeColumns} FROM entrance_codes WHERE exam_id = $1`,
        [examId],
      )).rows;

      const sExam = await supabase.from('entrance_exams').select('id,title,total_questions,level,is_published,is_active,subjects').eq('id', examId).maybeSingle();
      const sQuestions = await supabase.from('entrance_questions').select(questionColumns).eq('exam_id', examId).order('order_index');
      const sCodes = await supabase.from('entrance_codes').select(codeColumns).eq('exam_id', examId);
      const supaQuestionCount = sQuestions.data ? sQuestions.data.length : sQuestions.count;
      const supaCodeCount = sCodes.data ? sCodes.data.length : sCodes.count;
      if (sExam.error || !sExam.data) problems.push(`${exam.key}: Supabase exam missing (${sExam.error?.message || 'no row'})`);
      if (sQuestions.error || supaQuestionCount !== 40) problems.push(`${exam.key}: Supabase questions ${supaQuestionCount ?? sQuestions.error?.message}`);
      if (sCodes.error || supaCodeCount !== 1) problems.push(`${exam.key}: Supabase codes ${supaCodeCount ?? sCodes.error?.message}`);
      if (!sExam.error && sExam.data) {
        const expectedExam = {
          id: examId, title: exam.title, total_questions: 40, level: exam.level,
          is_published: true, is_active: true, subjects: exam.subjects,
        };
        if (!sameRows([expectedExam], [sExam.data])) problems.push(`${exam.key}: Supabase exam metadata differs`);
      }
      if (!sQuestions.error) {
        if (!sameRows(neonQuestions, sQuestions.data || [])) problems.push(`${exam.key}: Supabase question content differs from Neon`);
      }
      if (!sCodes.error) {
        if (!sameRows(neonCodes, sCodes.data || [])) problems.push(`${exam.key}: Supabase code content differs from Neon`);
        const code = (sCodes.data || [])[0];
        if (code && (code.code !== exam.code || !code.is_active || code.used_count !== 0 || code.max_uses !== 100)) {
          problems.push(`${exam.key}: unexpected entrance code ${JSON.stringify(code)}`);
        }
      }
      console.log(`${exam.key}: Neon ${row.question_count}/40, Supabase ${supaQuestionCount ?? '?'} questions, ${supaCodeCount ?? '?'} code(s)`);
    }
    if (problems.length) {
      console.error('\nVerification FAILED:\n' + problems.join('\n'));
      process.exitCode = 1;
    } else {
      console.log('\nVerification PASSED: 11 exams x 40 questions + 1 code each in Neon and Supabase.');
    }
  } finally {
    await pool.end();
  }
}

(async () => {
  const errors = validateCatalogue();
  if (errors.length) {
    console.error(`Catalogue validation FAILED (${errors.length} issues):\n${errors.join('\n')}`);
    process.exit(1);
  }
  console.log(`Catalogue validation PASSED: ${CATALOGUE.length} exams x 40 questions = 440 MCQs.`);

  if (MODE === '--verify') {
    await verify();
    return;
  }

  const pool = neonPool();
  try {
    if (MODE === '--check') {
      await checkNeon(pool);
      return;
    }
    if (MODE === '--apply') {
      await applyNeon(pool);
      await mirrorSupabase(pool);
      console.log('Apply + Supabase mirror complete.');
      return;
    }
    if (MODE === '--mirror-only') {
      await mirrorSupabase(pool);
      console.log('Supabase mirror retry complete.');
      return;
    }
  } finally {
    await pool.end();
  }
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
