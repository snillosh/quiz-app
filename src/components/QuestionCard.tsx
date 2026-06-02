import type {Question} from "../models/Question.ts";
import type {Answer} from "../models/Answer.ts";
import {Button, Card, Space, Stack, Title} from "@mantine/core";

type QuestionCardProps = {
    question: Question;
    onSelectAnswer: (
        questionId: number,
        answer: Answer
    ) => void;
    selectedAnswer: Answer | undefined;
}

export function QuestionCard({question, onSelectAnswer, selectedAnswer}: QuestionCardProps) {
    function handleAnswerClick(answer: Answer): void {
        onSelectAnswer(question.id, answer);
    }

    return (
        <Card shadow="sm" padding="lg" radius="md">
            <Stack gap="md">
                <Title order={5}>
                    {question.question}
                </Title>

                <Space h="md"/>

                <Stack justify="center">
                    {question.answer.map(a => (
                        <Button
                            key={a.id}
                            variant={a.id === selectedAnswer?.id ? "filled" : "outline"}
                            onClick={() => handleAnswerClick(a)}
                        >
                            {a.title}
                        </Button>
                    ))}
                </Stack>
            </Stack>
        </Card>
    )
}