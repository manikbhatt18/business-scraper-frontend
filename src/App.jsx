import { useState } from "react";
import { scrapeData } from "./services/api";
import { Toaster, toast } from "react-hot-toast";

// Icon component remains the same
const SearchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 mr-2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
    </svg>
);

export default function App() {
    const [query, setQuery] = useState("");
    const [location, setLocation] = useState("");
    const [maxResults, setMaxResults] = useState(10);
    const [loading, setLoading] = useState(false);
    const [results, setResults] = useState([]);
    const [csvLink, setCsvLink] = useState(null);

    // handleScrape function remains the same
    const handleScrape = async (e) => {
        e.preventDefault();
        if (!query || !location || !maxResults) {
            toast.error("Please fill all fields!");
            return;
        }
        if (maxResults < 1 || maxResults > 20) {
        toast.error("Max results should be between 1 and 20");
        return;
        }
        setLoading(true);
        setResults([]);
        setCsvLink(null);
        const loadingToast = toast.loading("Scraping data...");
        try {
            const response = await scrapeData(query, location, Number(maxResults));
            if (response.data && response.data.length > 0) {
                setResults(response.data);
                setCsvLink(response.downloadLink);
                toast.success(`Found ${response.count} results!`);
            } else {
                toast.error("No results found!");
            }
        } catch (err) {
            console.error(err);
            toast.error("Error fetching data!");
        } finally {
            setLoading(false);
            toast.dismiss(loadingToast);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex flex-col items-center justify-center p-4 sm:p-6 font-sans text-white">
            <Toaster
                position="top-center"
                reverseOrder={false}
                toastOptions={{ style: { background: "#334155", color: "#fff" } }}
            />

            <div className="w-full max-w-lg bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-2xl shadow-black/30 p-6 ring-1 ring-white/10">
                <h1 className="text-3xl font-bold text-center mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-400 flex items-center justify-center">
                    <SearchIcon />
                    Business Scraper
                </h1>
                
                {/* Form remains the same */}
                <form onSubmit={handleScrape} className="space-y-4">
                    <input
                        type="text"
                        placeholder="Enter business type (e.g. hotels, cafes)"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        className="w-full p-3 bg-slate-700/50 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300 placeholder-gray-400"
                    />
                    <input
                        type="text"
                        placeholder="Enter location (e.g. Delhi, Mumbai)"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full p-3 bg-slate-700/50 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300 placeholder-gray-400"
                    />
                    <input
                        type="number"
                        placeholder="Max results (1-20)"
                        value={maxResults}
                        min="1"
                        max="20"
                        onChange={(e) => {
                            const value = Number(e.target.value);
                            if (value > 20) setMaxResults(20); // cap at 20
                            else if (value < 1) setMaxResults(1);
                            else setMaxResults(value);
                        }}
                        className="w-full p-3 bg-slate-700/50 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300 placeholder-gray-400"
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3 font-semibold bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg hover:from-purple-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-purple-500 transition-all duration-300 transform hover:scale-105 disabled:opacity-70 disabled:scale-100"
                    >
                        {loading ? "Scraping..." : "Start Scraping"}
                    </button>
                </form>

                {/* CSV Link remains the same */}
                {csvLink && (
                    <div className="mt-6 text-center">
                        <a
                            href={`${import.meta.env.VITE_API_URL}${csvLink}`}
                            download="output.csv"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block mt-2 px-6 py-2 font-semibold bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-lg hover:from-green-600 hover:to-teal-600 transition-all duration-300 transform hover:scale-105"
                        >
                            Download CSV
                        </a>
                    </div>
                )}

                {results.length > 0 && (
                    <div className="mt-8">
                        <h2 className="text-xl font-semibold mb-4 text-slate-300">
                            Results ({results.length})
                        </h2>
                        {/* 👇 **THIS IS THE ONLY CHANGE IN THIS FILE** 👇 */}
                        <ul className="space-y-3 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                            {results.map((r, i) => (
                                <li
                                    key={i}
                                    className="p-4 border border-slate-700 rounded-lg bg-slate-800/70 hover:bg-slate-700/90 transition-colors duration-300"
                                >
                                    <p className="font-semibold text-purple-300">{r.name}</p>
                                    <p className="text-sm text-slate-400 mt-1">{r.address}</p>
                                    <p className="text-sm text-slate-400">{r.phone}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
}