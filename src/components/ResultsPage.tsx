
import type {Answer} from "../models/Answer.ts";
import {Button, Card, Center, Stack, Title, Text} from "@mantine/core";

type ResultsPageProps = {
    selectedAnswers: Map<number, Answer>;
    onRetry: () => void;
};

export function ResultsPage({selectedAnswers, onRetry} : ResultsPageProps)
{
    const answers = Array.from(selectedAnswers.values());

    const correctAnswers = answers.filter(a => a.isCorrect).length;

    const numOfQuestions = answers.length

    return (
        <Center>
            <Card shadow="sm" padding="xl" radius="md">
                <Stack align="center">
                    <Title order={1}>
                        Results
                    </Title>

                    <Text size="lg">
                        You had {correctAnswers}/{numOfQuestions}
                    </Text>

                    <Button onClick={onRetry}>
                        Retry
                    </Button>
                </Stack>
            </Card>
        </Center>
    )
}