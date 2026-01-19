"use client";

import { useState, useEffect, useCallback } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { Zap, Trophy, RotateCcw, ChevronRight } from "lucide-react";
import type { QuestionWithDetails } from "@/app/actions/questions";

type AnswerState = "idle" | "correct" | "wrong";

interface QuizRunnerProps {
  initialQuestions: QuestionWithDetails[];
}

export default function QuizRunner({ initialQuestions }: QuizRunnerProps) {
  const [questions, setQuestions] = useState<QuestionWithDetails[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [answerState, setAnswerState] = useState<AnswerState>("idle");
  const [selectedOptionId, setSelectedOptionId] = useState<number | null>(null);
  const [correctOptionId, setCorrectOptionId] = useState<number | null>(null);
  const [totalAnswered, setTotalAnswered] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);

  // Initialize and shuffle questions
  useEffect(() => {
    const shuffled = [...initialQuestions].sort(() => Math.random() - 0.5);
    // Also shuffle options for each question
    const withShuffledOptions = shuffled.map((q) => ({
      ...q,
      options: [...q.options].sort(() => Math.random() - 0.5),
    }));
    setQuestions(withShuffledOptions);
  }, [initialQuestions]);

  // Timer
  useEffect(() => {
    if (startTime && !isFinished) {
      const interval = setInterval(() => {
        setElapsedTime(Math.floor((Date.now() - startTime) / 1000));
      }, 100);
      return () => clearInterval(interval);
    }
  }, [startTime, isFinished]);

  const currentQuestion = questions[currentIndex];

  const handleOptionClick = useCallback(
    (optionId: number, isCorrect: boolean) => {
      if (answerState !== "idle") return;

      // Start timer on first answer
      if (!startTime) {
        setStartTime(Date.now());
      }

      setSelectedOptionId(optionId);
      setTotalAnswered((prev) => prev + 1);

      const correctOpt = currentQuestion?.options.find((o) => o.isCorrect);
      setCorrectOptionId(correctOpt?.id || null);

      if (isCorrect) {
        setAnswerState("correct");
        setStreak((prev) => {
          const newStreak = prev + 1;
          setBestStreak((best) => Math.max(best, newStreak));
          return newStreak;
        });
        setCorrectCount((prev) => prev + 1);

        // Auto-advance after 400ms
        setTimeout(() => {
          if (currentIndex < questions.length - 1) {
            setCurrentIndex((prev) => prev + 1);
            setAnswerState("idle");
            setSelectedOptionId(null);
            setCorrectOptionId(null);
          } else {
            setIsFinished(true);
          }
        }, 400);
      } else {
        setAnswerState("wrong");
        setStreak(0);
        // Wait for user to click Next
      }
    },
    [answerState, currentIndex, questions.length, currentQuestion, startTime]
  );

  const handleNext = useCallback(() => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setAnswerState("idle");
      setSelectedOptionId(null);
      setCorrectOptionId(null);
    } else {
      setIsFinished(true);
    }
  }, [currentIndex, questions.length]);

  const handleRestart = useCallback(() => {
    const shuffled = [...initialQuestions].sort(() => Math.random() - 0.5);
    const withShuffledOptions = shuffled.map((q) => ({
      ...q,
      options: [...q.options].sort(() => Math.random() - 0.5),
    }));
    setQuestions(withShuffledOptions);
    setCurrentIndex(0);
    setStreak(0);
    setAnswerState("idle");
    setSelectedOptionId(null);
    setCorrectOptionId(null);
    setTotalAnswered(0);
    setCorrectCount(0);
    setIsFinished(false);
    setStartTime(null);
    setElapsedTime(0);
  }, [initialQuestions]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  // Finished screen
  if (isFinished) {
    const accuracy = Math.round((correctCount / totalAnswered) * 100);
    return (
      <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full bg-zinc-900 rounded-2xl p-8 text-center border border-zinc-800">
          <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-white mb-2">Quiz Complete!</h2>
          <div className="grid grid-cols-2 gap-4 my-8">
            <div className="bg-zinc-800 rounded-xl p-4">
              <div className="text-3xl font-bold text-green-400">
                {correctCount}/{totalAnswered}
              </div>
              <div className="text-zinc-400 text-sm">Correct</div>
            </div>
            <div className="bg-zinc-800 rounded-xl p-4">
              <div className="text-3xl font-bold text-blue-400">{accuracy}%</div>
              <div className="text-zinc-400 text-sm">Accuracy</div>
            </div>
            <div className="bg-zinc-800 rounded-xl p-4">
              <div className="text-3xl font-bold text-orange-400">
                {bestStreak}
              </div>
              <div className="text-zinc-400 text-sm">Best Streak</div>
            </div>
            <div className="bg-zinc-800 rounded-xl p-4">
              <div className="text-3xl font-bold text-purple-400">
                {formatTime(elapsedTime)}
              </div>
              <div className="text-zinc-400 text-sm">Time</div>
            </div>
          </div>
          <button
            onClick={handleRestart}
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl hover:from-blue-500 hover:to-purple-500 transition-all flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Play Again
          </button>
        </div>
      </div>
    );
  }

  if (!currentQuestion) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="animate-pulse text-zinc-400">Loading questions...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col">
      {/* Header */}
      <header className="bg-zinc-900 border-b border-zinc-800 px-4 py-3">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <h1 className="text-xl font-bold text-white flex items-center gap-2">
              <Zap className="w-5 h-5 text-yellow-500" />
              JS Sprint
            </h1>
            <div className="text-zinc-400 text-sm">
              {currentIndex + 1} / {questions.length}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-zinc-400 text-sm font-mono">
              {formatTime(elapsedTime)}
            </div>
            <div
              className={`flex items-center gap-2 px-3 py-1 rounded-full font-bold ${
                streak > 0
                  ? "bg-orange-500/20 text-orange-400"
                  : "bg-zinc-800 text-zinc-500"
              }`}
            >
              <Zap className="w-4 h-4" />
              {streak}
            </div>
          </div>
        </div>
      </header>

      {/* Progress bar */}
      <div className="h-1 bg-zinc-800">
        <div
          className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300"
          style={{
            width: `${((currentIndex + 1) / questions.length) * 100}%`,
          }}
        />
      </div>

      {/* Main content */}
      <main className="flex-1 flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-2xl">
          {/* Category badge */}
          <div className="mb-4 flex items-center gap-2">
            <span className="px-3 py-1 bg-zinc-800 text-zinc-400 text-sm rounded-full">
              {currentQuestion.category}
            </span>
            <span className="text-zinc-600 text-sm">
              Difficulty:{" "}
              {"★".repeat(currentQuestion.difficulty) +
                "☆".repeat(3 - currentQuestion.difficulty)}
            </span>
          </div>

          {/* Question */}
          <h2 className="text-2xl font-semibold text-white mb-6">
            {currentQuestion.text}
          </h2>

          {/* Code block */}
          {currentQuestion.codeBlock && (
            <div className="mb-6 rounded-xl overflow-hidden border border-zinc-800">
              <SyntaxHighlighter
                language="javascript"
                style={oneDark}
                customStyle={{
                  margin: 0,
                  padding: "1.5rem",
                  fontSize: "0.95rem",
                  background: "#18181b",
                }}
              >
                {currentQuestion.codeBlock}
              </SyntaxHighlighter>
            </div>
          )}

          {/* Options */}
          <div className="grid gap-3">
            {currentQuestion.options.map((option, index) => {
              const isSelected = selectedOptionId === option.id;
              const isCorrect = correctOptionId === option.id;
              const showCorrect = answerState === "wrong" && isCorrect;
              const showWrong = answerState === "wrong" && isSelected;
              const showSuccess = answerState === "correct" && isSelected;

              let buttonClass =
                "w-full p-4 text-left rounded-xl font-medium transition-all duration-200 border-2 ";

              if (showSuccess) {
                buttonClass +=
                  "bg-green-500/20 border-green-500 text-green-400";
              } else if (showWrong) {
                buttonClass += "bg-red-500/20 border-red-500 text-red-400";
              } else if (showCorrect) {
                buttonClass +=
                  "bg-green-500/20 border-green-500 text-green-400";
              } else if (answerState !== "idle") {
                buttonClass += "bg-zinc-800 border-zinc-700 text-zinc-500";
              } else {
                buttonClass +=
                  "bg-zinc-900 border-zinc-700 text-white hover:border-zinc-500 hover:bg-zinc-800 active:scale-[0.98]";
              }

              return (
                <button
                  key={option.id}
                  onClick={() => handleOptionClick(option.id, option.isCorrect)}
                  disabled={answerState !== "idle"}
                  className={buttonClass}
                >
                  <span className="text-zinc-500 mr-3">
                    {String.fromCharCode(65 + index)}.
                  </span>
                  {option.label}
                </button>
              );
            })}
          </div>

          {/* Next button (only shown when wrong) */}
          {answerState === "wrong" && (
            <button
              onClick={handleNext}
              className="mt-6 w-full py-4 bg-zinc-800 text-white font-bold rounded-xl hover:bg-zinc-700 transition-all flex items-center justify-center gap-2"
            >
              Next Question
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </main>

      {/* Footer with stats */}
      <footer className="bg-zinc-900 border-t border-zinc-800 px-4 py-3">
        <div className="max-w-3xl mx-auto flex items-center justify-between text-sm">
          <div className="text-zinc-500">
            Best streak: <span className="text-orange-400">{bestStreak}</span>
          </div>
          <div className="text-zinc-500">
            Accuracy:{" "}
            <span className="text-green-400">
              {totalAnswered > 0
                ? Math.round((correctCount / totalAnswered) * 100)
                : 0}
              %
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
