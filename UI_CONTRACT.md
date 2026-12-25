# UI contract

Use [`docs/DESIGN.md`](docs/DESIGN.md) for full screen behavior and [`src/styles/index.css`](src/styles/index.css) for the implemented tokens. This file records only shared boundaries that affect all UI work.

## Visual and interaction rules

- Use the Cozy Digital Campus system: warm cream `#F7F4EC`, white surfaces, sage, lavender, blue, peach, yellow, and charcoal text. Keep contrast and focus states visible.
- Keep controls in semantic HTML. Support keyboard focus, Escape to close dismissible panels, and reduced motion.
- Use consistent 44px minimum button targets and the shared spacing, radius, and color tokens.
- Keep pixel-art rendering crisp. Do not apply smooth filtering to the Phaser canvas.

## Rendering boundary

- React renders the shell, navigation, dialogs, drawers, tasks, project overview, resources, and whiteboard controls.
- Phaser renders the 2D map, avatar movement, collision, camera, workstation proximity, and spatial presence.
- Connect React and Phaser through the typed bridge in `src/game/bridge/eventBridge.ts`. Do not render forms or productivity UI on the game canvas.

## Data and states

- Persist project work through Supabase/PostgreSQL services and RLS. Realtime may notify clients but is not the durable record.
- Show loading, empty, error, saved, and retry states explicitly. Do not present seeded/demo data as a real user's content.
- Mark deferred features as planned. A control or mock screen alone does not prove a feature is implemented.

## Review

Check the relevant screen spec in `docs/DESIGN.md`, the shared tokens, responsive layouts, keyboard behavior, contrast, and the current test selectors before changing UI. Keep screenshots and portfolio media subject to team permissions.
