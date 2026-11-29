import { useEffect, useRef, useState } from 'react';
import type { StudioGuideModalProps } from '../../types/components';

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const TOTAL_STEPS = 4;

const STEP_TITLES = [
  'Walk the 2D Studio',
  'Open 4 Workstations',
  'Collaborate in Real Time',
  'Real Postgres Persistence',
] as const;

const WORKSTATION_GUIDE_ITEMS = [
  {
    name: 'Project Overview',
    landmark: 'West study pod',
    summary:
      'Edit your project brief, track team objectives, and view recent activity.',
  },
  {
    name: 'Sprint Tasks',
    landmark: 'Center meeting table',
    summary:
      'Create, assign, filter, and update sprint tasks between To Do, In Progress, and Done.',
  },
  {
    name: 'Resource Library',
    landmark: 'North bookcase',
    summary:
      'Collect verified http:// and https:// docs, design links, and team tools.',
  },
  {
    name: 'Team Whiteboard',
    landmark: 'North chalkboard',
    summary:
      'Sketch freehand notes and pin color-coded sticky notes with teammates.',
  },
] as const;

export function StudioGuideModal({
  isOpen,
  isDemoSession,
  teamName,
  onClose,
}: StudioGuideModalProps) {
  const [stepIndex, setStepIndex] = useState(0);

  const modalRef = useRef<HTMLDivElement | null>(null);
  const dismissButtonRef = useRef<HTMLButtonElement | null>(null);
  const prevButtonRef = useRef<HTMLButtonElement | null>(null);
  const nextButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);
  const moveFocusToNextOnZeroRef = useRef(false);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (isOpen && !wasOpenRef.current) {
      wasOpenRef.current = true;
      moveFocusToNextOnZeroRef.current = false;
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      setStepIndex(0);
      dismissButtonRef.current?.focus();
    } else if (!isOpen && wasOpenRef.current) {
      wasOpenRef.current = false;
      moveFocusToNextOnZeroRef.current = false;
      const previousEl = previousFocusRef.current;
      previousFocusRef.current = null;
      if (
        previousEl &&
        previousEl !== document.body &&
        previousEl.isConnected
      ) {
        previousEl.focus();
      }
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && stepIndex === 0 && moveFocusToNextOnZeroRef.current) {
      moveFocusToNextOnZeroRef.current = false;
      nextButtonRef.current?.focus();
    }
  }, [isOpen, stepIndex]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopImmediatePropagation();
        onCloseRef.current();
        return;
      }

      if (event.key !== 'Tab' || !modalRef.current) return;

      const focusable = Array.from(
        modalRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter((el) => el.closest('[aria-hidden="true"]') === null);

      if (focusable.length === 0) {
        event.preventDefault();
        event.stopImmediatePropagation();
        modalRef.current.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (!active || !modalRef.current.contains(active)) {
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

  const safeTeamName = teamName.trim() || 'your team studio';
  const isLastStep = stepIndex === TOTAL_STEPS - 1;
  const currentStepTitle = STEP_TITLES[stepIndex];

  const handlePrevious = () => {
    if (stepIndex === 0) return;
    const nextStep = stepIndex - 1;
    if (nextStep === 0 && document.activeElement === prevButtonRef.current) {
      moveFocusToNextOnZeroRef.current = true;
    }
    setStepIndex(nextStep);
  };

  const handleNext = () => {
    if (isLastStep) {
      onClose();
      return;
    }
    setStepIndex((prev) => Math.min(TOTAL_STEPS - 1, prev + 1));
  };

  return (
    <>
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 z-40"
        style={{ backgroundColor: 'rgba(48, 52, 59, 0.22)' }}
      />

      <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-3 sm:p-6">
        <div
          ref={modalRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-labelledby="studio-guide-title"
          data-testid="studio-guide-modal"
          className="flex max-h-[calc(100dvh-24px)] w-full max-w-[600px] flex-col overflow-hidden rounded-[14px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-primary)] sm:max-h-[calc(100dvh-48px)]"
          style={{ boxShadow: 'var(--shadow-drawer)' }}
        >
          <div className="flex flex-col gap-3 border-b border-[var(--color-border-subtle)] px-5 py-4 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  data-testid="studio-guide-step-indicator"
                  className="status-badge border border-[var(--color-accent-sage)] bg-[var(--color-accent-sage-soft)] text-[var(--color-text-primary)]"
                >
                  Step {stepIndex + 1} of {TOTAL_STEPS}
                </span>
                <span className="status-badge max-w-full break-words border border-[#C4BAD6] bg-[var(--color-accent-lavender)] text-[var(--color-text-primary)]">
                  {safeTeamName}
                </span>
              </div>

              <button
                ref={dismissButtonRef}
                type="button"
                data-testid="studio-guide-dismiss-btn"
                aria-label="Skip guide and close"
                className="btn-ghost min-h-[44px] min-w-[44px] shrink-0 gap-1.5 px-3"
                onClick={onClose}
              >
                <span className="text-[13px] font-medium">Skip Guide</span>
                <svg
                  width="14"
                  height="14"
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

            <div className="flex flex-col gap-1">
              <h2
                id="studio-guide-title"
                className="m-0 text-[18px] font-semibold leading-6 text-[var(--color-text-charcoal)]"
              >
                {currentStepTitle}
              </h2>
              <div
                aria-hidden="true"
                className="mt-1 grid grid-cols-4 gap-1.5"
              >
                {[0, 1, 2, 3].map((idx) => (
                  <div
                    key={idx}
                    className={`h-1.5 rounded-full transition-colors ${
                      idx <= stepIndex
                        ? 'bg-[var(--color-accent-sage-strong)]'
                        : 'bg-[var(--color-surface-secondary)]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-4 sm:px-6">
            {stepIndex === 0 && (
              <div className="flex flex-col gap-3.5">
                <p className="m-0 text-[14px] leading-6 text-[var(--color-text-secondary)]">
                  Your 2D campus studio keeps spatial navigation and team tools
                  together without blocking your view.
                </p>

                <div className="rounded-[10px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-secondary)] p-4">
                  <h3 className="m-0 text-[15px] font-semibold leading-5 text-[var(--color-text-charcoal)]">
                    Desktop keyboard movement
                  </h3>
                  <p className="m-0 mt-1.5 text-[13px] leading-5 text-[var(--color-text-primary)]">
                    Click the studio canvas or tab to it, then walk with{' '}
                    <kbd className="inline-flex items-center rounded-[6px] border border-[var(--color-border-control)] bg-[var(--color-surface-primary)] px-2 py-0.5 text-[12px] font-semibold text-[var(--color-text-charcoal)]">
                      WASD
                    </kbd>{' '}
                    or{' '}
                    <kbd className="inline-flex items-center rounded-[6px] border border-[var(--color-border-control)] bg-[var(--color-surface-primary)] px-2 py-0.5 text-[12px] font-semibold text-[var(--color-text-charcoal)]">
                      Arrow keys
                    </kbd>
                    . Typing inside Studio Chat or any panel drawer automatically
                    pauses canvas walking keys.
                  </p>
                </div>

                <div className="rounded-[10px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-primary)] p-4">
                  <h3 className="m-0 text-[15px] font-semibold leading-5 text-[var(--color-text-charcoal)]">
                    Mobile and narrow viewports
                  </h3>
                  <p className="m-0 mt-1.5 text-[13px] leading-5 text-[var(--color-text-secondary)]">
                    On compact screens, quick workstation buttons appear directly
                    below the canvas so you can open every tool with one tap.
                  </p>
                </div>
              </div>
            )}

            {stepIndex === 1 && (
              <div className="flex flex-col gap-3.5">
                <p className="m-0 text-[14px] leading-6 text-[var(--color-text-secondary)]">
                  Walk close to any workstation landmark and press{' '}
                  <kbd className="inline-flex items-center rounded-[6px] border border-[var(--color-border-control)] bg-[var(--color-surface-primary)] px-2 py-0.5 text-[12px] font-semibold text-[var(--color-text-charcoal)]">
                    E
                  </kbd>{' '}
                  or click its prompt button to open its drawer. Press{' '}
                  <kbd className="inline-flex items-center rounded-[6px] border border-[var(--color-border-control)] bg-[var(--color-surface-primary)] px-2 py-0.5 text-[12px] font-semibold text-[var(--color-text-charcoal)]">
                    Esc
                  </kbd>{' '}
                  to close and return focus to the canvas.
                </p>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {WORKSTATION_GUIDE_ITEMS.map((station) => (
                    <div
                      key={station.name}
                      className="rounded-[10px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-secondary)] p-3.5"
                    >
                      <div className="flex flex-col gap-1">
                        <h3 className="m-0 text-[14px] font-semibold leading-5 text-[var(--color-text-charcoal)]">
                          {station.name}
                        </h3>
                        <span className="text-[12px] font-medium text-[var(--color-text-secondary)]">
                          {station.landmark}
                        </span>
                        <p className="m-0 mt-1 text-[13px] leading-5 text-[var(--color-text-primary)]">
                          {station.summary}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {stepIndex === 2 && (
              <div className="flex flex-col gap-3.5">
                <p className="m-0 text-[14px] leading-6 text-[var(--color-text-secondary)]">
                  Coordinate live with teammates in the room or leave updates
                  for members working asynchronously.
                </p>

                <div className="rounded-[10px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-secondary)] p-4">
                  <h3 className="m-0 text-[15px] font-semibold leading-5 text-[var(--color-text-charcoal)]">
                    Studio Chat and Online Roster
                  </h3>
                  <p className="m-0 mt-1.5 text-[13px] leading-5 text-[var(--color-text-primary)]">
                    Open the Studio Chat panel above the canvas to send
                    persisted team messages, or open Online (N) to inspect active
                    participants and their selected avatars.
                  </p>
                </div>

                <div className="rounded-[10px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-primary)] p-4">
                  <h3 className="m-0 text-[15px] font-semibold leading-5 text-[var(--color-text-charcoal)]">
                    64px proximity rings and 5-second speech bubbles
                  </h3>
                  <p className="m-0 mt-1.5 text-[13px] leading-5 text-[var(--color-text-secondary)]">
                    Avatars within 64px (4 tiles) display soft-sage ground rings
                    and a Nearby cue in the roster. Studio messages also appear
                    for 5 seconds as speech bubbles above each sender&apos;s
                    avatar.
                  </p>
                </div>
              </div>
            )}

            {stepIndex === 3 && (
              <div className="flex flex-col gap-3.5">
                <p className="m-0 text-[14px] leading-6 text-[var(--color-text-secondary)]">
                  Every project brief update, sprint task change, shared link,
                  whiteboard drawing, and studio chat message writes directly to
                  Supabase Postgres under row-level security.
                </p>

                <div className="rounded-[10px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-secondary)] p-4">
                  <h3 className="m-0 text-[15px] font-semibold leading-5 text-[var(--color-text-charcoal)]">
                    Survives reloads and return visits
                  </h3>
                  <p className="m-0 mt-1.5 text-[13px] leading-5 text-[var(--color-text-primary)]">
                    Reload the browser or leave the studio to switch spaces at
                    any time. Your team data reloads directly from Postgres when
                    you come back.
                  </p>
                </div>

                {isDemoSession ? (
                  <div className="rounded-[10px] border border-[#D4C07C] bg-[var(--color-status-todo-bg)] p-4 text-[var(--color-status-todo-text)]">
                    <h3 className="m-0 text-[14px] font-semibold leading-5">
                      Demo workspace notice
                    </h3>
                    <p className="m-0 mt-1 text-[13px] leading-5">
                      You are exploring a seeded demo profile in {safeTeamName}.
                      Changes save to live Postgres rows and are visible to
                      other demo visitors. Sign out on the top bar whenever you
                      want to create a personal account and private spaces.
                    </p>
                  </div>
                ) : (
                  <div className="rounded-[10px] border border-[var(--color-accent-sage)] bg-[var(--color-status-done-bg)] p-4 text-[var(--color-status-done-text)]">
                    <h3 className="m-0 text-[14px] font-semibold leading-5">
                      Personal workspace persistence
                    </h3>
                    <p className="m-0 mt-1 text-[13px] leading-5">
                      You are working inside {safeTeamName}. Your space, project
                      records, and studio history stay scoped to your personal
                      account under Postgres row-level security across reloads
                      and future logins.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[var(--color-border-subtle)] px-5 py-4 sm:px-6">
            <button
              ref={prevButtonRef}
              type="button"
              data-testid="studio-guide-prev-btn"
              className="btn-secondary min-h-[44px] w-full sm:w-auto"
              disabled={stepIndex === 0}
              onClick={handlePrevious}
            >
              Previous
            </button>

            <button
              ref={nextButtonRef}
              type="button"
              data-testid="studio-guide-next-btn"
              className="btn-primary min-h-[44px] w-full sm:w-auto"
              onClick={handleNext}
            >
              {isLastStep ? 'Start Exploring Studio' : 'Next'}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
