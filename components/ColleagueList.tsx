"use client";

import { List, Loader, Text } from "@mantine/core";
import { useEffect, useState } from "react";

type Colleague = { uid: number; firstname: string; lastname: string };

export default function ColleagueList() {
  const [colleagues, setColleagues] = useState<Colleague[] | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const handleColleagues = async () => {
      try {
        const response = await fetch("/api/colleagues");
        if (!response.ok) throw new Error(`Request failed: ${response.status}`);
        const data = await response.json();
        setColleagues(data.colleagues);
      } catch (error) {
        console.error(error);
        setErrorMessage("Could not load colleagues");
      }
    };

    handleColleagues();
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
