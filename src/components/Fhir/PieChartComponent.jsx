'use client';

import { useTranslations } from 'next-intl';
import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

export default function PieChartComponent({ data, conditions }) {
  const t = useTranslations(); 

  // Guards
  if (!data || data.length === 0) return <p>{t('charts.noDataPie')}</p>;
  if (!conditions || conditions.length === 0) return <p>{t('charts.noConditionsPie')}</p>;

  // Build pie data
  const pieData = conditions.map(c => ({
    name: c.name,
    value: data.filter(r => r.condition_code === c.code).length,
  }));

  const filteredData = pieData.filter(d => d.value > 0);

  if (filteredData.length === 0) return <p>{t('charts.noPatientsMatch')}</p>;

  const COLORS = [
    '#0088FE', '#00C49F', '#FFBB28', '#FF8042',
    '#A28CF7', '#FF6B6B', '#4DD0E1', '#FF8A65', '#9CCC65', '#BA68C8'
  ];

  return (
    <div className="flex flex-col items-center">
      <h2 className="text-lg font-semibold mb-2">{t('charts.conditionDistribution')}</h2>
      <PieChart width={400} height={300}>
        <Pie
          data={filteredData}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={100}
          label
        >
          {filteredData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}
