import type {Question} from "../models/Question.ts";
import {useState} from "react";
import {QuestionCard} from "./QuestionCard.tsx";
import type {Answer} from "../models/Answer.ts";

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
        <div className="container">
            <div className="row">
                <QuestionCard question={currentQuestion} onSelectAnswer={onSelectAnswer}
                              selectedAnswer={selectedAnswers.get(currentQuestion.id)}/>
            </div>

            <div className="row">
                <div className="col">
                    <button className="btn btn-secondary" onClick={() => previousQuestion()}>Back</button>
                </div>

                <div className="col d-flex justify-content-end">
                    <button
                        className={selectedAnswers.get(currentQuestion.id) === undefined ? "btn btn-primary disabled" : "btn btn-primary"}
                        onClick={() => nextQuestion()}>{isLastQuestion ? "Submit" : "Next"}
                    </button>
                </div>
            </div>

        </div>
    )
}