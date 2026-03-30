import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  CheckCircle,
  Home,
  Lightbulb,
  RotateCcw,
  Star,
  Trophy,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import type { GameState } from "../App";
import { useLeaderboard, useSubmitScore } from "../hooks/useQueries";

interface Props {
  gameState: GameState;
  onPlayAgain: () => void;
  onHome: () => void;
}

function getPerformanceMessage(pct: number): {
  label: string;
  emoji: string;
  color: string;
} {
  if (pct >= 80)
    return { label: "Excellent!", emoji: "🏆", color: "oklch(0.73 0.165 54)" };
  if (pct >= 60)
    return { label: "Good Job!", emoji: "⭐", color: "oklch(0.64 0.085 200)" };
  if (pct >= 40)
    return { label: "Not Bad!", emoji: "💪", color: "oklch(0.48 0.10 231)" };
  return {
    label: "Keep Practicing!",
    emoji: "📚",
    color: "oklch(0.52 0.010 264)",
  };
}

export default function ResultsScreen({
  gameState,
  onPlayAgain,
  onHome,
}: Props) {
  const { playerName, difficulty, score, correct, total } = gameState;
  const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
  const perf = getPerformanceMessage(pct);
  const { mutate: submitScore } = useSubmitScore();
  const { data: leaderboard } = useLeaderboard();

  // biome-ignore lint/correctness/useExhaustiveDependencies: submit once on mount
  useEffect(() => {
    submitScore({ player: playerName, score, difficulty });
  }, []);

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{ background: "oklch(0.955 0.012 241)" }}
    >
      {/* Geometric bg */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-20 -right-20 w-96 h-96 rounded-full opacity-15"
          style={{ background: "oklch(0.73 0.165 54)" }}
        />
        <div
          className="absolute bottom-0 -left-16 w-72 h-72 rounded-full opacity-10"
          style={{ background: "oklch(0.48 0.10 231)" }}
        />
      </div>

      {/* Navbar */}
      <header
        className="relative z-10 flex items-center justify-between px-8 py-4"
        style={{ background: "oklch(0.245 0.065 237)" }}
      >
        <div className="flex items-center gap-2">
          <Lightbulb
            className="w-6 h-6"
            style={{ color: "oklch(0.73 0.165 54)" }}
          />
          <span className="text-xl font-bold text-white font-display">
            QuizMaster
          </span>
        </div>
        <Badge className="bg-white/10 text-white border-white/20">
          {difficulty}
        </Badge>
      </header>

      <main className="relative z-10 max-w-4xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Results card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
            className="lg:col-span-3 bg-white rounded-2xl shadow-card-lg p-8"
          >
            {/* Performance badge */}
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">{perf.emoji}</div>
              <h1
                className="text-3xl font-display font-bold mb-1"
                style={{ color: perf.color }}
              >
                {perf.label}
              </h1>
              <p
                className="text-base"
                style={{ color: "oklch(0.52 0.010 264)" }}
              >
                {playerName}, here&apos;s how you did:
              </p>
            </div>

            {/* Score */}
            <div className="flex items-center justify-center mb-8">
              <div
                className="text-center px-10 py-6 rounded-2xl"
                style={{ background: "oklch(0.48 0.10 231 / 0.08)" }}
              >
                <p
                  className="text-xs font-semibold uppercase tracking-wider mb-1"
                  style={{ color: "oklch(0.52 0.010 264)" }}
                >
                  Final Score
                </p>
                <p
                  className="text-7xl font-display font-bold"
                  style={{ color: "oklch(0.48 0.10 231)" }}
                >
                  {score}
                </p>
                <p
                  className="text-sm mt-1"
                  style={{ color: "oklch(0.52 0.010 264)" }}
                >
                  {difficulty} · {pct}% accuracy
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div
                className="text-center p-4 rounded-xl"
                style={{ background: "oklch(0.955 0.012 241)" }}
              >
                <CheckCircle
                  className="w-6 h-6 mx-auto mb-1"
                  style={{ color: "oklch(0.65 0.18 145)" }}
                />
                <p
                  className="text-2xl font-bold"
                  style={{ color: "oklch(0.18 0.012 253)" }}
                >
                  {correct}
                </p>
                <p
                  className="text-xs"
                  style={{ color: "oklch(0.52 0.010 264)" }}
                >
                  Correct
                </p>
              </div>
              <div
                className="text-center p-4 rounded-xl"
                style={{ background: "oklch(0.955 0.012 241)" }}
              >
                <XCircle
                  className="w-6 h-6 mx-auto mb-1"
                  style={{ color: "oklch(0.65 0.22 27)" }}
                />
                <p
                  className="text-2xl font-bold"
                  style={{ color: "oklch(0.18 0.012 253)" }}
                >
                  {total - correct}
                </p>
                <p
                  className="text-xs"
                  style={{ color: "oklch(0.52 0.010 264)" }}
                >
                  Wrong
                </p>
              </div>
              <div
                className="text-center p-4 rounded-xl"
                style={{ background: "oklch(0.955 0.012 241)" }}
              >
                <Star
                  className="w-6 h-6 mx-auto mb-1"
                  style={{ color: "oklch(0.73 0.165 54)" }}
                />
                <p
                  className="text-2xl font-bold"
                  style={{ color: "oklch(0.18 0.012 253)" }}
                >
                  {total}
                </p>
                <p
                  className="text-xs"
                  style={{ color: "oklch(0.52 0.010 264)" }}
                >
                  Total
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Button
                data-ocid="results.secondary_button"
                variant="outline"
                onClick={onHome}
                className="flex-1 h-11 rounded-xl"
              >
                <Home className="w-4 h-4 mr-2" />
                Home
              </Button>
              <Button
                data-ocid="results.primary_button"
                onClick={onPlayAgain}
                className="flex-1 h-11 rounded-xl text-white font-semibold"
                style={{ background: "oklch(0.245 0.065 237)" }}
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Play Again
              </Button>
            </div>
          </motion.div>

          {/* Leaderboard panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2 bg-white rounded-2xl shadow-card p-6"
          >
            <div className="flex items-center gap-2 mb-5">
              <Trophy
                className="w-5 h-5"
                style={{ color: "oklch(0.73 0.165 54)" }}
              />
              <h3
                className="font-bold"
                style={{ color: "oklch(0.245 0.065 237)" }}
              >
                Top Scores
              </h3>
            </div>

            {!leaderboard || leaderboard.length === 0 ? (
              <div
                data-ocid="results.leaderboard.empty_state"
                className="text-center py-8"
              >
                <Trophy
                  className="w-10 h-10 mx-auto mb-2"
                  style={{ color: "oklch(0.90 0.015 241)" }}
                />
                <p
                  className="text-sm"
                  style={{ color: "oklch(0.52 0.010 264)" }}
                >
                  Your score is being submitted…
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {leaderboard.map((entry, i) => (
                  <div
                    key={`${entry.player}-${entry.score}-${i}`}
                    data-ocid={`results.leaderboard.item.${i + 1}`}
                    className={`flex items-center gap-3 p-3 rounded-xl ${
                      entry.player === playerName ? "ring-2" : ""
                    }`}
                    style={{
                      background:
                        entry.player === playerName
                          ? "oklch(0.48 0.10 231 / 0.08)"
                          : "oklch(0.955 0.012 241)",
                    }}
                  >
                    <span
                      className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                      style={{
                        background:
                          i === 0
                            ? "oklch(0.73 0.165 54)"
                            : i === 1
                              ? "oklch(0.64 0.085 200)"
                              : "oklch(0.52 0.010 264)",
                      }}
                    >
                      {i + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p
                        className="text-sm font-semibold truncate"
                        style={{ color: "oklch(0.18 0.012 253)" }}
                      >
                        {entry.player}
                        {entry.player === playerName && (
                          <span className="ml-1 text-xs">← you</span>
                        )}
                      </p>
                      <p
                        className="text-xs"
                        style={{ color: "oklch(0.52 0.010 264)" }}
                      >
                        {entry.difficulty}
                      </p>
                    </div>
                    <span
                      className="font-bold text-sm"
                      style={{ color: "oklch(0.48 0.10 231)" }}
                    >
                      {entry.score.toString()}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </main>

      <footer
        className="relative z-10 text-center py-6 text-sm"
        style={{ color: "oklch(0.52 0.010 264)" }}
      >
        © {new Date().getFullYear()} Built with love using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          className="underline hover:opacity-80"
          target="_blank"
          rel="noopener noreferrer"
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}
