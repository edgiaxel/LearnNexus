import { useRef, useState, type KeyboardEvent } from 'react';
import type { WorkstationId } from '../../types/contracts';

export interface CampusLandingShowcaseProps {
  onStartCreateAccount: () => void;
}

interface WorkstationPreviewSpec {
  id: WorkstationId;
  label: string;
  stationLocation: string;
  imageSrc: string;
  imageAlt: string;
  persistenceSummary: string;
}

const WORKSTATION_PREVIEWS: readonly WorkstationPreviewSpec[] = [
  {
    id: 'overview',
    label: 'Project Overview',
    stationLocation: 'West study pod',
    imageSrc: '/previews/workstation-overview.png',
    imageAlt:
      'LearnNexus 2D studio with the Project Overview drawer open showing Project Brief, Objectives, and Team Roster',
    persistenceSummary:
      'Persists the project title, brief description, objectives list, and live team activity_logs in Postgres table projects.',
  },
  {
    id: 'tasks',
    label: 'Sprint Tasks',
    stationLocation: 'Center meeting table',
    imageSrc: '/previews/workstation-tasks.png',
    imageAlt:
      'LearnNexus 2D studio with the Sprint Tasks drawer open showing sprint progress, status filters, and task cards',
    persistenceSummary:
      'Persists sprint task titles, descriptions, status transitions, assignees, and due dates in Postgres table tasks.',
  },
  {
    id: 'resources',
    label: 'Resource Library',
    stationLocation: 'North bookcase',
    imageSrc: '/previews/workstation-resources.png',
    imageAlt:
      'LearnNexus 2D studio with the Resource Library drawer open showing category filters and verified external links',
    persistenceSummary:
      'Persists verified http and https study links, descriptions, and resource categories in Postgres table resources.',
  },
  {
    id: 'whiteboard',
    label: 'Team Whiteboard',
    stationLocation: 'North chalkboard',
    imageSrc: '/previews/workstation-whiteboard.png',
    imageAlt:
      'LearnNexus 2D studio with the Team Whiteboard drawer open showing the shared sketch pad and team sticky notes section',
    persistenceSummary:
      'Persists shared freehand strokes in Postgres table whiteboard_strokes and sticky notes in table whiteboard_notes.',
  },
];

export function CampusLandingShowcase({
  onStartCreateAccount,
}: CampusLandingShowcaseProps) {
  const [activeTabId, setActiveTabId] = useState<WorkstationId>('overview');
  const tabRefs = useRef<Partial<Record<WorkstationId, HTMLButtonElement | null>>>(
    {},
  );

  const activeWorkstation =
    WORKSTATION_PREVIEWS.find((item) => item.id === activeTabId) ??
    WORKSTATION_PREVIEWS[0];

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % WORKSTATION_PREVIEWS.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex =
        (currentIndex - 1 + WORKSTATION_PREVIEWS.length) %
        WORKSTATION_PREVIEWS.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = WORKSTATION_PREVIEWS.length - 1;
    }

    if (nextIndex === null) return;
    event.preventDefault();
    const nextTab = WORKSTATION_PREVIEWS[nextIndex];
    setActiveTabId(nextTab.id);
    tabRefs.current[nextTab.id]?.focus();
  };

  return (
    <div className="flex flex-col gap-8 border-t border-[var(--color-border-subtle)] pt-6">
      <section
        id="campus-preview"
        data-testid="landing-showcase"
        aria-labelledby="campus-preview-heading"
        className="surface-card flex flex-col gap-5 p-5 sm:p-6"
      >
        <div className="flex flex-col gap-1.5">
          <h2
            id="campus-preview-heading"
            className="m-0 text-[18px] font-semibold leading-6 text-[var(--color-text-charcoal)]"
          >
            Inside the 2D Studio and Workstations
          </h2>
          <p className="m-0 max-w-[68ch] text-[13px] leading-5 text-[var(--color-text-secondary)]">
            Your team shares a top-down pixel-art room rendered in Phaser 3,
            while every workstation opens a contextual React drawer backed by
            Supabase Postgres.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
          <div className="flex min-w-0 flex-col gap-3 rounded-[10px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-secondary)] p-3.5 lg:col-span-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="m-0 text-[15px] font-medium leading-5 text-[var(--color-text-charcoal)]">
                2D Studio Canvas
              </h3>
              <span className="status-badge border border-[var(--color-accent-sage)] bg-[var(--color-surface-primary)] text-[var(--color-text-primary)]">
                16px pixel grid
              </span>
            </div>
            <img
              src="/previews/studio-canvas.png"
              width={1280}
              height={800}
              alt="LearnNexus 2D pixel-art Team Workspace Studio showing an avatar near the center meeting table, proximity prompt, and live sync bar"
              className="block h-auto w-full rounded-[8px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-warm)]"
            />
            <p className="m-0 text-[12px] leading-5 text-[var(--color-text-secondary)]">
              Walk across the room with WASD or Arrow keys and press E near a
              workstation to inspect or edit live team records without leaving
              the space.
            </p>
          </div>

          <div className="flex min-w-0 flex-col gap-3 lg:col-span-8">
            <div
              role="tablist"
              aria-label="Workstation panel previews"
              className="flex flex-wrap gap-2"
            >
              {WORKSTATION_PREVIEWS.map((item, index) => {
                const isSelected = item.id === activeWorkstation.id;
                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      tabRefs.current[item.id] = el;
                    }}
                    id={`showcase-tab-${item.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls="showcase-preview-panel"
                    data-testid={`showcase-tab-${item.id}`}
                    className={isSelected ? 'btn-primary' : 'btn-secondary'}
                    onClick={() => setActiveTabId(item.id)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div
              id="showcase-preview-panel"
              role="tabpanel"
              aria-labelledby={`showcase-tab-${activeWorkstation.id}`}
              className="flex flex-col gap-3 rounded-[10px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-warm)] p-3"
            >
              <img
                data-testid="showcase-preview-img"
                src={activeWorkstation.imageSrc}
                width={1280}
                height={800}
                alt={activeWorkstation.imageAlt}
                className="block h-auto w-full rounded-[8px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-primary)]"
              />
              <div className="flex flex-col gap-1 rounded-[8px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-primary)] px-3.5 py-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[14px] font-semibold text-[var(--color-text-charcoal)]">
                    {activeWorkstation.label}
                  </span>
                  <span className="text-[12px] font-medium text-[var(--color-text-secondary)]">
                    Station: {activeWorkstation.stationLocation}
                  </span>
                </div>
                <p className="m-0 text-[13px] leading-5 text-[var(--color-text-secondary)]">
                  {activeWorkstation.persistenceSummary}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="entry-paths-heading"
        className="flex flex-col gap-4"
      >
        <div className="flex flex-col gap-1">
          <h2
            id="entry-paths-heading"
            className="m-0 text-[18px] font-semibold leading-6 text-[var(--color-text-charcoal)]"
          >
            Two Ways to Try LearnNexus
          </h2>
          <p className="m-0 max-w-[68ch] text-[13px] leading-5 text-[var(--color-text-secondary)]">
            Choose a seeded profile to inspect shared team workflows at once, or
            register a personal account for your own course spaces.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-stretch">
          <div className="flex min-w-0 flex-col justify-between gap-3 rounded-[14px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-secondary)] p-5 md:col-span-5">
            <div className="flex flex-col gap-2.5">
              <h3 className="m-0 text-[15px] font-medium leading-5 text-[var(--color-text-charcoal)]">
                Instant Demo Profiles
              </h3>
              <p className="m-0 text-[13px] leading-5 text-[var(--color-text-secondary)]">
                Pre-seeded Supabase accounts let you inspect live courses and
                team sync without creating an email login.
              </p>
              <ul className="m-0 flex flex-col gap-2 pl-4 text-[13px] leading-5 text-[var(--color-text-primary)]">
                <li>
                  Pre-seeded IF-4031 and IF-3210 spaces populated for Team
                  SibukTA.
                </li>
                <li>
                  Multi-user Realtime sync when Nadia and Bima join the same
                  studio together.
                </li>
                <li>
                  Rani (Guest) demonstrates the unassigned empty state and
                  Postgres RLS isolation.
                </li>
              </ul>
            </div>
          </div>

          <div className="flex min-w-0 flex-col justify-between gap-4 rounded-[14px] border border-[var(--color-accent-sage)] bg-[var(--color-surface-primary)] p-5 shadow-[var(--shadow-subtle)] sm:p-6 md:col-span-7">
            <div className="flex flex-col gap-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="m-0 text-[15px] font-medium leading-5 text-[var(--color-text-charcoal)]">
                  Personal Public Account
                </h3>
                <span className="status-badge border border-[var(--color-accent-sage)] bg-[var(--color-accent-sage-soft)] text-[var(--color-text-primary)]">
                  Self-Serve Workspace
                </span>
              </div>
              <p className="m-0 text-[13px] leading-5 text-[var(--color-text-secondary)]">
                Sign up with Supabase Auth to launch your own academic spaces
                and keep project work separate from the shared demo rows.
              </p>
              <ul className="m-0 flex flex-col gap-2 pl-4 text-[13px] leading-5 text-[var(--color-text-primary)]">
                <li>
                  Launch custom course spaces that reuse the 2D pixel-art studio
                  and avatar navigation.
                </li>
                <li>
                  Save your project brief, sprint tasks, resource links, and
                  whiteboard notes across reloads.
                </li>
                <li>
                  Keep every personal space isolated under Postgres row-level
                  security.
                </li>
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="button"
                className="btn-primary w-full sm:w-auto"
                data-testid="showcase-create-account-btn"
                onClick={onStartCreateAccount}
              >
                Create Personal Account
              </button>
              <span className="text-[12px] leading-4 text-[var(--color-text-secondary)]">
                Opens the registration form at the top of this page.
              </span>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="controls-scope-heading"
        className="flex flex-col gap-4"
      >
        <h2
          id="controls-scope-heading"
          className="m-0 text-[18px] font-semibold leading-6 text-[var(--color-text-charcoal)]"
        >
          Studio Controls and Honest Prototype Scope
        </h2>

        <div className="surface-card p-5">
          <h3 className="m-0 mb-3 text-[15px] font-medium leading-5 text-[var(--color-text-charcoal)]">
            Keyboard and Room Controls
          </h3>
          <dl className="m-0 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="min-w-0">
              <dt className="mb-1.5">
                <kbd className="inline-block rounded-[6px] border border-[var(--color-border-control)] bg-[var(--color-surface-secondary)] px-2 py-0.5 font-sans text-[12px] font-semibold text-[var(--color-text-charcoal)]">
                  WASD / Arrow keys
                </kbd>
              </dt>
              <dd className="m-0 text-[13px] leading-5 text-[var(--color-text-secondary)]">
                Walk your avatar across the 2D studio floor and approach
                workstations.
              </dd>
            </div>
            <div className="min-w-0">
              <dt className="mb-1.5">
                <kbd className="inline-block rounded-[6px] border border-[var(--color-border-control)] bg-[var(--color-surface-secondary)] px-2 py-0.5 font-sans text-[12px] font-semibold text-[var(--color-text-charcoal)]">
                  E
                </kbd>
              </dt>
              <dd className="m-0 text-[13px] leading-5 text-[var(--color-text-secondary)]">
                Open the nearby workstation drawer when the interaction prompt
                appears.
              </dd>
            </div>
            <div className="min-w-0">
              <dt className="mb-1.5">
                <kbd className="inline-block rounded-[6px] border border-[var(--color-border-control)] bg-[var(--color-surface-secondary)] px-2 py-0.5 font-sans text-[12px] font-semibold text-[var(--color-text-charcoal)]">
                  Esc
                </kbd>
              </dt>
              <dd className="m-0 text-[13px] leading-5 text-[var(--color-text-secondary)]">
                Close drawers or chat panels and restore keyboard focus to the
                canvas.
              </dd>
            </div>
            <div className="min-w-0">
              <dt className="mb-1.5">
                <span className="inline-block rounded-[6px] border border-[var(--color-border-control)] bg-[var(--color-surface-secondary)] px-2 py-0.5 text-[12px] font-semibold text-[var(--color-text-charcoal)]">
                  Studio Chat
                </span>
              </dt>
              <dd className="m-0 text-[13px] leading-5 text-[var(--color-text-secondary)]">
                Send persistent room messages and show 5-second speech bubbles
                above avatars.
              </dd>
            </div>
          </dl>
        </div>

        <div className="grid grid-cols-1 gap-5 rounded-[14px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-secondary)] p-5 md:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="status-badge status-badge--done">
                Available Now
              </span>
              <h3 className="m-0 text-[15px] font-medium leading-5 text-[var(--color-text-charcoal)]">
                Current Prototype Scope
              </h3>
            </div>
            <p className="m-0 text-[13px] leading-5 text-[var(--color-text-secondary)]">
              Demo and personal Supabase Auth entry, academic space directory,
              2D pixel-art team studio, live Realtime presence and room chat,
              Project Overview (UI-05), Sprint Tasks CRUD (UI-06), Resource
              Library (UI-07), and Team Whiteboard (UI-08b).
            </p>
          </div>

          <div className="flex min-w-0 flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="status-badge status-badge--todo">Planned</span>
              <h3 className="m-0 text-[15px] font-medium leading-5 text-[var(--color-text-charcoal)]">
                Planned for Final Day
              </h3>
            </div>
            <p className="m-0 text-[13px] leading-5 text-[var(--color-text-secondary)]">
              UI-08 Lecturer Studio management, multi-zone campus portals
              (UI-10, UI-11, UI-12), Supabase Storage file uploads, and
              Deliverables UI-09 are planned next and are not shipped yet.
            </p>
          </div>
        </div>
      </section>

      <footer className="flex flex-col gap-3 border-t border-[var(--color-border-subtle)] pt-4 pb-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="m-0 text-[12px] leading-5 text-[var(--color-text-secondary)]">
          LearnNexus by Team SibukTA. Built for STACK 2026 Case 1: Smarter Campus
          and Learning.
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <a href="#campus-preview" className="btn-ghost px-3 text-[13px]">
            Preview
          </a>
          <a
            href="https://github.com/edgiaxel/LearnNexus"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost px-3 text-[13px]"
          >
            Source Repository
          </a>
        </div>
      </footer>
    </div>
  );
}
