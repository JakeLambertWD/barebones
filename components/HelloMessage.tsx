'use client';

import { useEffect, useState } from 'react';
import { Loader, Text, Title } from '@mantine/core';

// Asks the Express API for the message, which reads it from Postgres.
export default function HelloMessage() {
  const [message, setMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    async function loadMessage() {
      try {
        const response = await fetch('/api/hello');
        const responseBody = await response.json();
        if (!response.ok) throw new Error(responseBody.error ?? `Request failed: ${response.status}`);
        setMessage(responseBody.message);
      } catch (error) {
        setErrorMessage((error as Error).message);
      }
    }
    loadMessage();
  }, []);

  if (errorMessage) return <Text c="red">{errorMessage}</Text>;
  if (!message) return <Loader />;
  return <Title order={1}>{message}</Title>;
}
