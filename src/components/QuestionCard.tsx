import type {Question} from "../models/Question.ts";
import type {Answer} from "../models/Answer.ts";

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
        <div className="card m-3">
            <div className="card-body">
                <div className="container">
                    <div className="row">
                        <h5 className="card-title">{question.question}</h5>
                    </div>
                    <div className="row">
                        <div className="d-flex justify-content-center">
                            <div className="list-group list-group-horizontal">
                                {question.answer.map(a => (
                                    <button
                                        key={a.id}
                                        className={a.id === selectedAnswer?.id ? "list-group-item list-group-item-action active" : "list-group-item list-group-item-action"}
                                        onClick={() => handleAnswerClick(a)}>{a.title}</button>))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}