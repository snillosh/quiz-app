import './App.css'
import {useState} from "react";
import type {Question} from "./models/Question.ts";
import {QuestionHost} from "./components/QuestionHost.tsx";
import type {Answer} from "./models/Answer.ts";
import {WelcomePage} from "./components/WelcomePage.tsx";
import {ResultsPage} from "./components/ResultsPage.tsx";
import {getQuestions} from "./Questions.ts";

function App() {
    const [questions] = useState<Question[]>(getQuestions());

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
    }

    if (appIndex === 0)
    {
        return <WelcomePage onStart={OnQuizStart}/>
    }
    else if (appIndex === 1)
    {
        return (<div className="container mt-4">
            <QuestionHost questions={questions} onSelectAnswer={OnSelectAnswer} selectedAnswers={selectedAnswers} endQuiz={OnQuizEnd}/>
        </div>)
    }
    else
    {
        return <ResultsPage selectedAnswers={selectedAnswers} onRetry={restartQuiz}/>
    }
}

export default App
