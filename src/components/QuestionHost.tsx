import type {Question} from "../models/Question.ts";
import {useState} from "react";
import {QuestionCard} from "./QuestionCard.tsx";
import type {Answer} from "../models/Answer.ts";
import {Button, Container, Group, Stack, Text} from "@mantine/core";

type QuestionHostProps = {
    questions: Question[],
    onSelectAnswer: (
        questionId: number,
        answer: Answer
    ) => void;
    selectedAnswers: Map<number, Answer>;
    endQuiz: () => void;
};

export function QuestionHost({questions, onSelectAnswer, selectedAnswers, endQuiz}: QuestionHostProps) {
    const [currentIndex, setCurrentIndex] = useState<number>(0);

    const currentQuestion = questions[currentIndex];

    const isLastQuestion = currentIndex === questions.length - 1;

    function nextQuestion() {

        if (currentIndex < questions.length - 1) {
            setCurrentIndex(currentIndex + 1);
        }
        else
        {
            endQuiz();
        }
    }

    function previousQuestion() {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
        }
    }

    return (
        <Container>
            <Stack>
                <QuestionCard
                    question={currentQuestion}
                    onSelectAnswer={onSelectAnswer}
                    selectedAnswer={selectedAnswers.get(currentQuestion.id)}
                />

                <Group justify="space-between">
                    <Button
                        variant="default"
                        onClick={previousQuestion}
                        disabled={currentIndex === 0}
                    >
                        Back
                    </Button>

                    <Text>{currentIndex + 1}/{questions.length}</Text>

                    <Button
                        disabled={selectedAnswers.get(currentQuestion.id) === undefined}
                        onClick={nextQuestion}
                    >
                        {isLastQuestion ? "Submit" : "Next"}
                    </Button>
                </Group>
            </Stack>
        </Container>
    )
}