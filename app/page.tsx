import { Center, Stack } from '@mantine/core';
import ColleagueList from '@/components/ColleagueList';

export default function HomePage() {
  return (
    <Center mih="100vh">
      <Stack align="center">
        <ColleagueList />
      </Stack>
    </Center>
  );
}
