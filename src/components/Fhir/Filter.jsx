'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import AutocompleteInput from './AutocompleteInput';
import { processNLQuery } from '@/lib/api'; 
import { useState } from 'react';

export default function Filters({
  query,
  setQuery,
  filterAge,
  setFilterAge,
  filterDiagnosis,
  setFilterDiagnosis,
  conditions,
  onSearch,
  suggestions,
  conditionCodeMap = {},
}) {
  const t = useTranslations('filters');
  const locale = useLocale(); 

  const [ageCondition, setAgeCondition] = useState('equal');

  const handleCombinedSearch = async () => {
    let combinedQuery = query.trim();

    if (filterAge?.trim()) {
      const ageText =
        ageCondition === 'over'
          ? `patients over ${filterAge}`
          : ageCondition === 'under'
          ? `patients under ${filterAge}`
          : `patients age ${filterAge}`;
      combinedQuery += ` ${ageText}`;
    }

    if (filterDiagnosis && filterDiagnosis !== 'all') {
      const diagnosisText = `with ${filterDiagnosis}`;
      if (!combinedQuery.includes(diagnosisText)) {
        combinedQuery += ` ${diagnosisText}`;
      }
    }

    if (!combinedQuery.trim()) {
      combinedQuery = 'List all patients';
    }

    setQuery(combinedQuery);

    const diagnosisCode =
      filterDiagnosis && conditionCodeMap[filterDiagnosis]
        ? conditionCodeMap[filterDiagnosis]
        : null;

    try {
      const data = await processNLQuery(combinedQuery, diagnosisCode, locale);
      onSearch(data);

      // Reset filters after search
      setFilterAge('');
      setFilterDiagnosis('all');
      setAgeCondition('equal');
    } catch (error) {
      console.error('Error processing query:', error);
    }
  };

  return (
    <div className="flex flex-wrap gap-4 items-center">
      {/* Autocomplete input */}
      <AutocompleteInput query={query} setQuery={setQuery} suggestions={suggestions} />

      {/* Age filter + condition */}
      <div className="flex items-center gap-2">
        <Select value={ageCondition} onValueChange={setAgeCondition}>
          <SelectTrigger className="w-24">
            <SelectValue placeholder={t('age')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="over">{t('over')}</SelectItem>
            <SelectItem value="under">{t('under')}</SelectItem>
            <SelectItem value="equal">{t('equal')}</SelectItem>
          </SelectContent>
        </Select>

        <input
          type="number"
          placeholder={t('age')}
          value={filterAge}
          onChange={(e) => setFilterAge(e.target.value)}
          className="border rounded px-2 py-1 w-24"
        />
      </div>

      {/* Diagnosis filter */}
      <Select value={filterDiagnosis || 'all'} onValueChange={setFilterDiagnosis}>
        <SelectTrigger className="w-48">
          <SelectValue placeholder={t('diagnosis')} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">{t('all')}</SelectItem>
          {conditions.map((c) => (
            <SelectItem key={c.code} value={c.code}>
              {t(`conditions.${c.code}`)} ({c.code})
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Search button */}
      <Button onClick={handleCombinedSearch}>{t('search')}</Button>
    </div>
  );
}
