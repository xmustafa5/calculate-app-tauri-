import { useState, useCallback } from "react";

type Operator = "+" | "-" | "×" | "÷";

function App() {
  const [display, setDisplay] = useState("0");
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operator, setOperator] = useState<Operator | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const inputDigit = useCallback(
    (digit: string) => {
      if (waitingForOperand) {
        setDisplay(digit);
        setWaitingForOperand(false);
      } else {
        setDisplay(display === "0" ? digit : display + digit);
      }
    },
    [display, waitingForOperand]
  );

  const inputDecimal = useCallback(() => {
    if (waitingForOperand) {
      setDisplay("0.");
      setWaitingForOperand(false);
      return;
    }
    if (!display.includes(".")) {
      setDisplay(display + ".");
    }
  }, [display, waitingForOperand]);

  const clear = useCallback(() => {
    setDisplay("0");
    setPreviousValue(null);
    setOperator(null);
    setWaitingForOperand(false);
  }, []);

  const toggleSign = useCallback(() => {
    const value = parseFloat(display);
    if (value !== 0) {
      setDisplay(String(-value));
    }
  }, [display]);

  const inputPercent = useCallback(() => {
    const value = parseFloat(display);
    setDisplay(String(value / 100));
  }, [display]);

  const calculate = useCallback(
    (nextOperator?: Operator) => {
      const currentValue = parseFloat(display);

      if (previousValue !== null && operator) {
        let result: number;
        switch (operator) {
          case "+":
            result = previousValue + currentValue;
            break;
          case "-":
            result = previousValue - currentValue;
            break;
          case "×":
            result = previousValue * currentValue;
            break;
          case "÷":
            result = currentValue !== 0 ? previousValue / currentValue : 0;
            break;
        }

        const resultStr = parseFloat(result.toFixed(10)).toString();
        setDisplay(resultStr);
        setPreviousValue(nextOperator ? result : null);
      } else {
        setPreviousValue(currentValue);
      }

      setOperator(nextOperator ?? null);
      setWaitingForOperand(true);
    },
    [display, previousValue, operator]
  );

  const buttons: (
    | { label: string; type: "function" | "operator" | "number"; action: () => void; span?: number }
  )[] = [
    { label: "AC", type: "function", action: clear },
    { label: "+/−", type: "function", action: toggleSign },
    { label: "%", type: "function", action: inputPercent },
    { label: "÷", type: "operator", action: () => calculate("÷") },
    { label: "7", type: "number", action: () => inputDigit("7") },
    { label: "8", type: "number", action: () => inputDigit("8") },
    { label: "9", type: "number", action: () => inputDigit("9") },
    { label: "×", type: "operator", action: () => calculate("×") },
    { label: "4", type: "number", action: () => inputDigit("4") },
    { label: "5", type: "number", action: () => inputDigit("5") },
    { label: "6", type: "number", action: () => inputDigit("6") },
    { label: "-", type: "operator", action: () => calculate("-") },
    { label: "1", type: "number", action: () => inputDigit("1") },
    { label: "2", type: "number", action: () => inputDigit("2") },
    { label: "3", type: "number", action: () => inputDigit("3") },
    { label: "+", type: "operator", action: () => calculate("+") },
    { label: "0", type: "number", action: () => inputDigit("0"), span: 2 },
    { label: ".", type: "number", action: inputDecimal },
    { label: "=", type: "operator", action: () => calculate() },
  ];

  const getButtonStyle = (type: string, label: string) => {
    const base =
      "flex items-center justify-center rounded-full text-2xl font-light cursor-pointer transition-opacity active:opacity-70 h-16";

    if (type === "function") {
      return `${base} bg-zinc-700 text-white`;
    }
    if (type === "operator") {
      const isActive = operator === label && waitingForOperand;
      return isActive
        ? `${base} bg-white text-orange-500`
        : `${base} bg-orange-500 text-white`;
    }
    return `${base} bg-zinc-800 text-white`;
  };

  const displayFontSize = display.length > 9 ? "text-3xl" : display.length > 6 ? "text-4xl" : "text-5xl";

  return (
    <div className="w-full h-screen bg-black flex flex-col p-4">
      {/* Display */}
      <div className="flex-1 flex items-end justify-end px-2 pb-3">
        <span className={`${displayFontSize} text-white font-light tracking-tight`}>
          {display}
        </span>
      </div>

      {/* Button Grid */}
      <div className="grid grid-cols-4 gap-3">
        {buttons.map((btn) => (
          <button
            key={btn.label}
            onClick={btn.action}
            className={`${getButtonStyle(btn.type, btn.label)} ${
              btn.span === 2 ? "col-span-2 justify-start pl-7" : ""
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
