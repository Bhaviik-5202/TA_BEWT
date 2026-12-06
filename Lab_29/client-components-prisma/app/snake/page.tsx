"use client";

import { useCallback, useEffect, useState } from "react";

const GRID_SIZE = 15;
type Point = { x: number; y: number };
type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";

function randomFood(snake: Point[]): Point {
  while (true) {
    const candidate = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    if (!snake.some((seg) => seg.x === candidate.x && seg.y === candidate.y)) {
      return candidate;
    }
  }
}

export default function SnakeGamePage() {
  const [snake, setSnake] = useState<Point[]>([
    { x: 7, y: 7 },
    { x: 6, y: 7 },
  ]);
  const [food, setFood] = useState<Point>({ x: 11, y: 7 });
  const [direction, setDirection] = useState<Direction>("RIGHT");
  const [running, setRunning] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);

  const resetGame = useCallback(() => {
    const initialSnake = [
      { x: 7, y: 7 },
      { x: 6, y: 7 },
    ];
    setSnake(initialSnake);
    setFood(randomFood(initialSnake));
    setDirection("RIGHT");
    setScore(0);
    setGameOver(false);
    setRunning(true);
  }, []);

  const changeDirection = useCallback((next: Direction) => {
    setDirection((prev) => {
      if (prev === "UP" && next === "DOWN") return prev;
      if (prev === "DOWN" && next === "UP") return prev;
      if (prev === "LEFT" && next === "RIGHT") return prev;
      if (prev === "RIGHT" && next === "LEFT") return prev;
      return next;
    });
  }, []);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "ArrowUp") changeDirection("UP");
      if (e.key === "ArrowDown") changeDirection("DOWN");
      if (e.key === "ArrowLeft") changeDirection("LEFT");
      if (e.key === "ArrowRight") changeDirection("RIGHT");
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [changeDirection]);

  useEffect(() => {
    if (!running || gameOver) return;

    const timer = setInterval(() => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const nextHead: Point = {
          x:
            direction === "LEFT"
              ? head.x - 1
              : direction === "RIGHT"
              ? head.x + 1
              : head.x,
          y:
            direction === "UP"
              ? head.y - 1
              : direction === "DOWN"
              ? head.y + 1
              : head.y,
        };

        const hitWall =
          nextHead.x < 0 ||
          nextHead.x >= GRID_SIZE ||
          nextHead.y < 0 ||
          nextHead.y >= GRID_SIZE;

        const hitSelf = prevSnake.some(
          (seg) => seg.x === nextHead.x && seg.y === nextHead.y
        );

        if (hitWall || hitSelf) {
          setGameOver(true);
          setRunning(false);
          return prevSnake;
        }

        const ateFood = nextHead.x === food.x && nextHead.y === food.y;
        const nextSnake = ateFood
          ? [nextHead, ...prevSnake]
          : [nextHead, ...prevSnake.slice(0, -1)];

        if (ateFood) {
          setScore((s) => s + 10);
          setFood(randomFood(nextSnake));
        }

        return nextSnake;
      });
    }, 180);

    return () => clearInterval(timer);
  }, [running, gameOver, direction, food]);

  return (
    <div className="mx-auto max-w-md space-y-4 text-center">
      <h1 className="text-2xl font-bold">Snake Game (Client Component)</h1>
      <div className="flex items-center justify-between rounded-lg border bg-white px-4 py-2 text-sm">
        <span>
          Score: <strong className="text-emerald-700">{score}</strong>
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => (gameOver ? resetGame() : setRunning((r) => !r))}
            className="rounded bg-blue-600 px-3 py-1 text-white font-semibold"
          >
            {gameOver ? "Play Again" : running ? "Pause" : "Start"}
          </button>
          <button
            type="button"
            onClick={resetGame}
            className="rounded border px-3 py-1 text-slate-700"
          >
            Reset
          </button>
        </div>
      </div>

      {gameOver && (
        <p className="font-semibold text-rose-600">Game Over! Final Score: {score}</p>
      )}

      <div
        className="mx-auto grid border-2 border-slate-800 bg-slate-900"
        style={{
          gridTemplateColumns: `repeat(${GRID_SIZE}, 20px)`,
          width: GRID_SIZE * 20 + 4,
        }}
      >
        {Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, idx) => {
          const x = idx % GRID_SIZE;
          const y = Math.floor(idx / GRID_SIZE);
          const isHead = snake[0].x === x && snake[0].y === y;
          const isBody = snake.slice(1).some((s) => s.x === x && s.y === y);
          const isFood = food.x === x && food.y === y;
          return (
            <div
              key={`${x}-${y}`}
              className={`h-5 w-5 border border-slate-800/40 ${
                isHead
                  ? "bg-emerald-400"
                  : isBody
                  ? "bg-emerald-600"
                  : isFood
                  ? "bg-rose-500 rounded-full"
                  : ""
              }`}
            />
          );
        })}
      </div>

      <div className="flex flex-col items-center gap-1 pt-2">
        <button
          type="button"
          onClick={() => changeDirection("UP")}
          className="rounded border bg-white px-4 py-1 text-sm font-semibold"
        >
          ↑
        </button>
        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => changeDirection("LEFT")}
            className="rounded border bg-white px-4 py-1 text-sm font-semibold"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => changeDirection("DOWN")}
            className="rounded border bg-white px-4 py-1 text-sm font-semibold"
          >
            ↓
          </button>
          <button
            type="button"
            onClick={() => changeDirection("RIGHT")}
            className="rounded border bg-white px-4 py-1 text-sm font-semibold"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
