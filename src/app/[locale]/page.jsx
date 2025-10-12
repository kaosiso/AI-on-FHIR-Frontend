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
  const [allConditions, setAllConditions] = useState([]); 

  // Fetch autocomplete suggestions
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

  // Fetch all conditions (once)
  useEffect(() => {
    const fetchAllConditions = async () => {
      try {
        const response = await processNLQuery('List all conditions');
        if (response?.conditions) {
          setAllConditions(response.conditions);
        } else if (response?.patients?.length) {
          // fallback: extract from patients
          const unique = new Map(
            response.patients.map(p => [p.condition_code, { name: p.condition_name, code: p.condition_code }])
          );
          setAllConditions([...unique.values()]);
        }
      } catch (err) {
        console.error('Failed to load conditions:', err);
      }
    };
    fetchAllConditions();
  }, []);

  // Default: load all patients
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

  const handleSearch = async (data) => {
    if (!data) return;
    setResults(data.patients || []);
    setQueryDetails(data.query_details || null);
  };

  const conditionCodeMap = {};
  allConditions.forEach(c => (conditionCodeMap[c.code] = c.name));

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
        conditions={allConditions}  
        conditionCodeMap={conditionCodeMap}
        onSearch={handleSearch}
        suggestions={suggestions}
      />

      {loading && <p className="text-blue-500">{t('processing')}</p>}
      {error && <p className="text-red-500">{t('error.general')}</p>}

      {queryDetails && (
        <div className="p-4 bg-gray-100 rounded">
          <p><strong>Intent:</strong> {queryDetails.intent}</p>
          <p><strong>FHIR URL:</strong> <code>{queryDetails.simulated_fhir_url}</code></p>
        </div>
      )}

      {queryDetails && (
        queryDetails.intent === 'COUNT' ? (
          <h2 className="text-xl">{t('resultsCount', { count: results.length })}</h2>
        ) : (
          <FhirTable data={results} />
        )
      )}

      {results.length > 0 && (
        <div className="flex flex-wrap gap-10 mt-6">
          <BarChartComponent data={results} />
          <PieChartComponent data={results} conditions={allConditions} />
        </div>
      )}
    </div>
  );
}
