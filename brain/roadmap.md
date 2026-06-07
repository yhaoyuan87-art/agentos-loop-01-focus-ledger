# Roadmap

## Now
Build the first executable static ledger. Create the HTML, CSS, and JavaScript files needed to open the app locally. Add curated seed sessions with realistic variation across projects, dates, durations, distraction reasons, notes, and outcomes. Implement derived today summary metrics, filter controls, note search, selected session detail, empty state, and reset behavior. Style the interface as a compact professional productivity workbench with responsive mobile behavior and visible keyboard focus. Update README with concrete manual review evidence.

## Now Review Gate
The first gate passes only when the app can be opened as static files and the primary workflow works end to end: review today summary, filter by project/date/duration/distraction, search notes, open detail, produce empty state, and reset. Manual evidence must include at least one desktop viewport, one mobile viewport, keyboard navigation notes, empty-state reproduction, and reset confirmation. No login, backend, persistence, export, or cloud references may appear in the shipped interface.

## Next
Improve quality after the first static pass. Add more nuanced seed data if review patterns feel shallow. Refine mobile detail behavior based on manual inspection. Add lightweight automated browser checks only if the app structure justifies it, such as a script that verifies filter counts and reset behavior. Consider small accessibility improvements such as stronger ARIA labels, live result counts, or better detail-region announcements. Keep scope static and local.

## Next Review Gate
The second gate passes when the ledger remains simple while improving confidence. Seed data should exercise every filter and at least two combined-filter empty states. Keyboard review should be documented beyond tabbing, including Enter or Space activation for sessions. Responsive layout should be checked at narrow, tablet, and desktop widths. Any test harness must run without external services and must not introduce a build-heavy stack.

## Later
Evaluate backlog-only capabilities after the static review workflow proves useful. Candidate later features include local persistence, CSV or JSON export, import from a manually prepared session file, simple trend summaries, backend storage, cloud sync, account-based history, and richer analytics. These should be considered only after confirming that users find the static review workbench valuable and that the core taxonomy of projects, durations, distractions, and notes is stable.

## Later Review Gate
Later work requires explicit product confirmation because each item changes the product boundary. Persistence and backend features must define data ownership, privacy, migration, and failure states. Export must define format and user value. Advanced analytics must prove they improve review decisions rather than adding decorative reporting. No later capability should be allowed to obscure the compact review workflow that defines Loop 01.