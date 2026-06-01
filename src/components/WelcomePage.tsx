import {Button, Card, Center, Stack, Title, Text} from "@mantine/core";

type WelcomePageProps = {
    onStart: () => void;
};

export function WelcomePage({onStart} : WelcomePageProps)
{
    return (
        <Center>
            <Card shadow="sm" padding="xl" radius="md" maw={700}>
                <Stack gap="lg">
                    <div>
                        <Title order={1}>
                            Welcome
                        </Title>

                        <Text c="dimmed">
                            Test your knowledge of politics!
                        </Text>
                    </div>

                    <div>
                        <Title order={3}>
                            How it works
                        </Title>

                        <Text>
                            This quiz contains a series of questions with
                            multiple choices. The questions are all designed
                            to test your knowledge of politics, economics,
                            and philosophy. Just click Start when you are
                            ready to begin.
                        </Text>
                    </div>

                    <Button onClick={onStart}>
                        Start
                    </Button>
                </Stack>
            </Card>
        </Center>
    )
}