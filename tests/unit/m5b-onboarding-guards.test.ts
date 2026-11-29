import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  DEFAULT_PROJECT_SUMMARY,
  DEFAULT_SEMESTER,
  normalizeCourseCode,
  parseCreatedStudentWorkspace,
  stripEmDashes,
  validateCreateWorkspaceInput,
  validateSignUpInput,
} from '../../src/services/onboardingUtils.ts';

describe('stripEmDashes', () => {
  it('replaces literal em dashes with ASCII hyphens', () => {
    assert.equal(
      stripEmDashes('Sprint 1 \u2014 Studio Setup \u2014 Ready'),
      'Sprint 1 - Studio Setup - Ready',
    );
    assert.equal(stripEmDashes('Standard ASCII text'), 'Standard ASCII text');
  });
});

describe('normalizeCourseCode', () => {
  it('trims, uppercases, replaces unsupported chars with hyphens, and strips edge hyphens', () => {
    assert.equal(normalizeCourseCode('  if 4031  '), 'IF-4031');
    assert.equal(normalizeCourseCode('---cs_204---'), 'CS-204');
    assert.equal(
      normalizeCourseCode('  hci 3210 \u2014 studio '),
      'HCI-3210-STUDIO',
    );
    assert.equal(normalizeCourseCode('  !!!---  '), '');
  });
});

describe('validateSignUpInput', () => {
  it('accepts valid sign-up input and strips em dashes from displayName', () => {
    const res = validateSignUpInput({
      displayName: '  Alya Putri \u2014 IF  ',
      email: '  alya.putri@campus.edu  ',
      password: 'CampusPassword2026!',
    });

    assert.equal(res.ok, true);
    if (!res.ok) return;
    assert.deepEqual(res.data, {
      displayName: 'Alya Putri - IF',
      email: 'alya.putri@campus.edu',
      password: 'CampusPassword2026!',
    });
  });

  it('rejects display names outside 2..60 chars after trimming', () => {
    const tooShort = validateSignUpInput({
      displayName: ' A ',
      email: 'alya@campus.edu',
      password: 'Password123',
    });
    assert.equal(tooShort.ok, false);
    if (!tooShort.ok) {
      assert.equal(tooShort.error.code, 'validation');
      assert.equal(tooShort.error.retryable, false);
      assert.equal(tooShort.error.message.includes('\u2014'), false);
    }

    const tooLong = validateSignUpInput({
      displayName: 'A'.repeat(61),
      email: 'alya@campus.edu',
      password: 'Password123',
    });
    assert.equal(tooLong.ok, false);

    const exactMin = validateSignUpInput({
      displayName: 'Al',
      email: 'alya@campus.edu',
      password: 'Password123',
    });
    assert.equal(exactMin.ok, true);

    const exactMax = validateSignUpInput({
      displayName: 'A'.repeat(60),
      email: 'alya@campus.edu',
      password: 'Password123',
    });
    assert.equal(exactMax.ok, true);
  });

  it('rejects invalid emails and emails containing em dashes', () => {
    for (const badEmail of [
      '',
      '   ',
      'not-an-email',
      'student@',
      '@campus.edu',
      'student@campus',
      'student name@campus.edu',
      'student\u20141@campus.edu',
    ]) {
      const res = validateSignUpInput({
        displayName: 'Alya Putri',
        email: badEmail,
        password: 'Password123',
      });
      assert.equal(res.ok, false, `expected invalid email rejection for ${badEmail}`);
      if (!res.ok) {
        assert.equal(res.error.code, 'validation');
        assert.equal(res.error.message.includes('\u2014'), false);
      }
    }
  });

  it('rejects passwords shorter than 8 chars or whitespace-only', () => {
    const tooShort = validateSignUpInput({
      displayName: 'Alya Putri',
      email: 'alya@campus.edu',
      password: '1234567',
    });
    assert.equal(tooShort.ok, false);

    const spacesOnly = validateSignUpInput({
      displayName: 'Alya Putri',
      email: 'alya@campus.edu',
      password: '        ',
    });
    assert.equal(spacesOnly.ok, false);

    const exactMin = validateSignUpInput({
      displayName: 'Alya Putri',
      email: 'alya@campus.edu',
      password: '12345678',
    });
    assert.equal(exactMin.ok, true);
  });
});

describe('validateCreateWorkspaceInput', () => {
  it('normalizes fields, applies SQL-parity defaults, and strips em dashes', () => {
    const res = validateCreateWorkspaceInput({
      courseCode: '  if 4050  ',
      courseName: '  Distributed Systems \u2014 Lab  ',
      semester: '   ',
      teamName: '  Team Atlas \u2014 Alpha  ',
      projectTitle: '  Campus Study Grid \u2014 V1  ',
      projectSummary: '',
    });

    assert.equal(res.ok, true);
    if (!res.ok) return;
    assert.deepEqual(res.data, {
      courseCode: 'IF-4050',
      courseName: 'Distributed Systems - Lab',
      semester: DEFAULT_SEMESTER,
      teamName: 'Team Atlas - Alpha',
      projectTitle: 'Campus Study Grid - V1',
      projectSummary: DEFAULT_PROJECT_SUMMARY,
    });
  });

  it('enforces normalized courseCode bounds (2..16 chars)', () => {
    const tooShort = validateCreateWorkspaceInput({
      courseCode: 'A--',
      courseName: 'Software Studio',
      teamName: 'Team One',
      projectTitle: 'Project One',
    });
    assert.equal(tooShort.ok, false);

    const tooLong = validateCreateWorkspaceInput({
      courseCode: 'ABCDEFGHIJKLMNOPQ',
      courseName: 'Software Studio',
      teamName: 'Team One',
      projectTitle: 'Project One',
    });
    assert.equal(tooLong.ok, false);

    const exactMax = validateCreateWorkspaceInput({
      courseCode: 'CS-1234567890123',
      courseName: 'Software Studio',
      teamName: 'Team One',
      projectTitle: 'Project One',
    });
    assert.equal(exactMax.ok, true);
  });

  it('enforces length bounds on courseName, semester, teamName, projectTitle, and projectSummary', () => {
    const base = {
      courseCode: 'CS-202',
      courseName: 'Algorithms Studio',
      semester: '2026/2027 Odd',
      teamName: 'Team Delta',
      projectTitle: 'Visual Graph Sandbox',
      projectSummary: 'Collaborative graph visualization workspace.',
    };

    assert.equal(
      validateCreateWorkspaceInput({ ...base, courseName: 'X' }).ok,
      false,
    );
    assert.equal(
      validateCreateWorkspaceInput({ ...base, courseName: 'X'.repeat(81) }).ok,
      false,
    );
    assert.equal(
      validateCreateWorkspaceInput({ ...base, semester: 'S' }).ok,
      false,
    );
    assert.equal(
      validateCreateWorkspaceInput({ ...base, semester: 'S'.repeat(33) }).ok,
      false,
    );
    assert.equal(
      validateCreateWorkspaceInput({ ...base, teamName: 'T' }).ok,
      false,
    );
    assert.equal(
      validateCreateWorkspaceInput({ ...base, teamName: 'T'.repeat(61) }).ok,
      false,
    );
    assert.equal(
      validateCreateWorkspaceInput({ ...base, projectTitle: 'P' }).ok,
      false,
    );
    assert.equal(
      validateCreateWorkspaceInput({ ...base, projectTitle: 'P'.repeat(101) }).ok,
      false,
    );
    assert.equal(
      validateCreateWorkspaceInput({ ...base, projectSummary: 'D'.repeat(601) }).ok,
      false,
    );
    assert.equal(
      validateCreateWorkspaceInput({ ...base, projectSummary: 'D'.repeat(600) }).ok,
      true,
    );
  });
});

describe('parseCreatedStudentWorkspace', () => {
  it('parses valid create_student_workspace JSONB payloads and rejects malformed responses', () => {
    const valid = parseCreatedStudentWorkspace({
      space: {
        id: 'class-1',
        code: 'CS-202-AB12',
        name: 'Algorithms Studio',
        semester: '2026/2027 Odd',
        teamId: 'team-1',
        teamName: 'Team Delta',
      },
      workspace: {
        teamId: 'team-1',
        teamName: 'Team Delta',
        classId: 'class-1',
        classCode: 'CS-202-AB12',
        className: 'Algorithms Studio',
        projectId: 'proj-1',
      },
    });

    assert.deepEqual(valid, {
      space: {
        id: 'class-1',
        code: 'CS-202-AB12',
        name: 'Algorithms Studio',
        semester: '2026/2027 Odd',
        teamId: 'team-1',
        teamName: 'Team Delta',
      },
      workspace: {
        teamId: 'team-1',
        teamName: 'Team Delta',
        classId: 'class-1',
        classCode: 'CS-202-AB12',
        className: 'Algorithms Studio',
        projectId: 'proj-1',
      },
    });

    assert.equal(parseCreatedStudentWorkspace(null), null);
    assert.equal(parseCreatedStudentWorkspace({}), null);
    assert.equal(
      parseCreatedStudentWorkspace({
        space: { id: 'c1', code: '', name: 'A', semester: 'S', teamId: 't1', teamName: 'T' },
        workspace: { teamId: 't1', teamName: 'T', classId: 'c1', classCode: 'C', className: 'A', projectId: 'p1' },
      }),
      null,
    );
    assert.equal(
      parseCreatedStudentWorkspace({
        space: { id: 'c1', code: 'C', name: 'A', semester: 'S', teamId: 't1', teamName: 'T' },
        workspace: { teamId: 't1', teamName: 'T', classId: 'c1', classCode: 'C', className: 'A', projectId: 123 },
      }),
      null,
    );
  });
});
