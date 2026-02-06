import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface PublicQuestion {
    id: bigint;
    text: string;
    options: Array<string>;
}
export interface QuizResult {
    correct: boolean;
    score: bigint;
    totalQuestions: bigint;
    correctAnswers: bigint;
    answerTime: Time;
}
export type Time = bigint;
export interface backendInterface {
    getLeaderboard(): Promise<Array<[string, bigint]>>;
    getPublicQuestionBank(): Promise<Array<PublicQuestion>>;
    saveScore(username: string, score: bigint): Promise<void>;
    startQuiz(): Promise<bigint>;
    submitAnswer(sessionId: bigint, questionId: bigint, selectedIndex: bigint): Promise<QuizResult>;
}
