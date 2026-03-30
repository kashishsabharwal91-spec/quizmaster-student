import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ChevronRight, Lightbulb, SkipForward, Trophy } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { DIFFICULTY_CONFIG, selectQuestions } from "../data/questions";
import type { Difficulty, Question } from "../data/questions";
import { useLeaderboard } from "../hooks/useQueries";

interface Props {
  playerName: string;
  difficulty: Difficulty;
  onFinish: (score: number, correct: number, total: number) => void;
}

const LETTERS = ["A", "B", "C", "D"] as const;

type AnswerState = "idle" | "correct" | "wrong";

const DIFF_BADGE: Record<Difficulty, string> = {
  Easy: "bg-emerald-100 text-emerald-700 border-emerald-200",
  Medium: "bg-orange-100 text-orange-700 border-orange-200",
  Hard: "bg-red-100 text-red-700 border-red-200",
};

export default function QuizScreen({
  playerName,
  difficulty,
  onFinish,
}: Props) {
  const config = DIFFICULTY_CONFIG[difficulty];
  const [questions] = useState<Question[]>(() => selectQuestions(difficulty));
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<"A" | "B" | "C" | "D" | null>(null);
  const [answerState, setAnswerState] = useState<AnswerState>("idle");
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [timeLeft, setTimeLeft] = useState(config.time);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const advancingRef = useRef(false);

  const { data: leaderboard } = useLeaderboard(10000);

  const currentQuestion = questions[currentIdx];
  const total = questions.length;

  const advance = useCallback(() => {
    if (advancingRef.current) return;
    advancingRef.current = true;
    if (timerRef.current) clearInterval(timerRef.current);

    setTimeout(
      () => {
        advancingRef.current = false;
        setSelected(null);
        setAnswerState("idle");
        if (currentIdx + 1 >= total) {
          onFinish(score, correct, total);
        } else {
          setCurrentIdx((prev) => prev + 1);
          setTimeLeft(config.time);
        }
      },
      answerState === "idle" ? 0 : 1500,
    );
  }, [currentIdx, total, score, correct, config.time, answerState, onFinish]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: advance recreates but is stable for timer
  useEffect(() => {
    if (answerState !== "idle") return;
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          advance();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentIdx, answerState]);

  const handleSelect = (letter: "A" | "B" | "C" | "D") => {
    if (answerState !== "idle") return;
    setSelected(letter);
  };

  const handleSubmit = () => {
    if (!selected || answerState !== "idle") return;
    if (timerRef.current) clearInterval(timerRef.current);

    const isCorrect = selected === currentQuestion.answer;
    setAnswerState(isCorrect ? "correct" : "wrong");

    if (isCorrect) {
      const timeBonus = timeLeft;
      const gained = config.basePoints + timeBonus;
      setScore((prev) => prev + gained);
      setCorrect((prev) => prev + 1);
    }

    setTimeout(() => {
      advancingRef.current = false;
      setSelected(null);
      setAnswerState("idle");
      if (currentIdx + 1 >= total) {
        onFinish(
          isCorrect ? score + config.basePoints + timeLeft : score,
          isCorrect ? correct + 1 : correct,
          total,
        );
      } else {
        setCurrentIdx((prev) => prev + 1);
        setTimeLeft(config.time);
      }
    }, 1500);
  };

  const handleSkip = () => {
    if (answerState !== "idle") return;
    if (timerRef.current) clearInterval(timerRef.current);
    if (currentIdx + 1 >= total) {
      onFinish(score, correct, total);
    } else {
      setCurrentIdx((prev) => prev + 1);
      setTimeLeft(config.time);
    }
  };

  const timerPercent = (timeLeft / config.time) * 100;
  const timerColor =
    timerPercent > 50
      ? "oklch(0.75 0.18 145)"
      : timerPercent > 25
        ? "oklch(0.73 0.165 54)"
        : "oklch(0.65 0.22 27)";
  const isLowTime = timeLeft <= 5;

  const getOptionStyle = (letter: "A" | "B" | "C" | "D") => {
    if (answerState !== "idle") {
      if (letter === currentQuestion.answer)
        return "border-2 border-emerald-400 bg-emerald-50 text-emerald-800";
      if (letter === selected && answerState === "wrong")
        return "border-2 border-red-400 bg-red-50 text-red-800";
      return "border-2 border-gray-200 bg-gray-50 text-gray-400 opacity-60";
    }
    if (selected === letter)
      return "border-2 bg-quiz-blue text-white shadow-md";
    return "border-2 border-gray-200 bg-white text-foreground hover:border-quiz-blue hover:bg-blue-50 cursor-pointer";
  };

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{ background: "oklch(0.955 0.012 241)" }}
    >
      {/* Background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-20 -right-20 w-80 h-80 rounded-full opacity-10"
          style={{ background: "oklch(0.64 0.085 200)" }}
        />
        <div
          className="absolute bottom-0 -left-10 w-60 h-60 rounded-full opacity-10"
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
        <div className="flex items-center gap-3">
          <Badge className={`${DIFF_BADGE[difficulty]} border`}>
            {difficulty}
          </Badge>
          <span className="text-sm text-white/70">{playerName}</span>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr_260px] gap-5">
          {/* LEFT PANEL */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white rounded-2xl shadow-card p-6 flex flex-col gap-5 h-fit"
          >
            <div>
              <p
                className="text-xs font-semibold uppercase tracking-wider mb-1"
                style={{ color: "oklch(0.52 0.010 264)" }}
              >
                Player
              </p>
              <p
                className="text-lg font-bold"
                style={{ color: "oklch(0.245 0.065 237)" }}
              >
                {playerName}
              </p>
            </div>

            <div>
              <p
                className="text-xs font-semibold uppercase tracking-wider mb-1"
                style={{ color: "oklch(0.52 0.010 264)" }}
              >
                Score
              </p>
              <p
                className="text-3xl font-bold font-display"
                style={{ color: "oklch(0.48 0.10 231)" }}
              >
                {score}
              </p>
            </div>

            <div>
              <p
                className="text-xs font-semibold uppercase tracking-wider mb-2"
                style={{ color: "oklch(0.52 0.010 264)" }}
              >
                Time Left
              </p>
              <div
                data-ocid="quiz.timer.panel"
                className={`text-6xl font-bold font-display text-center py-4 rounded-xl ${
                  isLowTime ? "animate-timer-pulse" : ""
                }`}
                style={{ color: timerColor, background: `${timerColor}15` }}
              >
                {timeLeft}
              </div>
              <Progress
                value={timerPercent}
                className="mt-2 h-2"
                style={
                  { "--progress-color": timerColor } as React.CSSProperties
                }
              />
            </div>

            <div>
              <p
                className="text-xs font-semibold uppercase tracking-wider mb-1"
                style={{ color: "oklch(0.52 0.010 264)" }}
              >
                Difficulty
              </p>
              <Badge className={`${DIFF_BADGE[difficulty]} border`}>
                {difficulty}
              </Badge>
            </div>

            <div>
              <p
                className="text-xs font-semibold uppercase tracking-wider mb-1"
                style={{ color: "oklch(0.52 0.010 264)" }}
              >
                Category
              </p>
              <Badge variant="outline" className="font-semibold">
                {currentQuestion?.category}
              </Badge>
            </div>

            <div className="pt-2 border-t">
              <p className="text-xs" style={{ color: "oklch(0.52 0.010 264)" }}>
                {correct} correct · {currentIdx - correct} wrong ·{" "}
                {total - currentIdx} remaining
              </p>
            </div>
          </motion.div>

          {/* CENTER PANEL */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="bg-white rounded-2xl shadow-card p-8"
          >
            {/* Progress */}
            <div className="flex items-center justify-between mb-4">
              <span
                className="text-xs font-bold uppercase tracking-widest"
                style={{ color: "oklch(0.52 0.010 264)" }}
              >
                Question {currentIdx + 1} of {total}
              </span>
              <Badge variant="outline" className="text-xs">
                {currentQuestion?.category}
              </Badge>
            </div>
            <Progress
              value={(currentIdx / total) * 100}
              className="h-1.5 mb-6"
            />

            {/* Question */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIdx}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
              >
                <h2
                  className="font-bold leading-snug mb-8"
                  style={{
                    color: "oklch(0.18 0.012 253)",
                    fontSize: "clamp(1.25rem,2vw,1.75rem)",
                  }}
                >
                  {currentQuestion?.question}
                </h2>

                {/* Answer options 2x2 grid */}
                <div className="grid grid-cols-2 gap-3 mb-8">
                  {LETTERS.map((letter, i) => (
                    <button
                      type="button"
                      key={letter}
                      data-ocid={`quiz.option.${i + 1}`}
                      onClick={() => handleSelect(letter)}
                      disabled={answerState !== "idle"}
                      className={`flex items-center gap-3 p-4 rounded-2xl transition-all duration-200 text-left ${getOptionStyle(
                        letter,
                      )}`}
                    >
                      <span
                        className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 text-white"
                        style={{
                          background:
                            selected === letter && answerState === "idle"
                              ? "oklch(1 0 0 / 0.25)"
                              : answerState !== "idle" &&
                                  letter === currentQuestion?.answer
                                ? "oklch(0.55 0.18 145)"
                                : answerState !== "idle" && letter === selected
                                  ? "oklch(0.55 0.22 27)"
                                  : "oklch(0.48 0.10 231)",
                        }}
                      >
                        {letter}
                      </span>
                      <span className="text-sm font-medium leading-snug">
                        {currentQuestion?.options[i]}
                      </span>
                    </button>
                  ))}
                </div>

                {/* Feedback banner */}
                <AnimatePresence>
                  {answerState !== "idle" && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className={`mb-4 p-3 rounded-xl text-center font-semibold text-sm ${
                        answerState === "correct"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-red-50 text-red-700 border border-red-200"
                      }`}
                    >
                      {answerState === "correct"
                        ? `✅ Correct! +${config.basePoints + timeLeft} points`
                        : `❌ Wrong! The answer was ${currentQuestion?.answer}: ${
                            currentQuestion?.options[
                              LETTERS.indexOf(currentQuestion.answer)
                            ]
                          }`}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Actions */}
                <div className="flex gap-3">
                  <Button
                    data-ocid="quiz.secondary_button"
                    variant="outline"
                    onClick={handleSkip}
                    disabled={answerState !== "idle"}
                    className="flex-1 h-11 rounded-xl"
                  >
                    <SkipForward className="w-4 h-4 mr-1.5" />
                    Skip
                  </Button>
                  <Button
                    data-ocid="quiz.submit_button"
                    onClick={handleSubmit}
                    disabled={!selected || answerState !== "idle"}
                    className="flex-2 flex-grow h-11 rounded-xl text-white font-semibold"
                    style={{
                      background: selected ? "oklch(0.48 0.10 231)" : undefined,
                    }}
                  >
                    Submit
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* RIGHT PANEL – Live Leaderboard */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="bg-white rounded-2xl shadow-card p-6 h-fit"
          >
            <div className="flex items-center gap-2 mb-5">
              <Trophy
                className="w-5 h-5"
                style={{ color: "oklch(0.73 0.165 54)" }}
              />
              <h3
                className="font-bold text-sm uppercase tracking-wider"
                style={{ color: "oklch(0.245 0.065 237)" }}
              >
                Live Leaderboard
              </h3>
            </div>

            {!leaderboard || leaderboard.length === 0 ? (
              <div
                data-ocid="quiz.leaderboard.empty_state"
                className="text-center py-6"
              >
                <Trophy
                  className="w-8 h-8 mx-auto mb-2"
                  style={{ color: "oklch(0.90 0.015 241)" }}
                />
                <p
                  className="text-xs"
                  style={{ color: "oklch(0.52 0.010 264)" }}
                >
                  No entries yet
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {leaderboard.map((entry, i) => (
                  <div
                    key={`${entry.player}-${entry.score}-${i}`}
                    data-ocid={`quiz.leaderboard.item.${i + 1}`}
                    className={`flex items-center gap-2.5 p-2.5 rounded-xl ${
                      entry.player === playerName
                        ? "ring-2 ring-quiz-blue/30"
                        : ""
                    }`}
                    style={{
                      background:
                        entry.player === playerName
                          ? "oklch(0.48 0.10 231 / 0.08)"
                          : "oklch(0.955 0.012 241)",
                    }}
                  >
                    <span
                      className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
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
                        className="text-xs font-semibold truncate"
                        style={{ color: "oklch(0.18 0.012 253)" }}
                      >
                        {entry.player}
                      </p>
                      <p
                        className="text-xs"
                        style={{ color: "oklch(0.52 0.010 264)" }}
                      >
                        {entry.difficulty}
                      </p>
                    </div>
                    <span
                      className="text-xs font-bold"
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
    </div>
  );
}
