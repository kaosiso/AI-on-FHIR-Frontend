'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { processNLQuery, fetchSuggestions } from '@/lib/api';
import FhirTable from '@/components/Fhir/FhirTable';
import BarChartComponent from '@/components/Fhir/BarChartComponent';
import PieChartComponent from '@/components/Fhir/PieChartComponent';
import Filters from '@/components/Fhir/Filter';
import LocaleSwitcher from '@/components/Fhir/LocaleSwitcher'; 

export default function HomePage() {
  const t = useTranslations(); 

  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [queryDetails, setQueryDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [filterAge, setFilterAge] = useState('');
  const [filterDiagnosis, setFilterDiagnosis] = useState('all');

  // Build conditions with code + name for dropdown
  const conditions = [
    ...new Map(
      results.map(r => [r.condition_code, { name: r.condition_name, code: r.condition_code }])
    ).values()
  ];

  
  // Map from name -> code for easier search calls
  const conditionCodeMap = {};
  conditions.forEach(c => (conditionCodeMap[c.name] = c.code));

  // Fetch autocomplete suggestions as user types
  useEffect(() => {
    
    if (!query.trim()) {
      setSuggestions([]);
      return;
    }

    const fetch = async () => {
      try {
        const data = await fetchSuggestions(query);
        setSuggestions(data.suggestions);
      } catch (err) {
        console.error('Failed to fetch suggestions:', err);
      }
    };
    fetch();
  }, [query]);

  // Fetch all patients by default when page loads
  useEffect(() => {
    const fetchAllPatients = async () => {
      try {
        const response = await processNLQuery('List all patients');
        setResults(response.patients);
        setQueryDetails(response.query_details);
      } catch (err) {
        console.error('Failed to load default patients:', err);
      }
    };
    fetchAllPatients();
  }, []);

  const handleSearch = async (diagnosisCode = null) => {
    if (!query.trim()) return;
    setLoading(true);
    setError(null);

    try {
      const response = await processNLQuery(query, diagnosisCode);
      setResults(response.patients);
      setQueryDetails(response.query_details);
    } catch (err) {
      console.error('Search failed:', err);
      setError(err.message || t('error.connection')); 
      setResults([]);
      setQueryDetails(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">{t('title')}</h1>
        <LocaleSwitcher /> 
      </div>

      <Filters
        query={query}
        setQuery={setQuery}
        filterAge={filterAge}
        setFilterAge={setFilterAge}
        filterDiagnosis={filterDiagnosis}
        setFilterDiagnosis={setFilterDiagnosis}
        conditions={conditions}
        conditionCodeMap={conditionCodeMap}
        onSearch={handleSearch}
        suggestions={suggestions}
      />

      {loading && <p className="text-blue-500">{t('processing')}</p>}
      {error && <p className="text-red-500">{t('error.general')}</p>}

      {queryDetails && (
        <div className="p-4 bg-gray-100 rounded">
          <p>
            <strong>Intent:</strong> {queryDetails.intent}
          </p>
          <p>
            <strong>FHIR URL:</strong>{' '}
            <code>{queryDetails.simulated_fhir_url}</code>
          </p>
        </div>
      )}

      {queryDetails && (
        queryDetails.intent === 'COUNT' ? (
          <h2 className="text-xl">
            {t('resultsCount', { count: results.length })}
          </h2>
        ) : (
          <FhirTable data={results} />
        )
      )}

      {results.length > 0 && (
        <div className="flex flex-wrap gap-10 mt-6">
          <BarChartComponent data={results} />
          <PieChartComponent data={results} conditions={conditions} />
        </div>
      )}
    </div>
  );
}
