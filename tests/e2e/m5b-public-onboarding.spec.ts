import { expect, test, type Page } from '@playwright/test';
import { waitForGameReady } from './helpers/authFlow';

const EM_DASH = String.fromCodePoint(0x2014);

function trackRuntimeIssues(
  page: Page,
  allowedConsoleSubstrings: readonly string[] = [],
): () => void {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];

  page.on('console', (msg) => {
    if (msg.type() !== 'error') return;
    const text = msg.text();
    const isAllowed = allowedConsoleSubstrings.some((allowed) =>
      text.includes(allowed),
    );
    if (!isAllowed) {
      consoleErrors.push(text);
    }
  });

  page.on('pageerror', (err) => {
    pageErrors.push(err.message);
  });

  return () => {
    expect(
      consoleErrors,
      `Unexpected console errors: ${consoleErrors.join('; ')}`,
    ).toEqual([]);
    expect(
      pageErrors,
      `Unexpected page errors: ${pageErrors.join('; ')}`,
    ).toEqual([]);
  };
}

async function assertCleanLayoutAndImages(
  page: Page,
  expectedWidth: number,
): Promise<void> {
  const snapshot = await page.evaluate((emDash) => {
    const imgs = Array.from(document.querySelectorAll('img')).map((img) => ({
      src: img.getAttribute('src') ?? '',
      complete: img.complete,
      naturalWidth: img.naturalWidth,
    }));
    return {
      innerWidth: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      hasEmDash: document.body.innerText.includes(emDash),
      animatedSkeletonCount: document.querySelectorAll(
        '.animate-pulse, .animate-bounce',
      ).length,
      imgs,
    };
  }, EM_DASH);

  expect(snapshot.innerWidth).toBe(expectedWidth);
  expect(snapshot.scrollWidth).toBeLessThanOrEqual(snapshot.innerWidth);
  expect(snapshot.hasEmDash).toBe(false);
  expect(snapshot.animatedSkeletonCount).toBe(0);
  expect(snapshot.imgs.length).toBeGreaterThan(0);
  for (const img of snapshot.imgs) {
    expect(
      img.complete && img.naturalWidth > 0,
      `Broken image on landing showcase: ${img.src}`,
    ).toBe(true);
  }
}

test.describe('M5.5 Public Demo Onboarding & Self-Serve Spaces', () => {
  test('renders Cozy landing showcase tabs, real preview images, responsive layout, and switches to Sign Up', async ({
    page,
  }) => {
    const assertNoErrors = trackRuntimeIssues(page);
    const requestUrls: string[] = [];
    page.on('request', (req) => requestUrls.push(req.url()));

    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto('/');

    const showcase = page.getByTestId('landing-showcase');
    await expect(showcase).toBeVisible({ timeout: 15000 });
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveText('Welcome to LearnNexus');

    const tabs = [
      { id: 'overview', expectedSrc: '/previews/workstation-overview.png' },
      { id: 'tasks', expectedSrc: '/previews/workstation-tasks.png' },
      { id: 'resources', expectedSrc: '/previews/workstation-resources.png' },
      { id: 'whiteboard', expectedSrc: '/previews/workstation-whiteboard.png' },
    ] as const;

    const previewImg = page.getByTestId('showcase-preview-img');
    for (const tab of tabs) {
      await page.getByTestId(`showcase-tab-${tab.id}`).click();
      await expect(previewImg).toHaveAttribute('src', tab.expectedSrc);
      await expect
        .poll(() =>
          previewImg.evaluate(
            (el) => (el as HTMLImageElement).naturalWidth > 0,
          ),
        )
        .toBe(true);
    }

    for (const vp of [
      { width: 1280, height: 720 },
      { width: 1024, height: 700 },
      { width: 390, height: 844 },
    ]) {
      await page.setViewportSize(vp);
      await assertCleanLayoutAndImages(page, vp.width);
    }

    await page.setViewportSize({ width: 1280, height: 720 });
    await page.getByTestId('showcase-create-account-btn').click();
    const displayNameInput = page.getByTestId('signup-display-name-input');
    await expect(displayNameInput).toBeVisible();
    await expect(displayNameInput).toBeFocused();

    const phaserRequests = requestUrls.filter((url) =>
      /\/PhaserHost|vendor-phaser|\/phaser(\.js|\?|$)/i.test(url),
    );
    expect(phaserRequests).toEqual([]);

    assertNoErrors();
  });

  test('signs up a new public user, creates a custom space, runs Studio Guide, persists tasks across reload, and isolates demo accounts', async ({
    page,
  }) => {
    test.setTimeout(90000);
    const assertNoErrors = trackRuntimeIssues(page);
    const uniqueEmail = `e2e.onboarding.${Date.now()}@learnnexus.edu`;
    const customTaskTitle = `Verify self-serve persistence ${Date.now()}`;

    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto('/');

    await expect(page.getByTestId('entry-gateway')).toBeVisible({
      timeout: 15000,
    });
    await page.getByTestId('auth-mode-signup-btn').click();

    await page.getByTestId('signup-display-name-input').fill('E2E Student');
    await page.getByTestId('signup-email-input').fill(uniqueEmail);
    await page.getByTestId('signup-password-input').fill('CampusTest2026!');
    await page.getByTestId('signup-submit-btn').click();

    await expect(page.getByTestId('academic-spaces-directory')).toBeVisible({
      timeout: 20000,
    });
    await expect(page.getByTestId('spaces-empty-state')).toBeVisible();
    await expect(page.getByTestId('header-user-badge')).toContainText(
      'E2E Student',
    );

    await page.getByTestId('create-space-open-btn').click();
    await expect(page.getByTestId('create-space-dialog')).toBeVisible();

    await page.getByTestId('create-space-code-input').fill('CS-204');
    await page
      .getByTestId('create-space-name-input')
      .fill('Web Engineering Studio');
    await page.getByTestId('create-space-team-input').fill('Team Atlas');
    await page
      .getByTestId('create-space-project-input')
      .fill('Campus Study Planner');
    await page.getByTestId('create-space-submit-btn').click();

    await expect(page.locator('h1')).toHaveText('Team Workspace Studio', {
      timeout: 20000,
    });
    const gameState = await waitForGameReady(page);
    expect(gameState.ready).toBe(true);
    expect(gameState.pixelArt).toBe(true);
    expect(gameState.antialias).toBe(false);
    expect(gameState.roundPixels).toBe(true);

    const guideModal = page.getByTestId('studio-guide-modal');
    await expect(guideModal).toBeVisible({ timeout: 10000 });
    const stepIndicator = page.getByTestId('studio-guide-step-indicator');
    await expect(stepIndicator).toHaveText('Step 1 of 4');

    const nextBtn = page.getByTestId('studio-guide-next-btn');
    await nextBtn.click();
    await expect(stepIndicator).toHaveText('Step 2 of 4');
    await nextBtn.click();
    await expect(stepIndicator).toHaveText('Step 3 of 4');
    await nextBtn.click();
    await expect(stepIndicator).toHaveText('Step 4 of 4');

    await page.keyboard.press('Escape');
    await expect(guideModal).toBeHidden();

    await page.getByTestId('studio-guide-btn').click();
    await expect(guideModal).toBeVisible();
    await expect(stepIndicator).toHaveText('Step 1 of 4');
    await page.getByTestId('studio-guide-dismiss-btn').click();
    await expect(guideModal).toBeHidden();

    const teleported = await page.evaluate(
      () => window.__LEARNNEXUS_GAME__?.teleportToWorkstation('tasks') ?? false,
    );
    expect(teleported).toBe(true);

    const promptBtn = page.getByTestId('workstation-prompt');
    await expect(promptBtn).toBeVisible({ timeout: 10000 });
    await promptBtn.click();

    const tasksPanel = page.getByTestId('tasks-sprint-panel');
    await expect(tasksPanel).toBeVisible({ timeout: 15000 });
    await expect(tasksPanel).toContainText(
      'Review studio workstations and add your first sprint task',
    );

    await page.getByTestId('task-new-toggle-btn').click();
    await page.getByTestId('task-title-input').fill(customTaskTitle);
    await page.getByTestId('task-create-submit-btn').click();

    await expect(tasksPanel).toContainText(customTaskTitle, { timeout: 15000 });
    await page.getByTestId('close-drawer-btn').click();
    await expect(page.getByTestId('workstation-drawer')).toBeHidden();

    await page.reload();
    await expect(page.locator('h1')).toHaveText('Team Workspace Studio', {
      timeout: 20000,
    });
    await expect(page.getByTestId('header-breadcrumbs')).toContainText(
      'Team Atlas',
    );
    await waitForGameReady(page);
    await expect(guideModal).toBeHidden();

    const teleportedAfterReload = await page.evaluate(
      () => window.__LEARNNEXUS_GAME__?.teleportToWorkstation('tasks') ?? false,
    );
    expect(teleportedAfterReload).toBe(true);
    await page.getByTestId('workstation-prompt').click();
    await expect(page.getByTestId('tasks-sprint-panel')).toContainText(
      customTaskTitle,
      { timeout: 15000 },
    );
    await page.getByTestId('close-drawer-btn').click();

    await page.getByTestId('sign-out-btn').click();
    await expect(page.getByTestId('entry-gateway')).toBeVisible({
      timeout: 15000,
    });

    await page.getByTestId('demo-profile-team_lead').click();
    await page.getByTestId('demo-enter-btn').click();
    await expect(page.getByTestId('academic-spaces-directory')).toBeVisible({
      timeout: 15000,
    });
    await expect(page.getByTestId('demo-fixed-spaces-note')).toBeVisible();
    await expect(page.getByTestId('create-space-open-btn')).toHaveCount(0);

    assertNoErrors();
  });
});
