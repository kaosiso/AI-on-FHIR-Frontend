'use client';

import { useTranslations } from 'next-intl';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Card, CardContent } from '@/components/ui/card';

export default function FhirTable({ data }) {
  const t = useTranslations(); 
  const tTable = useTranslations('table');

  if (!data || data.length === 0) {
    return <p className="text-gray-500">{tTable('no_data')}</p>;
  }

  return (
    <Card>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{tTable('name')}</TableHead>
              <TableHead>{tTable('age')}</TableHead>
              <TableHead>{tTable('condition')}</TableHead>
            </TableRow>
          </TableHeader>
         <TableBody>
          {data.map((r, idx) => (
            <TableRow key={idx}>
              <TableCell>{r.name}</TableCell>
              <TableCell>{r.age}</TableCell>
              <TableCell>
                {t(`conditions.${r.condition_name.toLowerCase()}`, r.condition_name)}
              </TableCell>

            </TableRow>
          ))}
        </TableBody>

        </Table>
      </CardContent>
    </Card>
  );
}
