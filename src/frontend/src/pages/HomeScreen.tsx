import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Lightbulb, Star, Target, Trophy, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import type { Difficulty } from "../data/questions";
import { useLeaderboard } from "../hooks/useQueries";

interface Props {
  onStart: (playerName: string, difficulty: Difficulty) => void;
}

const DIFFICULTIES: {
  key: Difficulty;
  icon: React.ReactNode;
  desc: string;
  time: string;
  points: string;
}[] = [
  {
    key: "Easy",
    icon: <Star className="w-4 h-4" />,
    desc: "Great for beginners",
    time: "30s / question",
    points: "10 pts base",
  },
  {
    key: "Medium",
    icon: <Zap className="w-4 h-4" />,
    desc: "A balanced challenge",
    time: "20s / question",
    points: "20 pts base",
  },
  {
    key: "Hard",
    icon: <Target className="w-4 h-4" />,
    desc: "Expert level",
    time: "15s / question",
    points: "30 pts base",
  },
];

const DIFF_COLORS: Record<Difficulty, string> = {
  Easy: "bg-emerald-100 border-emerald-300 text-emerald-800",
  Medium: "bg-orange-100 border-orange-300 text-orange-800",
  Hard: "bg-red-100 border-red-300 text-red-800",
};

const DIFF_SELECTED: Record<Difficulty, string> = {
  Easy: "bg-emerald-500 border-emerald-600 text-white shadow-lg",
  Medium: "bg-quiz-orange border-orange-500 text-white shadow-lg",
  Hard: "bg-red-500 border-red-600 text-white shadow-lg",
};

export default function HomeScreen({ onStart }: Props) {
  const [name, setName] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty>("Medium");
  const { data: leaderboard } = useLeaderboard();

  const handleStart = () => {
    if (!name.trim()) return;
    onStart(name.trim(), difficulty);
  };

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{ background: "oklch(0.955 0.012 241)" }}
    >
      {/* Geometric background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-20"
          style={{ background: "oklch(0.64 0.085 200)" }}
        />
        <div
          className="absolute top-1/3 -left-16 w-72 h-72 rounded-full opacity-15"
          style={{ background: "oklch(0.48 0.10 231)" }}
        />
        <div
          className="absolute -bottom-16 right-1/4 w-64 h-64 opacity-10"
          style={{
            background: "oklch(0.245 0.065 237)",
            clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
          }}
        />
        <div
          className="absolute top-1/4 right-1/3 w-32 h-32 rotate-45 opacity-10"
          style={{ background: "oklch(0.73 0.165 54)" }}
        />
      </div>

      {/* Navbar */}
      <header
        className="relative z-10 flex items-center justify-between px-8 py-4"
        style={{ background: "oklch(0.245 0.065 237)" }}
      >
        <div className="flex items-center gap-2">
          <Lightbulb
            className="w-7 h-7"
            style={{ color: "oklch(0.73 0.165 54)" }}
          />
          <span className="text-2xl font-bold text-white font-display tracking-tight">
            QuizMaster
          </span>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          <span className="text-sm text-white/70">Home</span>
          <span className="text-sm text-white/70">Leaderboard</span>
          <span className="text-sm text-white/70">About</span>
        </nav>
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-navy"
          style={{ background: "oklch(0.73 0.165 54)" }}
        >
          {name ? name[0].toUpperCase() : "?"}
        </div>
      </header>

      <main className="relative z-10 max-w-5xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Hero */}
          <div className="text-center mb-12">
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4"
              style={{
                background: "oklch(0.64 0.085 200 / 0.15)",
                color: "oklch(0.48 0.10 231)",
              }}
            >
              <Trophy className="w-3.5 h-3.5" />
              Test Your Knowledge
            </div>
            <h1
              className="text-5xl font-display font-bold mb-3"
              style={{ color: "oklch(0.245 0.065 237)" }}
            >
              Ready to Quiz?
            </h1>
            <p className="text-lg" style={{ color: "oklch(0.52 0.010 264)" }}>
              Challenge yourself with GK &amp; Science questions. Earn points.
              Climb the leaderboard.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Setup Card */}
            <div className="lg:col-span-2 bg-white rounded-2xl shadow-card p-8">
              <h2
                className="text-xl font-bold mb-6"
                style={{ color: "oklch(0.245 0.065 237)" }}
              >
                Start a New Game
              </h2>

              {/* Name input */}
              <div className="mb-6">
                <label
                  htmlFor="player-name"
                  className="block text-sm font-semibold mb-2 uppercase tracking-wide"
                  style={{ color: "oklch(0.52 0.010 264)" }}
                >
                  Your Name
                </label>
                <Input
                  id="player-name"
                  data-ocid="home.input"
                  placeholder="Enter your player name..."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleStart()}
                  className="h-12 text-base rounded-xl border-2 focus:border-quiz-blue"
                />
              </div>

              {/* Difficulty selection */}
              <div className="mb-8">
                <p
                  className="block text-sm font-semibold mb-3 uppercase tracking-wide"
                  style={{ color: "oklch(0.52 0.010 264)" }}
                >
                  Select Difficulty
                </p>
                <div className="grid grid-cols-3 gap-3">
                  {DIFFICULTIES.map((d) => (
                    <button
                      type="button"
                      key={d.key}
                      data-ocid={`home.${d.key.toLowerCase()}.toggle`}
                      onClick={() => setDifficulty(d.key)}
                      className={`p-4 rounded-xl border-2 text-left transition-all duration-200 cursor-pointer ${
                        difficulty === d.key
                          ? DIFF_SELECTED[d.key]
                          : DIFF_COLORS[d.key]
                      }`}
                    >
                      <div className="flex items-center gap-1.5 mb-1 font-bold text-sm">
                        {d.icon}
                        {d.key}
                      </div>
                      <div className="text-xs opacity-80">{d.desc}</div>
                      <div className="text-xs mt-2 opacity-70 font-mono">
                        {d.time}
                      </div>
                      <div className="text-xs opacity-70 font-mono">
                        {d.points}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <Button
                data-ocid="home.primary_button"
                onClick={handleStart}
                disabled={!name.trim()}
                className="w-full h-12 text-base font-bold rounded-xl text-white"
                style={{ background: "oklch(0.245 0.065 237)" }}
              >
                <Lightbulb className="w-5 h-5 mr-2" />
                Start Quiz
              </Button>
            </div>

            {/* Leaderboard Preview */}
            <div className="bg-white rounded-2xl shadow-card p-6">
              <div className="flex items-center gap-2 mb-5">
                <Trophy
                  className="w-5 h-5"
                  style={{ color: "oklch(0.73 0.165 54)" }}
                />
                <h2
                  className="font-bold text-base"
                  style={{ color: "oklch(0.245 0.065 237)" }}
                >
                  Top Players
                </h2>
              </div>
              {!leaderboard || leaderboard.length === 0 ? (
                <div
                  data-ocid="leaderboard.empty_state"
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
                    No scores yet. Be the first!
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {leaderboard.slice(0, 5).map((entry, i) => (
                    <div
                      key={`${entry.player}-${entry.score}-${i}`}
                      data-ocid={`leaderboard.item.${i + 1}`}
                      className="flex items-center gap-3 p-2.5 rounded-xl"
                      style={{
                        background:
                          i === 0
                            ? "oklch(0.73 0.165 54 / 0.1)"
                            : "oklch(0.955 0.012 241)",
                      }}
                    >
                      <span
                        className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white"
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
                        </p>
                        <Badge variant="outline" className="text-xs mt-0.5">
                          {entry.difficulty}
                        </Badge>
                      </div>
                      <span
                        className="text-sm font-bold"
                        style={{ color: "oklch(0.48 0.10 231)" }}
                      >
                        {entry.score.toString()}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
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
