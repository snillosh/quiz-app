import type {Answer} from "./Answer.ts";

export type Question = {
    id: number,
    question: string,
    answer: Answer[],
}