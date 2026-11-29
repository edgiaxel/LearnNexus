import type {
  AppError,
  CreateStudentWorkspaceInput,
  CreatedStudentWorkspace,
  SignUpInput,
} from '../types/contracts';

export const DEFAULT_SEMESTER = '2026/2027 Odd';
export const DEFAULT_PROJECT_SUMMARY =
  'Collaborative team studio workspace created on LearnNexus.';

export const ONBOARDING_BOUNDS = {
  displayNameMin: 2,
  displayNameMax: 60,
  passwordMin: 8,
  courseCodeMin: 2,
  courseCodeMax: 16,
  courseNameMin: 2,
  courseNameMax: 80,
  semesterMin: 2,
  semesterMax: 32,
  teamNameMin: 2,
  teamNameMax: 60,
  projectTitleMin: 2,
  projectTitleMax: 100,
  projectSummaryMax: 600,
  maxCustomSpacesPerAccount: 5,
} as const;

export type OnboardingValidationResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: AppError };

export interface NormalizedWorkspaceInput {
  courseCode: string;
  courseName: string;
  semester: string;
  teamName: string;
  projectTitle: string;
  projectSummary: string;
}

const EMAIL_PATTERN = /^[^\s@\u2014]+@[^\s@\u2014]+\.[^\s@\u2014]+$/;

function validationError(message: string): { ok: false; error: AppError } {
  return {
    ok: false,
    error: {
      code: 'validation',
      message: stripEmDashes(message).trim(),
      retryable: false,
    },
  };
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function readNonEmptyString(
  record: Record<string, unknown>,
  key: string,
): string | null {
  const value = record[key];
  if (typeof value !== 'string') return null;
  const cleaned = stripEmDashes(value).trim();
  return cleaned.length > 0 ? cleaned : null;
}

/**
 * Replaces literal em dashes (\u2014) with ASCII hyphens to comply with UI copy guardrails.
 */
export function stripEmDashes(value: string): string {
  return value.replace(/\u2014/g, '-');
}

/**
 * Normalizes a user-entered course code to match public.create_student_workspace SQL rules.
 */
export function normalizeCourseCode(rawCode: string): string {
  return rawCode
    .trim()
    .replace(/[^A-Za-z0-9-]+/g, '-')
    .toUpperCase()
    .replace(/^-+|-+$/g, '');
}

/**
 * Validates and normalizes public student sign-up fields before calling Supabase Auth.
 */
export function validateSignUpInput(
  input: SignUpInput,
): OnboardingValidationResult<SignUpInput> {
  const displayName = stripEmDashes(input.displayName ?? '').trim();
  if (
    displayName.length < ONBOARDING_BOUNDS.displayNameMin ||
    displayName.length > ONBOARDING_BOUNDS.displayNameMax
  ) {
    return validationError(
      `Display name must be between ${ONBOARDING_BOUNDS.displayNameMin} and ${ONBOARDING_BOUNDS.displayNameMax} characters.`,
    );
  }

  const email = (input.email ?? '').trim();
  if (email.length === 0 || !EMAIL_PATTERN.test(email)) {
    return validationError('Enter a valid student email address.');
  }

  const password = input.password ?? '';
  if (
    password.length < ONBOARDING_BOUNDS.passwordMin ||
    password.trim().length === 0
  ) {
    return validationError(
      `Password must be at least ${ONBOARDING_BOUNDS.passwordMin} characters.`,
    );
  }

  return {
    ok: true,
    data: {
      displayName,
      email,
      password,
    },
  };
}

/**
 * Validates and normalizes student workspace creation fields to match SQL RPC constraints.
 */
export function validateCreateWorkspaceInput(
  input: CreateStudentWorkspaceInput,
): OnboardingValidationResult<NormalizedWorkspaceInput> {
  const courseCode = normalizeCourseCode(input.courseCode ?? '');
  if (
    courseCode.length < ONBOARDING_BOUNDS.courseCodeMin ||
    courseCode.length > ONBOARDING_BOUNDS.courseCodeMax
  ) {
    return validationError(
      `Course code must be ${ONBOARDING_BOUNDS.courseCodeMin} to ${ONBOARDING_BOUNDS.courseCodeMax} letters, numbers, or hyphens.`,
    );
  }

  const courseName = stripEmDashes(input.courseName ?? '').trim();
  if (
    courseName.length < ONBOARDING_BOUNDS.courseNameMin ||
    courseName.length > ONBOARDING_BOUNDS.courseNameMax
  ) {
    return validationError(
      `Course name must be between ${ONBOARDING_BOUNDS.courseNameMin} and ${ONBOARDING_BOUNDS.courseNameMax} characters.`,
    );
  }

  const rawSemester = stripEmDashes(input.semester ?? '').trim();
  const semester = rawSemester.length > 0 ? rawSemester : DEFAULT_SEMESTER;
  if (
    semester.length < ONBOARDING_BOUNDS.semesterMin ||
    semester.length > ONBOARDING_BOUNDS.semesterMax
  ) {
    return validationError(
      `Semester must be between ${ONBOARDING_BOUNDS.semesterMin} and ${ONBOARDING_BOUNDS.semesterMax} characters.`,
    );
  }

  const teamName = stripEmDashes(input.teamName ?? '').trim();
  if (
    teamName.length < ONBOARDING_BOUNDS.teamNameMin ||
    teamName.length > ONBOARDING_BOUNDS.teamNameMax
  ) {
    return validationError(
      `Team name must be between ${ONBOARDING_BOUNDS.teamNameMin} and ${ONBOARDING_BOUNDS.teamNameMax} characters.`,
    );
  }

  const projectTitle = stripEmDashes(input.projectTitle ?? '').trim();
  if (
    projectTitle.length < ONBOARDING_BOUNDS.projectTitleMin ||
    projectTitle.length > ONBOARDING_BOUNDS.projectTitleMax
  ) {
    return validationError(
      `Project title must be between ${ONBOARDING_BOUNDS.projectTitleMin} and ${ONBOARDING_BOUNDS.projectTitleMax} characters.`,
    );
  }

  const rawSummary = stripEmDashes(input.projectSummary ?? '').trim();
  const projectSummary =
    rawSummary.length > 0 ? rawSummary : DEFAULT_PROJECT_SUMMARY;
  if (projectSummary.length > ONBOARDING_BOUNDS.projectSummaryMax) {
    return validationError(
      `Project summary must be ${ONBOARDING_BOUNDS.projectSummaryMax} characters or fewer.`,
    );
  }

  return {
    ok: true,
    data: {
      courseCode,
      courseName,
      semester,
      teamName,
      projectTitle,
      projectSummary,
    },
  };
}

/**
 * Parses and validates the JSON payload returned by public.create_student_workspace.
 */
export function parseCreatedStudentWorkspace(
  payload: unknown,
): CreatedStudentWorkspace | null {
  if (!isPlainRecord(payload)) return null;
  if (!isPlainRecord(payload.space) || !isPlainRecord(payload.workspace)) {
    return null;
  }

  const spaceId = readNonEmptyString(payload.space, 'id');
  const spaceCode = readNonEmptyString(payload.space, 'code');
  const spaceName = readNonEmptyString(payload.space, 'name');
  const spaceSemester = readNonEmptyString(payload.space, 'semester');
  const spaceTeamId = readNonEmptyString(payload.space, 'teamId');
  const spaceTeamName = readNonEmptyString(payload.space, 'teamName');

  if (
    !spaceId ||
    !spaceCode ||
    !spaceName ||
    !spaceSemester ||
    !spaceTeamId ||
    !spaceTeamName
  ) {
    return null;
  }

  const wsTeamId = readNonEmptyString(payload.workspace, 'teamId');
  const wsTeamName = readNonEmptyString(payload.workspace, 'teamName');
  const wsClassId = readNonEmptyString(payload.workspace, 'classId');
  const wsClassCode = readNonEmptyString(payload.workspace, 'classCode');
  const wsClassName = readNonEmptyString(payload.workspace, 'className');

  if (
    !wsTeamId ||
    !wsTeamName ||
    !wsClassId ||
    !wsClassCode ||
    !wsClassName
  ) {
    return null;
  }

  const rawProjectId = payload.workspace.projectId;
  let projectId: string | null;
  if (rawProjectId === null) {
    projectId = null;
  } else if (typeof rawProjectId === 'string') {
    const trimmedProjectId = rawProjectId.trim();
    if (trimmedProjectId.length === 0) return null;
    projectId = trimmedProjectId;
  } else {
    return null;
  }

  return {
    space: {
      id: spaceId,
      code: spaceCode,
      name: spaceName,
      semester: spaceSemester,
      teamId: spaceTeamId,
      teamName: spaceTeamName,
    },
    workspace: {
      teamId: wsTeamId,
      teamName: wsTeamName,
      classId: wsClassId,
      classCode: wsClassCode,
      className: wsClassName,
      projectId,
    },
  };
}
