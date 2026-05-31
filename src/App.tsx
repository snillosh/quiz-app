import './App.css'
import {useState} from "react";
import type {Question} from "./models/Question.ts";
import {QuestionHost} from "./components/QuestionHost.tsx";
import type {Answer} from "./models/Answer.ts";

function App() {
    const [questions] = useState<Question[]>([{
        id: 0,
        question: "First Question",
        answer: [{id: 0, title: "This answer is quite long", isCorrect: true}, {
            id: 1,
            title: "This one is long too",
            isCorrect: false
        }, {
            id: 2,
            title: "Answer 3",
            isCorrect: false
        }, {id: 3, title: "Answer 4", isCorrect: false}]
    },
        {
            id: 1,
            question: "Second Question",
            answer: [{id: 0, title: "This answer is quite long 2", isCorrect: true}, {
                id: 1,
                title: "This one is long too 2",
                isCorrect: false
            }, {
                id: 2,
                title: "Answer 3 2",
                isCorrect: false
            }, {id: 3, title: "Answer 4 2", isCorrect: false}]
        }]);

    const [selectedAnswers, setSelectedAnswers] = useState(new Map<number, Answer>());

    function OnSelectAnswer(questionId: number, answer: Answer): void {

        const updatedMap = new Map(selectedAnswers);

        updatedMap.set(questionId, answer);

        setSelectedAnswers(updatedMap);
    }

    return <div className="container mt-4">
        <QuestionHost questions={questions} onSelectAnswer={OnSelectAnswer} selectedAnswers={selectedAnswers}/>
    </div>
}

export default App
