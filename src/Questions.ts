import type { Question } from "./models/Question.ts";

export function getQuestions(): Question[] {
    return [
        {
            id: 0,
            question: "In a UK general election, what does each voter usually vote for?",
            answer: [
                { id: 0, title: "A Prime Minister directly", isCorrect: false },
                { id: 1, title: "A Member of Parliament for their constituency", isCorrect: true },
                { id: 2, title: "Members of the House of Lords", isCorrect: false },
                { id: 3, title: "The Chancellor of the Exchequer", isCorrect: false }
            ]
        },
        {
            id: 1,
            question: "What is the name of the voting system used for UK general elections?",
            answer: [
                { id: 0, title: "Proportional representation", isCorrect: false },
                { id: 1, title: "Single transferable vote", isCorrect: false },
                { id: 2, title: "First past the post", isCorrect: true },
                { id: 3, title: "Alternative vote", isCorrect: false }
            ]
        },
        {
            id: 2,
            question: "What is a constituency in UK politics?",
            answer: [
                { id: 0, title: "A political party's headquarters", isCorrect: false },
                { id: 1, title: "An area represented by one MP in the House of Commons", isCorrect: true },
                { id: 2, title: "A committee in the House of Lords", isCorrect: false },
                { id: 3, title: "A government department", isCorrect: false }
            ]
        },
        {
            id: 3,
            question: "Which chamber of Parliament is made up of elected MPs?",
            answer: [
                { id: 0, title: "The House of Commons", isCorrect: true },
                { id: 1, title: "The House of Lords", isCorrect: false },
                { id: 2, title: "The Supreme Court", isCorrect: false },
                { id: 3, title: "The Privy Council", isCorrect: false }
            ]
        },
        {
            id: 4,
            question: "What normally happens if a party wins a majority of seats in the House of Commons?",
            answer: [
                { id: 0, title: "It forms the government", isCorrect: true },
                { id: 1, title: "It automatically controls the courts", isCorrect: false },
                { id: 2, title: "It appoints all MPs", isCorrect: false },
                { id: 3, title: "It abolishes opposition parties", isCorrect: false }
            ]
        },
        {
            id: 5,
            question: "What is a manifesto in a UK election?",
            answer: [
                { id: 0, title: "A legal contract with voters", isCorrect: false },
                { id: 1, title: "A party's published policy programme", isCorrect: true },
                { id: 2, title: "A list of polling stations", isCorrect: false },
                { id: 3, title: "The final election result", isCorrect: false }
            ]
        },
        {
            id: 6,
            question: "Which institution is responsible for setting UK interest rates?",
            answer: [
                { id: 0, title: "HM Treasury", isCorrect: false },
                { id: 1, title: "The Bank of England", isCorrect: true },
                { id: 2, title: "The House of Commons", isCorrect: false },
                { id: 3, title: "The Electoral Commission", isCorrect: false }
            ]
        },
        {
            id: 7,
            question: "What is the main purpose of taxation?",
            answer: [
                { id: 0, title: "To raise revenue for public spending", isCorrect: true },
                { id: 1, title: "To decide who can vote", isCorrect: false },
                { id: 2, title: "To appoint MPs", isCorrect: false },
                { id: 3, title: "To set the Bank of England base rate", isCorrect: false }
            ]
        },
        {
            id: 8,
            question: "What does devolution mean in the UK?",
            answer: [
                { id: 0, title: "The UK leaving an international organisation", isCorrect: false },
                { id: 1, title: "Power being transferred from Westminster to governments or assemblies in parts of the UK", isCorrect: true },
                { id: 2, title: "The monarchy choosing MPs", isCorrect: false },
                { id: 3, title: "The abolition of local councils", isCorrect: false }
            ]
        },
        {
            id: 9,
            question: "What is a by-election?",
            answer: [
                { id: 0, title: "A national election held every year", isCorrect: false },
                { id: 1, title: "An election held to fill a vacant parliamentary seat", isCorrect: true },
                { id: 2, title: "A vote held only in the House of Lords", isCorrect: false },
                { id: 3, title: "A referendum on a single issue", isCorrect: false }
            ]
        }
    ];
}