"use client";

import type { Colleague } from "@/types/colleague";
import { Loader, Table, Text } from "@mantine/core";
import { useEffect, useState } from "react";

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
        console.log(data.colleagues);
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
    <Table>
      <Table.Thead>
        <Table.Tr>
          <Table.Th>First name</Table.Th>
          <Table.Th>Last name</Table.Th>
          <Table.Th>Job title</Table.Th>
          <Table.Th>Team</Table.Th>
          <Table.Th>Email</Table.Th>
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>
        {colleagues.map((colleague) => (
          <Table.Tr key={colleague.uid}>
            <Table.Td>{colleague.firstname}</Table.Td>
            <Table.Td>{colleague.lastname}</Table.Td>
            <Table.Td>{colleague.jobtitle ?? "—"}</Table.Td>
            <Table.Td>{colleague.team ?? "—"}</Table.Td>
            <Table.Td>{colleague.email ?? "—"}</Table.Td>
          </Table.Tr>
        ))}
      </Table.Tbody>
    </Table>
  );
}
