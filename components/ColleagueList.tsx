'use client';

import { useEffect, useState } from 'react';
import { List, Loader, Text } from '@mantine/core';

type Colleague = { uid: number; firstname: string; lastname: string };

// Asks the Express API for the colleagues, which reads them from Postgres.
export default function ColleagueList() {
  const [colleagues, setColleagues] = useState<Colleague[] | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    async function loadColleagues() {
      try {
        const response = await fetch('/api/colleagues');
        const responseBody = await response.json();
        if (!response.ok) throw new Error(responseBody.error ?? `Request failed: ${response.status}`);
        setColleagues(responseBody.colleagues);
      } catch (error) {
        setErrorMessage((error as Error).message);
      }
    }
    loadColleagues();
  }, []);

  if (errorMessage) return <Text c="red">{errorMessage}</Text>;
  if (!colleagues) return <Loader />;
  return (
    <List>
      {colleagues.map((colleague) => (
        <List.Item key={colleague.uid}>
          {colleague.firstname} {colleague.lastname}
        </List.Item>
      ))}
    </List>
  );
}
