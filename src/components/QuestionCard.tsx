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
                            styles={{
                                root: {
                                    minHeight: "70px",
                                    height: "auto",
                                    padding: "8px",
                                },
                                label: {
                                    whiteSpace: "normal",
                                    textAlign: "center",
                                },
                            }}
                        >
                            {a.title}
                        </Button>
                    ))}
                </Stack>
            </Stack>
        </Card>
    )
}