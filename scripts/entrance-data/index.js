'use strict';

const { EXAMS, ACADEMIC_YEAR, PASSING_SCORE, TOTAL_QUESTIONS, quotaFor } = require('./common');
const primary = require('./primary');
const junior = require('./junior');
const senior = require('./senior');

const QUESTION_SETS = { ...primary, ...junior, ...senior };

const CATALOGUE = EXAMS.map((exam) => ({
  key: exam.key,
  title: exam.title,
  level: exam.level,
  description: exam.description,
  academicYear: ACADEMIC_YEAR,
  durationMinutes: exam.durationMinutes,
  passingScore: PASSING_SCORE,
  totalQuestions: TOTAL_QUESTIONS,
  subjects: exam.subjects,
  code: exam.code,
  questions: QUESTION_SETS[exam.key],
}));

module.exports = { CATALOGUE, EXAMS, quotaFor };
