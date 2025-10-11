'use client';

import { useTranslations } from 'next-intl';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';

export default function BarChartComponent({ data }) {
  const t = useTranslations();

  if (!data || data.length === 0) return <p>{t('charts.noDataBar')}</p>;

  // Count patients per condition
  const diseaseCounts = data.reduce((acc, curr) => {
    acc[curr.condition_name] = (acc[curr.condition_name] || 0) + 1;
    return acc;
  }, {});

  const chartData = Object.entries(diseaseCounts).map(([condition, count]) => ({
    letter: condition[0].toUpperCase(),
    condition,
    count,
  }));

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#A28CF7', '#FF6B6B'];

  return (
    <div className="flex flex-col items-center">
      <h2 className="text-lg font-semibold mb-2">{t('charts.patientsPerCondition')}</h2>
      <BarChart width={200} height={300} data={chartData}>
        <XAxis dataKey="letter" />
        <YAxis />
        <Tooltip 
          formatter={(value, name, props) => [`${value} ${t('charts.patients')}`, props.payload.condition]} 
        />
        <Bar dataKey="count" name={t('charts.numberOfPatients')}>
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Bar>
      </BarChart>

      {/* Legend mapping letters to full condition names */}
      <div className="mt-2 text-sm flex flex-col items-start">
        {chartData.map(entry => (
          <div key={entry.letter}>
            <strong>{entry.letter}</strong> = {entry.condition}
          </div>
        ))}
      </div>
    </div>
  );
}
