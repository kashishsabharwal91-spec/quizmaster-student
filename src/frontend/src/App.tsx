import { Toaster } from "@/components/ui/sonner";
import { useState } from "react";
import type { Difficulty } from "./data/questions";
import HomeScreen from "./pages/HomeScreen";
import QuizScreen from "./pages/QuizScreen";
import ResultsScreen from "./pages/ResultsScreen";

export type Screen = "home" | "quiz" | "results";

export interface GameState {
  playerName: string;
  difficulty: Difficulty;
  score: number;
  correct: number;
  total: number;
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [gameState, setGameState] = useState<GameState>({
    playerName: "",
    difficulty: "Easy",
    score: 0,
    correct: 0,
    total: 0,
  });

  const startQuiz = (playerName: string, difficulty: Difficulty) => {
    setGameState({ playerName, difficulty, score: 0, correct: 0, total: 0 });
    setScreen("quiz");
  };

  const finishQuiz = (score: number, correct: number, total: number) => {
    setGameState((prev) => ({ ...prev, score, correct, total }));
    setScreen("results");
  };

  const goHome = () => setScreen("home");

  return (
    <div className="min-h-screen bg-background">
      <Toaster />
      {screen === "home" && <HomeScreen onStart={startQuiz} />}
      {screen === "quiz" && (
        <QuizScreen
          playerName={gameState.playerName}
          difficulty={gameState.difficulty}
          onFinish={finishQuiz}
        />
      )}
      {screen === "results" && (
        <ResultsScreen
          gameState={gameState}
          onPlayAgain={() =>
            startQuiz(gameState.playerName, gameState.difficulty)
          }
          onHome={goHome}
        />
      )}
    </div>
  );
}
