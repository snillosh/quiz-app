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
                            Welcome to the UK politics quiz!
                        </Title>

                        <Text c="dimmed">
                            Test your knowledge of UK politics!
                        </Text>
                    </div>

                    <div>
                        <Title order={3}>
                            How it works
                        </Title>

                        <Text mb="md">
                            This quiz contains a range of multiple choice questions designed to assess your understanding of UK politics, economics, government, and public policy. Rather than testing obscure facts, the questions focus on the institutions, ideas, and issues that shape political life in the United Kingdom.
                        </Text>

                        <Text mb="md">
                            This quiz will challenge your knowledge and help identify areas where you may wish to learn more.
                        </Text>

                        <Text>
                            When you're ready, click start to begin.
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