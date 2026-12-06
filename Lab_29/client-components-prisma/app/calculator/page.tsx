"use client";

import { useState } from "react";

type Operator = "+" | "-" | "*" | "/" | null;

export default function CalculatorPage() {
  const [display, setDisplay] = useState("0");
  const [previous, setPrevious] = useState<number | null>(null);
  const [operator, setOperator] = useState<Operator>(null);
  const [resetNext, setResetNext] = useState(false);

  function inputDigit(digit: string) {
    if (resetNext) {
      setDisplay(digit === "." ? "0." : digit);
      setResetNext(false);
      return;
    }
    if (digit === "." && display.includes(".")) return;
    setDisplay(display === "0" && digit !== "." ? digit : display + digit);
  }

  function compute(a: number, b: number, op: Operator): number {
    switch (op) {
      case "+":
        return a + b;
      case "-":
        return a - b;
      case "*":
        return a * b;
      case "/":
        return b === 0 ? NaN : a / b;
      default:
        return b;
    }
  }

  function handleOperator(nextOp: Exclude<Operator, null>) {
    const current = Number(display);
    if (previous !== null && operator && !resetNext) {
      const result = compute(previous, current, operator);
      setDisplay(Number.isNaN(result) ? "Error" : String(result));
      setPrevious(Number.isNaN(result) ? null : result);
    } else {
      setPrevious(current);
    }
    setOperator(nextOp);
    setResetNext(true);
  }

  function handleEquals() {
    if (previous === null || !operator) return;
    const result = compute(previous, Number(display), operator);
    setDisplay(Number.isNaN(result) ? "Error" : String(result));
    setPrevious(null);
    setOperator(null);
    setResetNext(true);
  }

  function handleClear() {
    setDisplay("0");
    setPrevious(null);
    setOperator(null);
    setResetNext(false);
  }

  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", ".", "=", "+",
  ];

  return (
    <div className="mx-auto max-w-xs space-y-4">
      <h1 className="text-2xl font-bold text-center">Calculator</h1>
      <div className="rounded-2xl border bg-slate-900 p-4 shadow-lg space-y-3">
        <div
          data-testid="calc-display"
          className="rounded-lg bg-slate-800 px-4 py-3 text-right font-mono text-2xl text-white overflow-x-auto"
        >
          {display}
        </div>
        <button
          type="button"
          onClick={handleClear}
          className="w-full rounded-lg bg-rose-600 py-2 font-semibold text-white"
        >
          Clear (C)
        </button>
        <div className="grid grid-cols-4 gap-2">
          {buttons.map((btn) => (
            <button
              key={btn}
              type="button"
              onClick={() => {
                if (btn === "=") handleEquals();
                else if (btn === "+" || btn === "-" || btn === "*" || btn === "/") {
                  handleOperator(btn);
                } else {
                  inputDigit(btn);
                }
              }}
              className={`rounded-lg py-3 font-bold text-lg ${
                ["/", "*", "-", "+", "="].includes(btn)
                  ? "bg-amber-500 text-slate-900"
                  : "bg-slate-700 text-white"
              }`}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
