/**
 * @file Helpers for calling the Odyssey API from server load functions
 * @author Samuel Batchelor
 */

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Fetch from the API, retrying while the backend is waking up.
 * Render's free tier sleeps when idle, so the first requests after a quiet
 * period can fail or return an HTML error page instead of JSON.
 * The final response (or error) is passed back for the caller to handle.
 */
export async function fetchWithRetry(fetch, url, options = {}, { retries = 2, delay = 4000 } = {}) {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url, options);
      const isJson = res.headers.get("content-type")?.includes("application/json");

      if ((isJson && res.status < 500) || attempt > retries) {
        return res;
      }

      console.warn(`Attempt ${attempt}: unexpected ${res.status} response from ${url}, retrying`);
      await res.body?.cancel();
    } catch (err) {
      if (attempt > retries) {
        throw err;
      }
      console.warn(`Attempt ${attempt}: failed to reach ${url}, retrying`, err);
    }

    await wait(delay);
  }
}
