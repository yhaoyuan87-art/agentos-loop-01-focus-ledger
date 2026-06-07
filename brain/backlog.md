# Backlog

## Batch 1 - First Executable Static Ledger
HIGH: Create the static app shell with semantic HTML regions for summary, filters, session list, detail panel, empty state, and reset control. Verify the file opens locally without build tooling or network requests.
HIGH: Add curated seed focus-session data covering multiple projects, dates, duration ranges, distraction reasons, notes, outcomes, and focus quality levels. Verify every filter option has matching data and at least one realistic pattern.
HIGH: Implement client-side summary derivation, combined filtering, note search, selected-session detail rendering, empty results, and reset state in plain JavaScript. Verify each primary workflow step changes the UI deterministically.
HIGH: Style the interface as a compact professional productivity workbench with responsive behavior and visible keyboard focus states. Verify mobile layout has no horizontal scrolling and controls remain usable.
HIGH: Update README with concrete review evidence for desktop, mobile, keyboard navigation, empty state, filter combinations, detail panel, and reset behavior. Verify the evidence names actions and expected outcomes.

## Batch 2 - Product Quality Hardening
MEDIUM: Improve accessibility semantics for dynamic result counts, session activation, and detail-panel context. Verify keyboard and screen-reader-oriented labels describe the ledger without adding instructional clutter.
MEDIUM: Add a lightweight manual or automated verification checklist for filter counts, search matches, empty state, and reset behavior. Verify it can be followed without installing a large framework.
MEDIUM: Expand seed data only where review patterns are weak, especially distraction taxonomy and session notes. Verify added records support clearer behavioral inspection rather than decorative volume.

## Batch 3 - Deferred Capability Evaluation
LOW: Explore local persistence for filter state or selected session after the static workflow is validated. Verify privacy and reset expectations before implementing any browser storage.
LOW: Explore export of visible sessions to CSV or JSON after users confirm review output is worth saving. Verify export scope, file naming, and exclusion of unsupported backend assumptions.
LOW: Explore basic trend summaries across seeded or persisted sessions only after the ledger proves useful. Verify analytics remain explanatory and do not turn the app into a generic dashboard.

## Ideas
Add optional local-only saved review notes for a completed day, but only if persistence is explicitly accepted. Add import from a static JSON file for power users who maintain their own session logs, but only after data schema is documented. Add print-friendly review output for weekly reflection without building export infrastructure. Add richer distraction taxonomy management if users need custom reasons, but avoid configuration-heavy UI in the first version. Add backend, authentication, cloud sync, team review, and advanced analytics only as later product lines after the static individual review flow is proven.

## Candidates
The strongest immediate candidates are deterministic seed data, combined filters, detail activation, empty state, reset, responsive styling, and README evidence. These directly support the confirmed workflow and should ship first. Secondary candidates include accessible live result counts, richer keyboard semantics, and simple verification scripts because they increase confidence without changing product scope.

## Deferred
Login, backend, database storage, cloud sync, export, import, timers, notifications, charts libraries, gamification, collaboration, and advanced analytics are deferred. They are intentionally excluded from the first executable batch because they introduce infrastructure and product complexity before validating whether the review ledger itself is useful.