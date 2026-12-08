import { env } from "$env/dynamic/private";
import { error } from "@sveltejs/kit";
import { fetchWithRetry } from "$lib/server/api.js";
const url = env.API_BASE_URL || "http://localhost:3000/api/v0.1.0-beta.1";

export const load = async ({ cookies, fetch }) => {
  const token = cookies.get("token") || null;

  try {
    const res = await fetchWithRetry(fetch, `${url}/constellations`, {
      headers: token ? { 'Authorization': `Bearer ${token}` } : {}
    });

    // A sleeping or restarting backend can answer with an HTML error page instead of JSON
    if (!res.headers.get("content-type")?.includes("application/json")) {
      console.error(`Unexpected ${res.status} response from ${url}/constellations:`, (await res.text()).slice(0, 200));
      return {
        constellations: null,
        error: "The server is starting up. Please refresh in a moment."
      };
    }

    const json = await res.json();

    if (!res.ok) {
      return {
        constellations: null,
        error: json.message
      };
    }

    return {
      constellations: json,
      error: null
    };
  } catch (err) {
    console.error(`Failed to fetch ${url}/constellations:`, err);
    return {
      constellations: null,
      error: "Server is offline. Please try again later."
    }
  }
}