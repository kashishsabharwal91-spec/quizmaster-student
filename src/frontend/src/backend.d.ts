import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface LeaderboardEntry {
    player: string;
    difficulty: string;
    score: bigint;
    timestamp: Time;
}
export type Time = bigint;
export interface backendInterface {
    clearLeaderboard(): Promise<void>;
    getTop10Leaderboard(): Promise<Array<LeaderboardEntry>>;
    submitScore(player: string, score: bigint, difficulty: string): Promise<void>;
}
