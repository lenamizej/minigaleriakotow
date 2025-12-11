const BASE_URL = "https://api.thecatapi.com/v1/images/search";

export default {
  async getCats(limit = 6) {
    const url = `${BASE_URL}?limit=${encodeURIComponent(limit)}`;
    const res = await fetch(url);

    if (!res.ok) {
      throw new Error(`Błąd pobierania kotów: ${res.status} ${res.statusText}`);
    }

    return await res.json();
  },
};