
import type {Answer} from "../models/Answer.ts";
import {Button, Card, Center, Stack, Title, Text, Space, SimpleGrid} from "@mantine/core";
import type {Question} from "../models/Question.ts";

type ResultsPageProps = {
    selectedAnswers: Map<number, Answer>;
    onRetry: () => void;
    questions: Question[];
};

export function ResultsPage({selectedAnswers, onRetry, questions} : ResultsPageProps)
{
    const answers = Array.from(selectedAnswers.values());

    const correctAnswers = answers.filter(a => a.isCorrect).length;

    const numOfQuestions = answers.length;

    const passMark = Math.floor(numOfQuestions * 0.8);

    return (
        <Center>
            <Card shadow="sm" padding="xl" radius="md" maw={1000}
                  w="100%">
                <Stack align="center" >
                    <Title order={1}>
                        Results
                    </Title>

                    <Title order={2}>
                        {correctAnswers >= passMark ? "You've passed!" : "You have failed."}
                    </Title>

                    <Text size="lg">
                        You had {correctAnswers}/{numOfQuestions}
                    </Text>
                </Stack>

                <Space h="lg"/>

                <SimpleGrid cols={{ base: 1}}>
                    {questions.map(q =>
                        <Card bg="dark.5" padding="lg">
                            <Text>
                                {q.question} {selectedAnswers.get(q.id)?.isCorrect ? "✅" : "❌"}
                            </Text>

                            <Space h="lg"/>

                            <Stack ml="md">
                                {q.answer.map(a => <Text c={a.isCorrect ? "green" : "red"}>{a.title}</Text>)}
                            </Stack>
                        </Card>
                    )}
                </SimpleGrid>

                <Space h="lg"/>

                <Button onClick={onRetry}>
                    Retry
                </Button>
            </Card>
        </Center>
    )
}