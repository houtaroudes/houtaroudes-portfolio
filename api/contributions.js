const DEFAULT_USERNAME = "houtaroudes";
const USERNAME_PATTERN = /^[a-z\d](?:[a-z\d-]{0,38})$/i;

function attribute(attrs, name) {
  const match = attrs.match(new RegExp(`\\b${name}="([^"]*)"`));
  return match ? match[1] : null;
}

// GitHub renders the calendar as td cells and pairs each cell id with a tooltip
// that holds its count. Reading that page directly skips the long cache on the
// public contribution APIs.
export function parseContributions(html) {
  const counts = new Map();
  for (const match of html.matchAll(/<tool-tip\b([^>]*)>([^<]*)<\/tool-tip>/g)) {
    const id = attribute(match[1], "for");
    if (!id) continue;
    const countMatch = match[2].trim().match(/^(No|(\d[\d,]*))\s+contributions?/i);
    if (!countMatch) continue;
    const count = countMatch[1].toLowerCase() === "no" ? 0 : Number(countMatch[2].replace(/,/g, ""));
    counts.set(id, count);
  }

  const contributions = [];
  for (const match of html.matchAll(/<td\b([^>]*)>/g)) {
    const attrs = match[1];
    const date = attribute(attrs, "data-date");
    if (!date) continue;
    const id = attribute(attrs, "id");
    const level = Number(attribute(attrs, "data-level") ?? 0);
    contributions.push({ date, count: id ? counts.get(id) ?? 0 : 0, level });
  }
  contributions.sort((a, b) => a.date.localeCompare(b.date));

  const total = {};
  for (const day of contributions) {
    const year = day.date.slice(0, 4);
    total[year] = (total[year] ?? 0) + day.count;
  }
  return { contributions, total };
}

export default async function handler(req, res) {
  const requested = typeof req.query?.username === "string" ? req.query.username : DEFAULT_USERNAME;
  const username = USERNAME_PATTERN.test(requested) ? requested : DEFAULT_USERNAME;

  res.setHeader("Cache-Control", "no-store, max-age=0");
  try {
    const response = await fetch(`https://github.com/users/${encodeURIComponent(username)}/contributions`, {
      headers: {
        Accept: "text/html",
        "User-Agent": "houtaroudes-portfolio",
      },
    });
    if (!response.ok) throw new Error(`GitHub returned HTTP ${response.status}`);
    const { contributions, total } = parseContributions(await response.text());
    if (!contributions.length) throw new Error("GitHub returned no contribution days");
    res.status(200).json({ contributions, total, source: "github" });
  } catch (error) {
    res.status(502).json({ error: error.message });
  }
}
