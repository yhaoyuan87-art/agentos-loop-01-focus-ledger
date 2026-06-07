# Architecture

## Overview
AgentOS Loop 01 Focus Ledger is a static single-page web app built with plain HTML, CSS, and JavaScript. It should run directly from the repository without authentication, backend routes, package installation, or external services. The architecture favors deterministic client-side rendering from a curated seed dataset, small pure filtering functions, and a compact responsive layout. The code should be easy to inspect because the first product risk is interaction quality and review clarity, not infrastructure.

## Stack Recommendation
Use `index.html` for semantic structure, `styles.css` for responsive layout and focus states, and `app.js` for seed data, derived summary metrics, filtering, searching, selected-session state, reset behavior, and rendering. Avoid frameworks, bundlers, charts libraries, storage APIs, remote fonts, icon CDNs, and network assets. CSS should use system fonts, CSS variables for a restrained palette, grid/flex layouts, and media queries for mobile. JavaScript should use named functions for deriving summaries, applying filters, rendering lists, rendering detail, and handling events.

## Data Model
The core data object is a focus session with id, project, sessionDate, durationMinutes, distractionReason, notes, outcome, focusQuality, and optional tags or startLabel if useful for detail context. Projects are derived from sessions to avoid duplicate configuration. Session dates are ISO-like strings for reliable filtering. Duration filters are represented as static bands with ids, labels, minMinutes, and maxMinutes. Distraction reasons are normalized strings so filters remain trustworthy. UI state includes activeProject, activeDate, activeDurationBand, activeDistractionReason, searchQuery, selectedSessionId, emptyState, and resetState.

## Execution Flow
On load, JavaScript initializes seed sessions, derives filter options, computes today's summary from sessions matching the deterministic today value, renders summary cards, renders filter controls, renders the default session list, and renders a default detail prompt or first selected session depending on implementation choice. When a filter or search input changes, the app updates state, recomputes matching sessions, updates counts, renders the list, and shows an empty state when no sessions match. When a user activates a session row or card by mouse, touch, Enter, or Space, selectedSessionId updates and the detail panel renders the full session. Reset restores all filters and search state to defaults and rerenders the default ledger.

## Integrations
Version 1 has no runtime integrations. It does not call APIs, authenticate, read external files, write local storage, sync cloud state, import calendars, or export documents. The only integration-like requirement is README review evidence, which records manual verification steps and outcomes after implementation. Future export, persistence, backend, and analytics are backlog candidates, not architectural dependencies.

## System Boundaries
The app is a local static review tool. It owns only curated seed data and in-memory UI state during a browser session. It does not own source-of-truth productivity data, long-term history, user identity, multi-device continuity, or reminders. The interface should expose review behavior, not pretend to manage an entire productivity system. Accessibility boundaries include keyboard reachability, visible focus styles, semantic controls, readable contrast, and responsive layout; screen-reader perfection is desirable but can be improved after the first manual pass.

## Risks
Thin or overly polished seed data could make filters look fake and hide product issues. Hardcoded summary metrics could drift from visible sessions and damage trust. Inconsistent distraction labels could make filtering unreliable. A dense workbench layout could become cramped on mobile if controls, list, and detail compete for space. Keyboard behavior may fail if session rows are implemented as non-interactive divs without proper roles or key handlers. README evidence may become vague unless it records concrete viewports, actions, and results.

## Acceptance Criteria
The app contains no backend or build dependency. All primary behavior is deterministic from seed data and current in-memory state. Summary metrics match the seed sessions for the configured today date. Filter combinations, search, detail selection, empty state, and reset are implemented in JavaScript and are manually verifiable. The visual system stays compact and professional with no landing hero, no marketing copy, and no gamified treatment. Mobile layout avoids horizontal scrolling and preserves usable controls and detail review.