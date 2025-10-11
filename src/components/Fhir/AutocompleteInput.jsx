'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { fetchSuggestions } from '@/lib/api';

const useDebounce = (callback, delay) => {
  const latestCallback = useRef(callback);
  useEffect(() => { latestCallback.current = callback; }, [callback]);
  return useCallback((...args) => {
    const handler = setTimeout(() => latestCallback.current(...args), delay);
    return () => clearTimeout(handler);
  }, [delay]);
};

export default function AutocompleteInput({ query, setQuery }) {
  const t = useTranslations('filters');
  const locale = useLocale();

  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const wrapperRef = useRef(null);

  const requestSuggestions = async (input) => {
    if (input.length < 2) { setSuggestions([]); setLoading(false); return; }
    setLoading(true);
    try {
      const fetched = await fetchSuggestions(input, locale);
      setSuggestions(fetched);
    } catch (err) { console.error(err); setSuggestions([]); }
    finally { setLoading(false); }
  };

  const debouncedRequest = useDebounce(requestSuggestions, 300);

  useEffect(() => { debouncedRequest(query); }, [query, debouncedRequest]);

  const handleSelect = (s) => { setQuery(s); setSuggestions([]); };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) setSuggestions([]);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={wrapperRef} className="relative w-full max-w-md">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={t('query_placeholder')}
        className="w-full border rounded px-3 py-2"
      />
      {loading && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-xs">{t('loading')}</span>}
      {suggestions.length > 0 && (
        <ul className="absolute w-full bg-white border border-t-0 rounded-b shadow max-h-60 overflow-y-auto z-10">
          {suggestions.map((s, i) => (
            <li key={i} className="px-3 py-2 cursor-pointer hover:bg-gray-100" onClick={() => handleSelect(s)}>
              {s}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
