import { useEffect, useMemo, useState } from "react";
import UseAnimations from "react-useanimations";
import githubIcon from "react-useanimations/lib/github";

// The server endpoint reads GitHub's contribution page directly, because the
// public contribution APIs cache their answers for an hour or more. Overridable
// for tests.
const REFRESH_MS = 30 * 1000;

// Returning to the tab or window refreshes right away, but not more often than
// this, so flicking between windows cannot turn into one request per alt-tab.
const MIN_REFRESH_GAP_MS = 5 * 1000;

const FALLBACK_API = "https://github-contributions-api.jogruber.de/v4";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const GithubIcon = ({ s = 16 }) => <UseAnimations animation={githubIcon} size={s} />;

export default function GitHubHeatmap({ username = "houtaroudes", year, refreshMs = REFRESH_MS }) {
  // The chart year is state rather than a value sampled once at mount: a tab
  // left open over New Year would otherwise keep showing, and keep re-fetching,
  // the previous year. An explicit `year` prop pins it; without one it follows
  // the clock and rolls over on the first refresh after the date changes.
  const [activeYear, setActiveYear] = useState(() => year ?? new Date().getFullYear());
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);
  const [refreshedAt, setRefreshedAt] = useState(null);

  useEffect(() => {
    let cancelled = false;
    let timer = null;
    // Kept in the effect closure rather than in state on purpose: once a chart
    // has rendered, a later refresh that fails must leave it alone instead of
    // swapping working data for the error card. Only a first load may do that.
    let gotData = false;
    let lastLoadAt = 0;

    async function fetchContributions() {
      try {
        const res = await fetch(`/api/contributions?username=${encodeURIComponent(username)}&t=${Date.now()}`, { cache: "no-store" });
        const type = res.headers.get("content-type") || "";
        if (!res.ok || !type.includes("application/json")) throw new Error("live contributions API error");
        const json = await res.json();
        if (!Array.isArray(json?.contributions) || !json.contributions.length) throw new Error("live contributions API returned no days");
        return json;
      } catch {
        // Local Vite dev has no serverless route, and a GitHub page change can
        // break the parser. The older API still keeps the chart populated.
        const res = await fetch(`${FALLBACK_API}/${encodeURIComponent(username)}?t=${Date.now()}`, { cache: "no-store" });
        if (!res.ok) throw new Error("contributions API error");
        return res.json();
      }
    }

    async function load() {
      lastLoadAt = Date.now();
      try {
        const json = await fetchContributions();
        if (cancelled) return;
        gotData = true;
        setData(json);
        setError(false);
        setRefreshedAt(Date.now());
        if (year === undefined) {
          const nowYear = new Date().getFullYear();
          setActiveYear((prev) => (prev === nowYear ? prev : nowYear));
        }
      } catch {
        if (!cancelled && !gotData) setError(true);
      }
    }

    function startTimer() {
      if (timer === null && refreshMs > 0) timer = setInterval(load, refreshMs);
    }

    function stopTimer() {
      if (timer !== null) {
        clearInterval(timer);
        timer = null;
      }
    }

    // Polling a background tab is pure waste, so the timer only runs while the
    // page is visible. Coming back into view refreshes straight away rather
    // than waiting out whatever is left of the interval, but only once the data
    // is genuinely getting old, so flicking between windows stays cheap.
    function refreshIfStale() {
      if (document.visibilityState === "visible" && Date.now() - lastLoadAt > MIN_REFRESH_GAP_MS) load();
    }

    function onVisibilityChange() {
      if (document.visibilityState === "visible") {
        refreshIfStale();
        startTimer();
      } else {
        stopTimer();
      }
    }

    load();
    if (document.visibilityState === "visible") startTimer();
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("focus", refreshIfStale);

    return () => {
      cancelled = true;
      stopTimer();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("focus", refreshIfStale);
    };
  }, [username, refreshMs, year]);

  const { weeks, monthLabels, longestStreak, total } = useMemo(() => {
    if (!data) return { weeks: [], monthLabels: [], longestStreak: 0, total: 0 };
    const days = (data.contributions || []).filter((d) => d.date.startsWith(String(activeYear)));
    if (!days.length) return { weeks: [], monthLabels: [], longestStreak: 0, total: 0 };

    // Pad the first week so columns align with weekdays (Sunday first).
    const firstDow = new Date(days[0].date + "T00:00:00Z").getUTCDay();
    const cells = [...Array(firstDow).fill(null), ...days];
    const wks = [];
    for (let i = 0; i < cells.length; i += 7) wks.push(cells.slice(i, i + 7));

    // Month labels at the column where each new month starts.
    const labels = [];
    let lastMonth = -1;
    wks.forEach((wk, col) => {
      const first = wk.find(Boolean);
      if (!first) return;
      const m = new Date(first.date + "T00:00:00Z").getUTCMonth();
      if (m !== lastMonth) {
        labels.push({ col, label: MONTHS[m] });
        lastMonth = m;
      }
    });

    // Longest streak of consecutive active days.
    let cur = 0;
    let best = 0;
    days.forEach((d) => {
      cur = d.count > 0 ? cur + 1 : 0;
      if (cur > best) best = cur;
    });

    const totalFromDays = days.reduce((a, d) => a + d.count, 0);
    return { weeks: wks, monthLabels: labels, longestStreak: best, total: data.total?.[String(activeYear)] ?? totalFromDays };
  }, [data, activeYear]);

  if (error) {
    return (
      <div className="gh-heatmap-card gh-heatmap-error reveal">
        <GithubIcon s={20} />
        <p>Couldn't load GitHub activity right now.</p>
        <a href={`https://github.com/${username}`} target="_blank" rel="noreferrer">
          @{username} on GitHub →
        </a>
      </div>
    );
  }

  return (
    <div className="gh-heatmap-card reveal reveal-delay-1">
      <div className="gh-heatmap-head">
        <a className="gh-heatmap-user" href={`https://github.com/${username}`} target="_blank" rel="noreferrer">
          <GithubIcon s={16} /> @{username}
        </a>
        {data && (
          <div
            className="gh-heatmap-stats"
            title={refreshedAt ? `Last refreshed ${new Date(refreshedAt).toLocaleTimeString()}` : undefined}
          >
            <span>
              <strong>{total}</strong> contributions in {activeYear}
            </span>
            <span className="gh-stat-sep">·</span>
            <span>
              <strong>{longestStreak}</strong>-day streak
            </span>
          </div>
        )}
      </div>

      <div className="gh-heatmap-scroll">
        {data ? (
          <div className="gh-heatmap-inner">
            <div className="gh-heatmap-months">
              {monthLabels.map((m) => (
                <span key={`${m.label}-${m.col}`} style={{ gridColumnStart: m.col + 1 }}>
                  {m.label}
                </span>
              ))}
            </div>
            <div className="gh-heatmap-grid">
              {weeks.flatMap((wk, ci) =>
                wk.map((d, ri) =>
                  d ? (
                    <div
                      key={d.date}
                      className="gh-day"
                      data-level={d.level}
                      title={`${d.count} contribution${d.count === 1 ? "" : "s"} on ${d.date}`}
                    />
                  ) : (
                    <div key={`pad-${ci}-${ri}`} className="gh-day gh-day-pad" />
                  )
                )
              )}
            </div>
          </div>
        ) : (
          <div className="gh-heatmap-inner" aria-hidden="true">
            <div className="gh-heatmap-grid">
              {Array.from({ length: 53 * 7 }).map((_, i) => (
                <div key={i} className="gh-day gh-day-loading" />
              ))}
            </div>
          </div>
        )}
      </div>

      {data && (
        <div className="gh-heatmap-legend">
          <span>Less</span>
          {[0, 1, 2, 3, 4].map((l) => (
            <span key={l} className="gh-day gh-legend-day" data-level={l} />
          ))}
          <span>More</span>
        </div>
      )}
    </div>
  );
}
