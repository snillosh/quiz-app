
import type {Answer} from "../models/Answer.ts";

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
        <div className="container">
            <h1>Results</h1>

            <p>{`You had ${correctAnswers}/${numOfQuestions}`}</p>

            <button className="btn btn-primary" onClick={onRetry}>Retry</button>
        </div>
    )
}