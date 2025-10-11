'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import AutocompleteInput from './AutocompleteInput';
import { processNLQuery } from '@/lib/api'; 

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
  const t = useTranslations('filters'); // namespace is 'filters'
  const locale = useLocale(); 

  const handleCombinedSearch = async () => {
    let combinedQuery = query.trim();

    if (filterAge?.trim()) {
      combinedQuery += ` patients age ${filterAge}`;
    }

    if (filterDiagnosis && filterDiagnosis !== 'all') {
      combinedQuery += ` with ${filterDiagnosis}`;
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
    } catch (error) {
      console.error('Error processing query:', error);
    }
  };

  return (
    <div className="flex flex-wrap gap-4 items-center">
      {/* Autocomplete input */}
      <AutocompleteInput
        query={query}
        setQuery={setQuery}
        suggestions={suggestions}
      />

      {/* Age filter */}
      <input
        type="number"
        placeholder={t('age')} 
        value={filterAge}
        onChange={(e) => setFilterAge(e.target.value)}
        className="border rounded px-2 py-1"
      />

      {/* Diagnosis filter */}
      <Select
        value={filterDiagnosis || 'all'}
        onValueChange={setFilterDiagnosis}
      >
        <SelectTrigger className="w-48">
          <SelectValue placeholder={t('diagnosis')} /> 
        </SelectTrigger>
        <SelectContent>
          {/* Use t('all') directly because useTranslations('filters') already scopes it */}
          <SelectItem value="all">{t('all')}</SelectItem>

          {/* Map conditions and translate using conditions.{code} */}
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
