const TODAY = "2026-06-07";

const sessions = [
  {
    id: "session-001",
    project: "Atlas Brief",
    sessionDate: "2026-06-07",
    startLabel: "08:15",
    durationMinutes: 95,
    distractionReason: "Messages",
    focusQuality: "High",
    notes: "Drafted the partner risk summary after closing the team chat. Two message checks still broke the middle third.",
    outcome: "Completed the first narrative pass and flagged three follow-up questions for legal review.",
    context: "Best progress came after narrowing the scope to the renewal section before opening source notes."
  },
  {
    id: "session-002",
    project: "Product Strategy",
    sessionDate: "2026-06-07",
    startLabel: "10:40",
    durationMinutes: 58,
    distractionReason: "Meeting spillover",
    focusQuality: "Medium",
    notes: "Turned standup notes into activation experiment criteria, but the earlier roadmap debate kept pulling attention back to edge cases.",
    outcome: "Defined two experiment thresholds and parked one pricing question for the afternoon review.",
    context: "Useful output, but meetings before strategy work left too much residue."
  },
  {
    id: "session-003",
    project: "Research Notes",
    sessionDate: "2026-06-07",
    startLabel: "13:25",
    durationMinutes: 37,
    distractionReason: "Unclear scope",
    focusQuality: "Medium",
    notes: "Collected citations for the methods section, but the reading list expanded faster than the decision question.",
    outcome: "Saved five useful references and cut two low-signal papers from tomorrow's queue.",
    context: "Needs a sharper question before another research block."
  },
  {
    id: "session-004",
    project: "Ops Cleanup",
    sessionDate: "2026-06-06",
    startLabel: "08:55",
    durationMinutes: 72,
    distractionReason: "Context switching",
    focusQuality: "Medium",
    notes: "Closed invoice exceptions while bouncing between vendor threads and the reconciliation sheet.",
    outcome: "Resolved four exceptions and left one blocked by missing payment detail.",
    context: "The work was useful but too fragmented for a long focus block."
  },
  {
    id: "session-005",
    project: "Atlas Brief",
    sessionDate: "2026-06-06",
    startLabel: "11:20",
    durationMinutes: 34,
    distractionReason: "Environment",
    focusQuality: "Low",
    notes: "Tried editing in a noisy cafe. The brief outline improved slightly, but precision work was unrealistic.",
    outcome: "Reordered the evidence list and stopped before introducing careless edits.",
    context: "Reserve public spaces for review, not synthesis."
  },
  {
    id: "session-006",
    project: "Client Renewal",
    sessionDate: "2026-06-05",
    startLabel: "09:10",
    durationMinutes: 118,
    distractionReason: "Messages",
    focusQuality: "High",
    notes: "Built the renewal narrative after muting account-channel alerts. One urgent message was worth handling, but the rest could wait.",
    outcome: "Finished the executive summary and aligned the renewal ask with last quarter's support history.",
    context: "Long client-writing blocks work when communication is explicitly triaged first."
  },
  {
    id: "session-007",
    project: "Product Strategy",
    sessionDate: "2026-06-05",
    startLabel: "16:30",
    durationMinutes: 52,
    distractionReason: "Messages",
    focusQuality: "Low",
    notes: "Pings kept pulling attention away from pricing notes, and the session never reached depth.",
    outcome: "Captured objections but postponed synthesis.",
    context: "The next pricing block should start with communication closed."
  },
  {
    id: "session-008",
    project: "Research Notes",
    sessionDate: "2026-06-04",
    startLabel: "11:00",
    durationMinutes: 125,
    distractionReason: "Unclear scope",
    focusQuality: "High",
    notes: "Mapped prior art into three buckets once the review question was rewritten.",
    outcome: "Finished a structured evidence table and identified the strongest counterexample.",
    context: "Question-first framing made the long block worthwhile."
  },
  {
    id: "session-009",
    project: "Learning Plan",
    sessionDate: "2026-06-04",
    startLabel: "15:15",
    durationMinutes: 46,
    distractionReason: "Fatigue",
    focusQuality: "Low",
    notes: "Reviewed spaced repetition gaps late in the day. Fatigue showed up as rereading cards instead of deciding what to practice.",
    outcome: "Converted two weak topics into drills, then stopped before adding low-quality notes.",
    context: "Learning review needs a morning slot or a smaller afternoon checklist."
  },
  {
    id: "session-010",
    project: "Ops Cleanup",
    sessionDate: "2026-06-03",
    startLabel: "07:45",
    durationMinutes: 29,
    distractionReason: "Environment",
    focusQuality: "Medium",
    notes: "Worked from the train and handled only the reconciliation items that could be verified offline.",
    outcome: "Matched three receipts and wrote a clean handoff note for the missing vendor record.",
    context: "Short mobile blocks are useful for bounded cleanup, not investigation."
  },
  {
    id: "session-011",
    project: "Client Renewal",
    sessionDate: "2026-06-03",
    startLabel: "10:30",
    durationMinutes: 84,
    distractionReason: "Meeting spillover",
    focusQuality: "Medium",
    notes: "Updated the renewal risk register after a client call. The call clarified priority accounts but left several emotional threads active.",
    outcome: "Separated delivery risks from commercial risks and assigned owners for the two unresolved items.",
    context: "Post-call writing is productive when it is structured as cleanup rather than fresh strategy."
  },
  {
    id: "session-012",
    project: "Atlas Brief",
    sessionDate: "2026-06-03",
    startLabel: "14:10",
    durationMinutes: 67,
    distractionReason: "Context switching",
    focusQuality: "Medium",
    notes: "Integrated finance comments while checking the source model and the draft side by side. Switching tools slowed the edits.",
    outcome: "Reconciled the margin paragraph with the latest forecast and marked two assumptions for review.",
    context: "The brief improves when source material is staged before editing begins."
  },
  {
    id: "session-013",
    project: "Product Strategy",
    sessionDate: "2026-06-02",
    startLabel: "08:05",
    durationMinutes: 101,
    distractionReason: "Unclear scope",
    focusQuality: "High",
    notes: "Started with a fuzzy backlog question, then rewrote it as a retention threshold decision before drafting.",
    outcome: "Produced a decision memo that cut three low-impact roadmap ideas and promoted one onboarding bet.",
    context: "Scope repair cost fifteen minutes but unlocked a deep strategy block."
  },
  {
    id: "session-014",
    project: "Learning Plan",
    sessionDate: "2026-06-02",
    startLabel: "12:40",
    durationMinutes: 41,
    distractionReason: "Context switching",
    focusQuality: "Medium",
    notes: "Alternated between the course outline and project notes, which helped identify gaps but made recall practice shallow.",
    outcome: "Chose the next three lessons and removed a duplicated review task.",
    context: "Planning can tolerate context switches; practice quality cannot."
  },
  {
    id: "session-015",
    project: "Research Notes",
    sessionDate: "2026-06-01",
    startLabel: "09:35",
    durationMinutes: 89,
    distractionReason: "Messages",
    focusQuality: "Medium",
    notes: "Summarized two papers while fielding a few coordination messages. The notes stayed accurate, but synthesis was slower.",
    outcome: "Added a clean annotated bibliography section and tagged one paper for deeper critique.",
    context: "Message interruptions are tolerable for extraction work, but not for original synthesis."
  },
  {
    id: "session-016",
    project: "Ops Cleanup",
    sessionDate: "2026-06-01",
    startLabel: "15:50",
    durationMinutes: 112,
    distractionReason: "Fatigue",
    focusQuality: "Low",
    notes: "Pushed through a long admin block after a full day of calls. The final checks took twice as long as expected.",
    outcome: "Closed the aging task queue but left a verification note to recheck two entries tomorrow.",
    context: "Long cleanup late in the day creates rework risk even when the checklist is clear."
  },
  {
    id: "session-017",
    project: "Client Renewal",
    sessionDate: "2026-05-31",
    startLabel: "10:05",
    durationMinutes: 63,
    distractionReason: "Environment",
    focusQuality: "High",
    notes: "Reviewed the account timeline from a quiet library desk and avoided opening email until the draft was complete.",
    outcome: "Built a concise renewal timeline with clear proof points for adoption, support load, and expansion risk.",
    context: "A quiet external workspace helped client evidence review more than it helped creative drafting."
  },
  {
    id: "session-018",
    project: "Learning Plan",
    sessionDate: "2026-05-31",
    startLabel: "17:25",
    durationMinutes: 24,
    distractionReason: "Fatigue",
    focusQuality: "Low",
    notes: "Attempted a final review block and mostly confirmed that recall quality had dropped.",
    outcome: "Logged the weak areas and moved the actual drill work to the next morning.",
    context: "Stopping early preserved the plan better than forcing another tired pass."
  }
];

const durationBands = [
  { id: "all", label: "All durations", min: 0, max: Infinity },
  { id: "short", label: "Under 45 minutes", min: 0, max: 44 },
  { id: "standard", label: "45 to 90 minutes", min: 45, max: 90 },
  { id: "deep", label: "Over 90 minutes", min: 91, max: Infinity }
];

const state = {
  project: "all",
  date: "all",
  duration: "all",
  distraction: "all",
  search: "",
  selectedSessionId: sessions[0].id
};

const elements = {};

document.addEventListener("DOMContentLoaded", () => {
  bindElements();
  populateFilters();
  bindEvents();
  render();
});

function bindElements() {
  elements.summaryDate = document.querySelector("#summaryDate");
  elements.summaryCards = document.querySelector("#summaryCards");
  elements.projectFilter = document.querySelector("#projectFilter");
  elements.dateFilter = document.querySelector("#dateFilter");
  elements.durationFilter = document.querySelector("#durationFilter");
  elements.distractionFilter = document.querySelector("#distractionFilter");
  elements.searchFilter = document.querySelector("#searchFilter");
  elements.resultCount = document.querySelector("#resultCount");
  elements.sessionList = document.querySelector("#sessionList");
  elements.detailPanel = document.querySelector("#detailPanel");
  elements.emptyState = document.querySelector("#emptyState");
  elements.resetButton = document.querySelector("#resetButton");
  elements.emptyResetButton = document.querySelector("#emptyResetButton");
}

function bindEvents() {
  elements.projectFilter.addEventListener("change", (event) => updateFilter("project", event.target.value));
  elements.dateFilter.addEventListener("change", (event) => updateFilter("date", event.target.value));
  elements.durationFilter.addEventListener("change", (event) => updateFilter("duration", event.target.value));
  elements.distractionFilter.addEventListener("change", (event) => updateFilter("distraction", event.target.value));
  elements.searchFilter.addEventListener("input", (event) => updateFilter("search", event.target.value));
  elements.resetButton.addEventListener("click", resetLedger);
  elements.emptyResetButton.addEventListener("click", resetLedger);
}

function populateFilters() {
  fillSelect(elements.projectFilter, "All projects", uniqueValues("project"));
  fillSelect(elements.dateFilter, "All dates", uniqueValues("sessionDate"));
  fillSelect(elements.distractionFilter, "All distractions", uniqueValues("distractionReason"));

  elements.durationFilter.innerHTML = durationBands
    .map((band) => `<option value="${band.id}">${band.label}</option>`)
    .join("");
}

function uniqueValues(key) {
  return [...new Set(sessions.map((session) => session[key]))].sort();
}

function fillSelect(select, defaultLabel, values) {
  select.innerHTML = [
    `<option value="all">${defaultLabel}</option>`,
    ...values.map((value) => `<option value="${escapeAttribute(value)}">${value}</option>`)
  ].join("");
}

function updateFilter(key, value) {
  state[key] = value;
  const matches = getFilteredSessions();

  if (!matches.some((session) => session.id === state.selectedSessionId)) {
    state.selectedSessionId = matches[0]?.id || "";
  }

  render();
}

function resetLedger() {
  state.project = "all";
  state.date = "all";
  state.duration = "all";
  state.distraction = "all";
  state.search = "";
  state.selectedSessionId = sessions[0].id;
  render();
  elements.sessionList.querySelector("button")?.focus();
}

function getFilteredSessions() {
  const query = state.search.trim().toLowerCase();
  const band = durationBands.find((item) => item.id === state.duration) || durationBands[0];

  return sessions.filter((session) => {
    const matchesProject = state.project === "all" || session.project === state.project;
    const matchesDate = state.date === "all" || session.sessionDate === state.date;
    const matchesDistraction = state.distraction === "all" || session.distractionReason === state.distraction;
    const matchesDuration = session.durationMinutes >= band.min && session.durationMinutes <= band.max;
    const searchable = session.notes.toLowerCase();
    const matchesSearch = !query || searchable.includes(query);

    return matchesProject && matchesDate && matchesDistraction && matchesDuration && matchesSearch;
  });
}

function render() {
  syncControls();
  renderSummary();
  renderSessions();
  renderDetail();
}

function syncControls() {
  elements.projectFilter.value = state.project;
  elements.dateFilter.value = state.date;
  elements.durationFilter.value = state.duration;
  elements.distractionFilter.value = state.distraction;
  elements.searchFilter.value = state.search;
}

function renderSummary() {
  const todaySessions = sessions.filter((session) => session.sessionDate === TODAY);
  const totalMinutes = todaySessions.reduce((sum, session) => sum + session.durationMinutes, 0);
  const topProject = mostCommon(todaySessions.map((session) => session.project));
  const leadingDistraction = mostCommon(todaySessions.map((session) => session.distractionReason));

  elements.summaryDate.textContent = formatDate(TODAY);
  elements.summaryCards.innerHTML = [
    summaryCard("Sessions", todaySessions.length, "Completed focus entries today"),
    summaryCard("Minutes", totalMinutes, `${formatHours(totalMinutes)} reviewed`),
    summaryCard("Top project", topProject || "None", "Most represented project"),
    summaryCard("Leading distraction", leadingDistraction || "None", "Most frequent interruption")
  ].join("");
}

function summaryCard(label, value, context) {
  return `
    <article class="summary-card">
      <p class="summary-label">${label}</p>
      <p class="summary-value">${value}</p>
      <p class="summary-context">${context}</p>
    </article>
  `;
}

function renderSessions() {
  const matches = getFilteredSessions();
  const noun = matches.length === 1 ? "session" : "sessions";
  elements.resultCount.textContent = `${matches.length} ${noun} visible`;
  elements.emptyState.hidden = matches.length > 0;

  elements.sessionList.innerHTML = matches.map((session) => `
    <button class="session-card" type="button" data-session-id="${session.id}" aria-pressed="${session.id === state.selectedSessionId}" aria-controls="detailPanel" aria-label="Inspect ${escapeAttribute(session.project)} session from ${formatDate(session.sessionDate)} at ${session.startLabel}">
      <span class="session-topline">
        <span class="session-project">${session.project}</span>
        <span class="session-date">${formatDate(session.sessionDate)} at ${session.startLabel}</span>
      </span>
      <span class="session-metrics" aria-label="${session.durationMinutes} minutes, ${session.focusQuality} focus quality, distraction: ${session.distractionReason}">
        <span class="pill">${session.durationMinutes} min</span>
        <span class="pill">${session.focusQuality} focus</span>
        <span class="pill warning">${session.distractionReason}</span>
      </span>
      <span class="session-note">${session.notes}</span>
    </button>
  `).join("");

  elements.sessionList.querySelectorAll(".session-card").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedSessionId = button.dataset.sessionId;
      render();
    });
  });
}

function renderDetail() {
  const session = sessions.find((item) => item.id === state.selectedSessionId);

  if (!session) {
    elements.detailPanel.innerHTML = `
      <div class="detail-placeholder">
        <p class="empty-title">Select a visible session to inspect the evidence.</p>
        <p class="session-note">The detail panel will show focus quality, outcome, notes, and the context behind the selected entry.</p>
      </div>
    `;
    return;
  }

  elements.detailPanel.innerHTML = `
    <article>
      <h3>${session.project}</h3>
      <p class="detail-meta">${formatDate(session.sessionDate)} at ${session.startLabel}</p>
      <dl class="detail-kv">
        <div>
          <dt>Duration</dt>
          <dd>${session.durationMinutes} minutes</dd>
        </div>
        <div>
          <dt>Distraction</dt>
          <dd>${session.distractionReason}</dd>
        </div>
        <div>
          <dt>Quality</dt>
          <dd>${session.focusQuality}</dd>
        </div>
      </dl>
    </article>
    <p class="detail-block"><strong>Focus notes</strong>${session.notes}</p>
    <p class="detail-block"><strong>Outcome</strong>${session.outcome}</p>
    <p class="detail-block"><strong>Review context</strong>${session.context}</p>
  `;
}

function mostCommon(values) {
  const counts = values.reduce((map, value) => {
    map.set(value, (map.get(value) || 0) + 1);
    return map;
  }, new Map());

  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0]?.[0] || "";
}

function formatDate(value) {
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date(`${value}T12:00:00`));
}

function formatHours(minutes) {
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  return `${hours}h ${remainder}m`;
}

function escapeAttribute(value) {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}
