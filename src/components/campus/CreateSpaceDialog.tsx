import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { CreatedStudentWorkspace } from '../../types/contracts';
import type { AcademicRepository } from '../../types/database';

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const COURSE_CODE_MIN = 2;
const COURSE_CODE_MAX = 16;
const COURSE_NAME_MIN = 2;
const COURSE_NAME_MAX = 80;
const TEAM_NAME_MIN = 2;
const TEAM_NAME_MAX = 60;
const PROJECT_TITLE_MIN = 2;
const PROJECT_TITLE_MAX = 100;

type FieldKey = 'courseCode' | 'courseName' | 'teamName' | 'projectTitle';
type FieldErrors = Partial<Record<FieldKey, string>>;

export interface CreateSpaceDialogProps {
  isOpen: boolean;
  repository: AcademicRepository;
  onClose: () => void;
  onCreated: (created: CreatedStudentWorkspace) => void;
  onSessionExpired?: () => void;
}

function validateLength(
  value: string,
  label: string,
  min: number,
  max: number,
): string | null {
  const length = value.trim().length;
  if (length === 0) {
    return `${label} is required (${min} to ${max} characters).`;
  }
  if (length < min || length > max) {
    return `${label} must be between ${min} and ${max} characters.`;
  }
  return null;
}

export function CreateSpaceDialog({
  isOpen,
  repository,
  onClose,
  onCreated,
  onSessionExpired,
}: CreateSpaceDialogProps) {
  const [courseCode, setCourseCode] = useState('');
  const [courseName, setCourseName] = useState('');
  const [teamName, setTeamName] = useState('');
  const [projectTitle, setProjectTitle] = useState('');
  const [projectSummary, setProjectSummary] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const codeInputRef = useRef<HTMLInputElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const teamInputRef = useRef<HTMLInputElement | null>(null);
  const projectInputRef = useRef<HTMLInputElement | null>(null);
  const submitButtonRef = useRef<HTMLButtonElement | null>(null);

  const previousFocusRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);
  const wasSubmittingRef = useRef(false);
  const suppressRestoreOnCloseRef = useRef(false);
  const isMountedRef = useRef(true);
  const openEpochRef = useRef(0);

  const submittingRef = useRef(submitting);
  submittingRef.current = submitting;
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const onSessionExpiredRef = useRef(onSessionExpired);
  onSessionExpiredRef.current = onSessionExpired;

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      openEpochRef.current += 1;
    };
  }, []);

  useEffect(() => {
    if (isOpen && !wasOpenRef.current) {
      wasOpenRef.current = true;
      openEpochRef.current += 1;
      suppressRestoreOnCloseRef.current = false;
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;

      setCourseCode('');
      setCourseName('');
      setTeamName('');
      setProjectTitle('');
      setProjectSummary('');
      setFieldErrors({});
      setSubmitError(null);
      setSubmitting(false);

      codeInputRef.current?.focus();
    } else if (!isOpen && wasOpenRef.current) {
      wasOpenRef.current = false;
      openEpochRef.current += 1;
      const previousEl = previousFocusRef.current;
      previousFocusRef.current = null;
      if (
        !suppressRestoreOnCloseRef.current &&
        previousEl &&
        previousEl !== document.body &&
        previousEl.isConnected
      ) {
        previousEl.focus();
      }
      suppressRestoreOnCloseRef.current = false;
    }
  }, [isOpen]);

  useEffect(() => {
    if (wasSubmittingRef.current && !submitting && isOpen) {
      const dialogEl = dialogRef.current;
      const activeEl = document.activeElement;
      if (dialogEl && (!activeEl || !dialogEl.contains(activeEl))) {
        submitButtonRef.current?.focus();
      }
    }
    wasSubmittingRef.current = submitting;
  }, [submitting, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopImmediatePropagation();
        if (!submittingRef.current) {
          onCloseRef.current();
        }
        return;
      }

      if (event.key !== 'Tab' || !dialogRef.current) return;

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter((el) => el.closest('[aria-hidden="true"]') === null);

      if (focusable.length === 0) {
        event.preventDefault();
        event.stopImmediatePropagation();
        dialogRef.current.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (!active || !dialogRef.current.contains(active)) {
        event.preventDefault();
        event.stopImmediatePropagation();
        (event.shiftKey ? last : first).focus();
        return;
      }

      if (event.shiftKey && active === first) {
        event.preventDefault();
        event.stopImmediatePropagation();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        event.stopImmediatePropagation();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    return () => {
      window.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  const clearFieldError = (field: FieldKey) => {
    setFieldErrors((prev) => {
      if (!(field in prev)) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    setSubmitError(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const nextFieldErrors: FieldErrors = {};
    const codeMsg = validateLength(
      courseCode,
      'Course code',
      COURSE_CODE_MIN,
      COURSE_CODE_MAX,
    );
    if (codeMsg) nextFieldErrors.courseCode = codeMsg;

    const nameMsg = validateLength(
      courseName,
      'Course name',
      COURSE_NAME_MIN,
      COURSE_NAME_MAX,
    );
    if (nameMsg) nextFieldErrors.courseName = nameMsg;

    const teamMsg = validateLength(
      teamName,
      'Team name',
      TEAM_NAME_MIN,
      TEAM_NAME_MAX,
    );
    if (teamMsg) nextFieldErrors.teamName = teamMsg;

    const projectMsg = validateLength(
      projectTitle,
      'Project title',
      PROJECT_TITLE_MIN,
      PROJECT_TITLE_MAX,
    );
    if (projectMsg) nextFieldErrors.projectTitle = projectMsg;

    const errorMessages = Object.values(nextFieldErrors).filter(
      (msg): msg is string => Boolean(msg),
    );

    if (errorMessages.length > 0) {
      setFieldErrors(nextFieldErrors);
      setSubmitError(
        errorMessages.length === 1
          ? errorMessages[0]
          : `Check the required fields before creating your space: ${errorMessages.join(' ')}`,
      );
      if (nextFieldErrors.courseCode) {
        codeInputRef.current?.focus();
      } else if (nextFieldErrors.courseName) {
        nameInputRef.current?.focus();
      } else if (nextFieldErrors.teamName) {
        teamInputRef.current?.focus();
      } else if (nextFieldErrors.projectTitle) {
        projectInputRef.current?.focus();
      }
      return;
    }

    const requestEpoch = openEpochRef.current;
    const trimmedSummary = projectSummary.trim();

    setFieldErrors({});
    setSubmitError(null);
    setSubmitting(true);

    try {
      const result = await repository.createStudentWorkspace({
        courseCode: courseCode.trim(),
        courseName: courseName.trim(),
        teamName: teamName.trim(),
        projectTitle: projectTitle.trim(),
        ...(trimmedSummary ? { projectSummary: trimmedSummary } : {}),
      });

      if (!isMountedRef.current || requestEpoch !== openEpochRef.current) {
        return;
      }

      setSubmitting(false);

      if (!result.ok) {
        if (result.error.code === 'auth') {
          onSessionExpiredRef.current?.();
        }
        setSubmitError(result.error.message);
        return;
      }

      suppressRestoreOnCloseRef.current = true;
      onCreated(result.data);
    } catch (err) {
      if (!isMountedRef.current || requestEpoch !== openEpochRef.current) {
        return;
      }
      setSubmitting(false);
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to create this academic space right now.',
      );
    }
  };

  return (
    <>
      <div
        aria-hidden="true"
        onClick={() => {
          if (!submitting) {
            onClose();
          }
        }}
        className="fixed inset-0 z-40"
        style={{ backgroundColor: 'rgba(48, 52, 59, 0.22)' }}
      />

      <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-3 sm:p-6">
        <div
          ref={dialogRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-labelledby="create-space-dialog-title"
          data-testid="create-space-dialog"
          className="flex max-h-[calc(100dvh-24px)] w-full max-w-[560px] flex-col overflow-hidden rounded-[14px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-primary)] sm:max-h-[calc(100dvh-48px)]"
          style={{ boxShadow: 'var(--shadow-drawer)' }}
        >
          <div className="flex items-start justify-between gap-3 border-b border-[var(--color-border-subtle)] px-5 py-4 sm:px-6">
            <div className="flex min-w-0 flex-col gap-1">
              <span className="status-badge w-fit border border-[var(--color-accent-sage)] bg-[var(--color-accent-sage-soft)] text-[var(--color-text-primary)]">
                New Personal Space
              </span>
              <h2
                id="create-space-dialog-title"
                className="m-0 text-[18px] font-semibold leading-6 text-[var(--color-text-charcoal)]"
              >
                Create Academic Space
              </h2>
              <p className="m-0 text-[13px] leading-5 text-[var(--color-text-secondary)]">
                Set up a course space, team name, and starter project in
                Supabase Postgres, then enter your 2D studio.
              </p>
            </div>

            <button
              type="button"
              className="btn-ghost min-h-[44px] min-w-[44px] shrink-0 px-2.5"
              aria-label="Close create space dialog"
              disabled={submitting}
              onClick={onClose}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 4L12 12M12 4L4 12"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <form
            onSubmit={(event) => void handleSubmit(event)}
            noValidate
            className="flex min-h-0 flex-1 flex-col"
          >
            <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4 sm:px-6">
              {submitError && (
                <div
                  role="alert"
                  data-testid="create-space-error-banner"
                  className="rounded-[10px] border border-[var(--color-status-error-text)] bg-[var(--color-status-error-bg)] p-3.5 text-[var(--color-status-error-text)]"
                >
                  <p className="m-0 text-[13px] font-semibold leading-5">
                    Unable to create academic space
                  </p>
                  <p className="m-0 mt-1 break-words text-[12px] leading-4">
                    {submitError}
                  </p>
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                <div className="flex flex-col gap-1.5 sm:col-span-4">
                  <label
                    htmlFor="create-space-code-input"
                    className="text-[13px] font-medium text-[var(--color-text-primary)]"
                  >
                    Course code
                  </label>
                  <input
                    ref={codeInputRef}
                    id="create-space-code-input"
                    data-testid="create-space-code-input"
                    name="courseCode"
                    type="text"
                    required
                    placeholder="CS-204"
                    value={courseCode}
                    disabled={submitting}
                    aria-invalid={Boolean(fieldErrors.courseCode)}
                    aria-describedby={
                      fieldErrors.courseCode
                        ? 'create-space-code-error'
                        : undefined
                    }
                    className="control-input"
                    onChange={(event) => {
                      setCourseCode(event.target.value);
                      clearFieldError('courseCode');
                    }}
                  />
                  {fieldErrors.courseCode && (
                    <p
                      id="create-space-code-error"
                      className="m-0 text-[12px] font-medium leading-4 text-[var(--color-status-error-text)]"
                    >
                      {fieldErrors.courseCode}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5 sm:col-span-8">
                  <label
                    htmlFor="create-space-name-input"
                    className="text-[13px] font-medium text-[var(--color-text-primary)]"
                  >
                    Course name
                  </label>
                  <input
                    ref={nameInputRef}
                    id="create-space-name-input"
                    data-testid="create-space-name-input"
                    name="courseName"
                    type="text"
                    required
                    placeholder="Web Engineering Studio"
                    value={courseName}
                    disabled={submitting}
                    aria-invalid={Boolean(fieldErrors.courseName)}
                    aria-describedby={
                      fieldErrors.courseName
                        ? 'create-space-name-error'
                        : undefined
                    }
                    className="control-input"
                    onChange={(event) => {
                      setCourseName(event.target.value);
                      clearFieldError('courseName');
                    }}
                  />
                  {fieldErrors.courseName && (
                    <p
                      id="create-space-name-error"
                      className="m-0 text-[12px] font-medium leading-4 text-[var(--color-status-error-text)]"
                    >
                      {fieldErrors.courseName}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="create-space-team-input"
                  className="text-[13px] font-medium text-[var(--color-text-primary)]"
                >
                  Team name
                </label>
                <input
                  ref={teamInputRef}
                  id="create-space-team-input"
                  data-testid="create-space-team-input"
                  name="teamName"
                  type="text"
                  required
                  placeholder="Team Atlas"
                  value={teamName}
                  disabled={submitting}
                  aria-invalid={Boolean(fieldErrors.teamName)}
                  aria-describedby={
                    fieldErrors.teamName ? 'create-space-team-error' : undefined
                  }
                  className="control-input"
                  onChange={(event) => {
                    setTeamName(event.target.value);
                    clearFieldError('teamName');
                  }}
                />
                {fieldErrors.teamName && (
                  <p
                    id="create-space-team-error"
                    className="m-0 text-[12px] font-medium leading-4 text-[var(--color-status-error-text)]"
                  >
                    {fieldErrors.teamName}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="create-space-project-input"
                  className="text-[13px] font-medium text-[var(--color-text-primary)]"
                >
                  Project title
                </label>
                <input
                  ref={projectInputRef}
                  id="create-space-project-input"
                  data-testid="create-space-project-input"
                  name="projectTitle"
                  type="text"
                  required
                  placeholder="Campus Study Planner"
                  value={projectTitle}
                  disabled={submitting}
                  aria-invalid={Boolean(fieldErrors.projectTitle)}
                  aria-describedby={
                    fieldErrors.projectTitle
                      ? 'create-space-project-error'
                      : undefined
                  }
                  className="control-input"
                  onChange={(event) => {
                    setProjectTitle(event.target.value);
                    clearFieldError('projectTitle');
                  }}
                />
                {fieldErrors.projectTitle && (
                  <p
                    id="create-space-project-error"
                    className="m-0 text-[12px] font-medium leading-4 text-[var(--color-status-error-text)]"
                  >
                    {fieldErrors.projectTitle}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="create-space-summary-input"
                  className="text-[13px] font-medium text-[var(--color-text-primary)]"
                >
                  Project summary (optional)
                </label>
                <textarea
                  id="create-space-summary-input"
                  data-testid="create-space-summary-input"
                  name="projectSummary"
                  rows={3}
                  placeholder="Brief goal for your team workspace"
                  value={projectSummary}
                  disabled={submitting}
                  className="control-input min-h-[88px] resize-y"
                  onChange={(event) => {
                    setProjectSummary(event.target.value);
                    setSubmitError(null);
                  }}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-[var(--color-border-subtle)] px-5 py-4 sm:px-6">
              <button
                type="button"
                className="btn-secondary w-full sm:w-auto"
                data-testid="create-space-cancel-btn"
                disabled={submitting}
                onClick={onClose}
              >
                Cancel
              </button>
              <button
                ref={submitButtonRef}
                type="submit"
                className="btn-primary w-full sm:w-auto"
                data-testid="create-space-submit-btn"
                disabled={submitting}
                aria-busy={submitting || undefined}
              >
                {submitting
                  ? 'Creating studio...'
                  : 'Create Space & Enter Studio'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
