import { useMutation, useQuery } from "@tanstack/react-query";
import type { LeaderboardEntry } from "../backend.d.ts";
import { useActor } from "./useActor";

export function useLeaderboard(refetchInterval?: number) {
  const { actor, isFetching } = useActor();
  return useQuery<LeaderboardEntry[]>({
    queryKey: ["leaderboard"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTop10Leaderboard();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: refetchInterval ?? false,
  });
}

export function useSubmitScore() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async ({
      player,
      score,
      difficulty,
    }: { player: string; score: number; difficulty: string }) => {
      if (!actor) throw new Error("No actor");
      await actor.submitScore(player, BigInt(score), difficulty);
    },
  });
}
