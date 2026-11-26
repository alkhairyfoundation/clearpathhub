'use strict';

// Shared definitions for the Primary 1 - SS 2 entrance exam question catalogue.
// All content is authored specifically for this catalogue; nothing is copied
// from the existing diagnostic PDFs or question_bank seeds.

const EXAMS = [
  {
    key: 'P1', title: 'Primary 1 Entrance Examination', level: 'PRIMARY',
    description: 'Entrance assessment for admission into Primary 1 (Basic 1).',
    durationMinutes: 60, code: 'P1EN26',
    subjects: ['MATHEMATICS', 'ENGLISH', 'BASIC SCIENCE', 'VERBAL REASONING', 'QUANTITATIVE REASONING'],
    difficulty: { EASY: 26, MEDIUM: 14, HARD: 0, VERY_HARD: 0 },
  },
  {
    key: 'P2', title: 'Primary 2 Entrance Examination', level: 'PRIMARY',
    description: 'Entrance assessment for admission into Primary 2 (Basic 2).',
    durationMinutes: 60, code: 'P2EN26',
    subjects: ['MATHEMATICS', 'ENGLISH', 'BASIC SCIENCE', 'VERBAL REASONING', 'QUANTITATIVE REASONING'],
    difficulty: { EASY: 24, MEDIUM: 16, HARD: 0, VERY_HARD: 0 },
  },
  {
    key: 'P3', title: 'Primary 3 Entrance Examination', level: 'PRIMARY',
    description: 'Entrance assessment for admission into Primary 3 (Basic 3).',
    durationMinutes: 60, code: 'P3EN26',
    subjects: ['MATHEMATICS', 'ENGLISH', 'BASIC SCIENCE', 'VERBAL REASONING', 'QUANTITATIVE REASONING'],
    difficulty: { EASY: 12, MEDIUM: 24, HARD: 4, VERY_HARD: 0 },
  },
  {
    key: 'P4', title: 'Primary 4 Entrance Examination', level: 'PRIMARY',
    description: 'Entrance assessment for admission into Primary 4 (Basic 4).',
    durationMinutes: 60, code: 'P4EN26',
    subjects: ['MATHEMATICS', 'ENGLISH', 'BASIC SCIENCE', 'VERBAL REASONING', 'QUANTITATIVE REASONING'],
    difficulty: { EASY: 12, MEDIUM: 24, HARD: 4, VERY_HARD: 0 },
  },
  {
    key: 'P5', title: 'Primary 5 Entrance Examination', level: 'PRIMARY',
    description: 'Entrance assessment for admission into Primary 5 (Basic 5).',
    durationMinutes: 60, code: 'P5EN26',
    subjects: ['MATHEMATICS', 'ENGLISH', 'BASIC SCIENCE', 'VERBAL REASONING', 'QUANTITATIVE REASONING'],
    difficulty: { EASY: 8, MEDIUM: 24, HARD: 8, VERY_HARD: 0 },
  },
  {
    key: 'P6', title: 'Primary 6 Entrance Examination', level: 'PRIMARY',
    description: 'Entrance assessment for admission into Primary 6 (Basic 6).',
    durationMinutes: 60, code: 'P6EN26',
    subjects: ['MATHEMATICS', 'ENGLISH', 'BASIC SCIENCE', 'VERBAL REASONING', 'QUANTITATIVE REASONING'],
    difficulty: { EASY: 8, MEDIUM: 24, HARD: 8, VERY_HARD: 0 },
  },
  {
    key: 'J1', title: 'JSS 1 Entrance Examination', level: 'JSS',
    description: 'Entrance assessment for admission into Junior Secondary School 1.',
    durationMinutes: 90, code: 'J1EN26',
    subjects: ['MATHEMATICS', 'ENGLISH', 'BASIC SCIENCE', 'BUSINESS STUDIES', 'PRE-VOCATIONAL STUDIES'],
    difficulty: { EASY: 4, MEDIUM: 20, HARD: 16, VERY_HARD: 0 },
  },
  {
    key: 'J2', title: 'JSS 2 Entrance Examination', level: 'JSS',
    description: 'Entrance assessment for admission into Junior Secondary School 2.',
    durationMinutes: 90, code: 'J2EN26',
    subjects: ['MATHEMATICS', 'ENGLISH', 'BASIC SCIENCE', 'BUSINESS STUDIES', 'PRE-VOCATIONAL STUDIES'],
    difficulty: { EASY: 4, MEDIUM: 20, HARD: 16, VERY_HARD: 0 },
  },
  {
    key: 'J3', title: 'JSS 3 Entrance Examination', level: 'JSS',
    description: 'Entrance assessment for admission into Junior Secondary School 3.',
    durationMinutes: 90, code: 'J3EN26',
    subjects: ['MATHEMATICS', 'ENGLISH', 'BASIC SCIENCE', 'BUSINESS STUDIES', 'PRE-VOCATIONAL STUDIES'],
    difficulty: { EASY: 4, MEDIUM: 20, HARD: 16, VERY_HARD: 0 },
  },
  {
    key: 'S1', title: 'SS 1 Entrance Examination', level: 'SS1',
    description: 'Entrance assessment for admission into Senior Secondary School 1.',
    durationMinutes: 120, code: 'S1EN26',
    subjects: ['MATHEMATICS', 'ENGLISH', 'PHYSICS', 'CHEMISTRY', 'BIOLOGY', 'GEOGRAPHY'],
    difficulty: { EASY: 0, MEDIUM: 16, HARD: 20, VERY_HARD: 4 },
  },
  {
    key: 'S2', title: 'SS 2 Entrance Examination', level: 'SS2',
    description: 'Entrance assessment for admission into Senior Secondary School 2.',
    durationMinutes: 120, code: 'S2EN26',
    subjects: ['MATHEMATICS', 'ENGLISH', 'PHYSICS', 'CHEMISTRY', 'BIOLOGY', 'GEOGRAPHY'],
    difficulty: { EASY: 0, MEDIUM: 16, HARD: 20, VERY_HARD: 4 },
  },
];

const ACADEMIC_YEAR = '2026/2027';
const PASSING_SCORE = 50;
const TOTAL_QUESTIONS = 40;

// Number of questions per subject for each exam level.
function quotaFor(exam) {
  if (exam.level === 'PRIMARY' || exam.level === 'JSS') return 8;
  if (exam.key === 'S1' || exam.key === 'S2') {
    const map = {
      MATHEMATICS: 7, ENGLISH: 7, PHYSICS: 7,
      CHEMISTRY: 7, BIOLOGY: 6, GEOGRAPHY: 6,
    };
    return map;
  }
  throw new Error(`No subject quota defined for ${exam.key}`);
}

function hashString(value) {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash);
}

// Build four distinct options with a deterministic, varied correct position.
function numericOptions(correct, distractors, seedText) {
  const values = [String(correct)];
  for (const d of distractors) {
    const text = String(d);
    if (!values.includes(text)) values.push(text);
  }
  let extra = 1;
  while (values.length < 4) {
    const candidate = String(Number(correct) + extra * 7 + 3);
    if (!values.includes(candidate)) values.push(candidate);
    extra++;
  }
  const options = values.slice(0, 4);
  const correctIndex = hashString(seedText) % 4;
  const correctText = String(correct);
  const others = options.filter((value) => value !== correctText);
  const arranged = [];
  let otherIndex = 0;
  for (let i = 0; i < 4; i++) {
    arranged.push(i === correctIndex ? correctText : others[otherIndex++]);
  }
  return { options: arranged, correctAnswer: correctIndex };
}

function textOptions(options, correctIndex, seedText) {
  if (!Array.isArray(options) || options.length !== 4) {
    throw new Error(`Expected four options for: ${seedText}`);
  }
  if (new Set(options).size !== 4) {
    throw new Error(`Duplicate options for: ${seedText}`);
  }
  if (!Number.isInteger(correctIndex) || correctIndex < 0 || correctIndex > 3) {
    throw new Error(`Invalid correct answer index for: ${seedText}`);
  }
  return { options, correctAnswer: correctIndex };
}

function question(subject, topic, subtopic, text, options, correctAnswer, explanation) {
  // Numeric questions may omit the answer-index argument: q(..., {correct, distractors}, 'explanation').
  if (arguments.length === 6 && options && !Array.isArray(options) && Object.prototype.hasOwnProperty.call(options, 'correct')) {
    explanation = correctAnswer;
    correctAnswer = undefined;
  }
  if (!subject || !topic || !text || !explanation) {
    throw new Error(`Incomplete question definition: ${text || '(no text)'}`);
  }
  const checked = Array.isArray(options)
    ? textOptions(options, correctAnswer, text)
    : numericOptions(options.correct, options.distractors, text);
  return {
    subject,
    topic,
    subtopic: subtopic || topic,
    question: text,
    options: checked.options,
    correctAnswer: checked.correctAnswer,
    explanation,
  };
}

// Interleave difficulties across subjects so no subject gets all-easy or all-hard.
function assignDifficulties(exam, entriesBySubject) {
  const quota = quotaFor(exam);
  const slots = [];
  for (const subject of exam.subjects) {
    const count = typeof quota === 'number' ? quota : quota[subject];
    for (let index = 0; index < count; index++) slots.push({ subject, index });
  }
  const pattern = [];
  for (const level of ['EASY', 'MEDIUM', 'HARD', 'VERY_HARD']) {
    for (let i = 0; i < (exam.difficulty[level] || 0); i++) pattern.push(level);
  }
  if (pattern.length !== 40 || slots.length !== 40) {
    throw new Error(`${exam.key}: expected 40 difficulty slots, got ${pattern.length}/${slots.length}`);
  }
  const interleaved = [];
  for (let position = 0; position < 8; position++) {
    for (const slot of slots) {
      if (slot.index === position) interleaved.push(slot);
    }
  }
  interleaved.forEach((slot, index) => {
    entriesBySubject[slot.subject][slot.index].difficultyLevel = pattern[index];
  });
}

function assembleExam(exam, entriesBySubject) {
  assignDifficulties(exam, entriesBySubject);
  const questions = [];
  for (const subject of exam.subjects) {
    const quota = quotaFor(exam);
    const count = typeof quota === 'number' ? quota : quota[subject];
    const entries = entriesBySubject[subject] || [];
    if (entries.length !== count) {
      throw new Error(`${exam.key}/${subject}: expected ${count} questions, got ${entries.length}`);
    }
    entries.forEach((entry) => {
      questions.push({
        subject: entry.subject,
        topic: entry.topic,
        subtopic: entry.subtopic,
        difficultyLevel: entry.difficultyLevel,
        question: entry.question,
        options: entry.options,
        correctAnswer: entry.correctAnswer,
        explanation: entry.explanation,
      });
    });
  }
  questions.forEach((entry, index) => { entry.orderIndex = index; });
  return questions;
}

module.exports = {
  EXAMS,
  ACADEMIC_YEAR,
  PASSING_SCORE,
  TOTAL_QUESTIONS,
  quotaFor,
  hashString,
  numericOptions,
  question,
  assembleExam,
};
