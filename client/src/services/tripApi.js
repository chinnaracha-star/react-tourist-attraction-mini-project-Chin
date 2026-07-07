const TRIPS_API_URL = "http://localhost:4001/trips";

export async function getTrips(keywords, signal) {
  const query = new URLSearchParams({ keywords });
  const response = await fetch(`${TRIPS_API_URL}?${query}`, { signal });

  if (!response.ok) {
    throw new Error("Cannot fetch trips");
  }

  const result = await response.json();
  return result.data;
}
