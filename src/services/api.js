const API_BASE_URL = `${import.meta.env.VITE_API_URL}/api`;



//const API_BASE_URL = "http://localhost:5000/api";



export const scrapeData = async (query, location, maxResults) => {
  const response = await fetch(`${API_BASE_URL}/scrape`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, location, maxResults }), 
  });
  return response.json();
};
