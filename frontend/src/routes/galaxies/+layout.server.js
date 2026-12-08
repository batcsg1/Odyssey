import { env } from "$env/dynamic/private";
import { error } from "@sveltejs/kit";
import { fetchWithRetry } from "$lib/server/api.js";
const url = env.API_BASE_URL || "http://localhost:3000/api/v0.1.0-beta.1";

export const load = async ({ cookies, fetch }) => {
  const token = cookies.get("token") || null;

  const headers = token
    ? { Authorization: `Bearer ${token}` }
    : {};

  try {
    const [galaxiesRes, constellationsRes] = await Promise.all([
      fetchWithRetry(fetch, `${url}/galaxies`, { headers }),
      fetchWithRetry(fetch, `${url}/constellations`, { headers })
    ]);

    // A sleeping or restarting backend can answer with an HTML error page instead of JSON
    for (const res of [galaxiesRes, constellationsRes]) {
      if (!res.headers.get("content-type")?.includes("application/json")) {
        console.error(`Unexpected ${res.status} response from ${res.url}:`, (await res.text()).slice(0, 200));
        return {
          galaxies: null,
          constellationMap: null,
          error: "The server is starting up. Please refresh in a moment."
        };
      }
    }

    const galaxiesJson = await galaxiesRes.json();
    const constellationsJson = await constellationsRes.json();

    if (!galaxiesRes.ok) {
      return { galaxies: null, constellationMap: null, error: galaxiesJson.message };
    }

    if (!constellationsRes.ok) {
      return { galaxies: null, constellationMap: null, error: constellationsJson.message };
    }

    const constellationMap = Object.fromEntries(
      constellationsJson.data.map(c => [c.id, c.name])
    );

    console.log(constellationMap);

    return {
      galaxies: galaxiesJson,
      constellationMap,
      error: null
    };
  } catch (err) {
    console.error("Failed to fetch galaxies or constellations:", err);
    return {
      galaxies: null,
      constellationMap: null,
      error: "Server is offline. Please try again later."
    }
  }
}