// Counts visitors for the map in Rosa's corner. Runs on Vercel, with an Upstash Redis store connected.
// It keeps a country, a city, a rounded position and a number. No IP addresses, cookies or names.

const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

const reply = (body, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { "content-type": "application/json", "cache-control": "no-store" }
});

async function store(commands) {
  const answer = await fetch(url + "/pipeline", {
    method: "POST",
    headers: { authorization: "Bearer " + token, "content-type": "application/json" },
    body: JSON.stringify(commands)
  });
  if (!answer.ok) throw new Error("The store answered " + answer.status);
  return (await answer.json()).map((r) => { if (r.error) throw new Error(r.error); return r.result; });
}

// Where the visitor is, as Vercel works it out. The city is left empty when it isn't known.
function placeOf(request) {
  const read = (name) => request.headers.get("x-vercel-ip-" + name) || "";
  const country = read("country").toUpperCase();
  if (!/^[A-Z]{2}$/.test(country)) return null;
  let city = read("city");
  try { city = decodeURIComponent(city); } catch { /* keep it as it came */ }
  city = city.replace(/[|<>]/g, "").slice(0, 60);
  const lat = parseFloat(read("latitude")), lon = parseFloat(read("longitude"));
  const known = Number.isFinite(lat) && Number.isFinite(lon);
  return { key: country + "|" + city, spot: known ? lat.toFixed(1) + "," + lon.toFixed(1) : "" };
}

const pairs = (flat) => { const all = {}; for (let i = 0; i < (flat || []).length; i += 2) all[flat[i]] = flat[i + 1]; return all; };

async function everyone(you) {
  const [counts, spots] = (await store([["HGETALL", "visits:people"], ["HGETALL", "visits:spots"]])).map(pairs);
  const places = Object.entries(counts).map(([key, people]) => {
    const [country, city] = key.split("|"), [lat, lon] = (spots[key] || "").split(",").map(Number);
    return { country, city, people: Number(people), lat: spots[key] ? lat : null, lon: spots[key] ? lon : null, you: key === you };
  });
  return { places };
}

async function answer(request, count) {
  if (!url || !token) return reply({ error: "No store is connected yet." }, 503);
  try {
    const place = placeOf(request);
    if (count) {
      // Only this site's own pages can add a visitor, and search engines aren't people.
      const from = request.headers.get("sec-fetch-site");
      if (from && from !== "same-origin") return reply({ error: "Not from here." }, 403);
      const robot = /bot|crawl|spider|slurp|preview|headless|lighthouse/i.test(request.headers.get("user-agent") || "");
      if (place && !robot) {
        const commands = [["HINCRBY", "visits:people", place.key, 1]];
        if (place.spot) commands.push(["HSETNX", "visits:spots", place.key, place.spot]);
        await store(commands);
      }
    }
    return reply(await everyone(place && place.key));
  } catch (error) {
    console.error(error);
    return reply({ error: "The visitor map is resting." }, 502);
  }
}

export const GET = (request) => answer(request, false);
export const POST = (request) => answer(request, true);
