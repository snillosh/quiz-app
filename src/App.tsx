import './App.css'
import {useState} from "react";
import type {Question} from "./models/Question.ts";
import {QuestionHost} from "./components/QuestionHost.tsx";
import type {Answer} from "./models/Answer.ts";
import {WelcomePage} from "./components/WelcomePage.tsx";
import {ResultsPage} from "./components/ResultsPage.tsx";
import {selectedRandomQuestions} from "./Questions.ts";
import { Container } from "@mantine/core";

function App() {
    const [questions, setQuestions] = useState<Question[]>(selectedRandomQuestions(10));

    const [selectedAnswers, setSelectedAnswers] = useState(new Map<number, Answer>());

    const [appIndex, setAppIndex] = useState(0);

    function OnSelectAnswer(questionId: number, answer: Answer): void {

        const updatedMap = new Map(selectedAnswers);

        updatedMap.set(questionId, answer);

        setSelectedAnswers(updatedMap);
    }

    function OnQuizStart()
    {
        setAppIndex(1);
    }

    function OnQuizEnd()
    {
        setAppIndex(2);
    }

    function restartQuiz()
    {
        setAppIndex(0);
        setSelectedAnswers(new Map<number, Answer>());
        setQuestions(selectedRandomQuestions(10));
    }

    if (appIndex === 0) {
        return (
            <Container mt="lg">
                <WelcomePage onStart={OnQuizStart} />
            </Container>
        );
    }

    if (appIndex === 1) {
        return (
            <Container mt="lg">
                <QuestionHost
                    questions={questions}
                    onSelectAnswer={OnSelectAnswer}
                    selectedAnswers={selectedAnswers}
                    endQuiz={OnQuizEnd}
                />
            </Container>
        );
    }

    return (
        <Container mt="lg">
            <ResultsPage
                selectedAnswers={selectedAnswers}
                onRetry={restartQuiz}
                questions={questions}
            />
        </Container>
    );
}

export default App
