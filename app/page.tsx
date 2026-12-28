import { Center, Stack } from '@mantine/core';
import ColleagueList from '@/components/ColleagueList';
import HelloMessage from '@/components/HelloMessage';

export default function HomePage() {
  return (
    <Center mih="100vh">
      <Stack align="center">
        <HelloMessage />
        <ColleagueList />
      </Stack>
    </Center>
  );
}
