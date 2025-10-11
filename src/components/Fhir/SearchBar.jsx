import React, { useState, useEffect } from 'react';

export default function SearchBar({ query, setQuery, onSearch, loading }) {
  const [suggestions, setSuggestions] = useState([]);

  // Fetch suggestions when query changes
  useEffect(() => {
    if (!query) return;

    const controller = new AbortController();
    const signal = controller.signal;

    fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/suggest?q=${encodeURIComponent(query)}`, { signal })
      .then(res => res.json())
      .then(data => setSuggestions(data.suggestions || []))
      .catch(err => {
        if (err.name !== 'AbortError') console.error('Suggestions fetch error:', err);
      });


    return () => controller.abort();
  }, [query]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch();
    setSuggestions([]); 
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <div className="flex gap-4">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g., Show me all diabetic patients over 50..."
          className="flex-grow p-3 border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500"
          disabled={loading}
          autoComplete="off"
        />
        <button
          type="submit"
          disabled={loading}
          className={`p-3 rounded text-white font-semibold ${loading ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700'}`}
        >
          {loading ? 'Searching...' : 'Search with NLP'}
        </button>
      </div>

      {/* Suggestions dropdown */}
      {suggestions.length > 0 && (
        <ul className="border border-gray-300 rounded mt-1 max-h-40 overflow-auto bg-white shadow-md">
          {suggestions.map((s, idx) => (
            <li
              key={idx}
              className="p-2 hover:bg-gray-100 cursor-pointer"
              onClick={() => setQuery(s)}
            >
              {s}
            </li>
          ))}
        </ul>
      )}
    </form>
  );
}
