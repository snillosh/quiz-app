type WelcomePageProps = {
    onStart: (
    ) => void;
};

export function WelcomePage({onStart} : WelcomePageProps)
{
    return (
        <div className="container">
            <h1 className="display-1">Welcome</h1>
            <small className="text-muted">Test your knowledge of politics!</small>


            <div className="container mt-4">
                <h2>How it works</h2>
                <p>This quiz contains a series of questions with multiple choices. The questions are all designed to test your knowledge on politics, economics and philosophy. Just click start when you are ready to start.</p>
            </div>

            <button className="btn btn-primary" onClick={() => onStart()}>Start</button>
        </div>
    )
}