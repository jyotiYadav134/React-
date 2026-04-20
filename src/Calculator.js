import React, { useState } from "react";

export default function Calculator() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const clearInput = () => {
    setInput("");
  };

  const calculate = () => {
    try {
      // eslint-disable-next-line no-eval
      setInput(eval(input).toString());
    } catch {
      setInput("Error");
    }
  };

  return (
    <div
      style={{
        backgroundColor: "#1e1e1e",
        borderRadius: "20px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.4)",
        width: "360px",
        padding: "20px",
        color: "#fff",
      }}
    >
      {/* Display */}
      <div
        style={{
          backgroundColor: "#000",
          color: "#0f0",
          textAlign: "right",
          fontSize: "2.2rem",
          borderRadius: "10px",
          padding: "15px",
          marginBottom: "20px",
          minHeight: "60px",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          overflowX: "auto",
          boxShadow: "inset 0 0 8px #00ff00",
        }}
      >
        {input || "0"}
      </div>

      {/* Buttons Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "12px",
        }}
      >
        {[
          "7", "8", "9", "÷",
          "4", "5", "6", "×",
          "1", "2", "3", "-",
          "0", ".", "=", "+",
        ].map((item) => {
          const isOperator = ["÷", "×", "-", "+", "="].includes(item);
          return (
            <button
              key={item}
              style={{
                padding: "20px",
                backgroundColor: isOperator ? "#ff9500" : "#333",
                color: "#fff",
                border: "none",
                borderRadius: "10px",
                fontWeight: "bold",
                fontSize: "1.3rem",
                cursor: "pointer",
                boxShadow: "0 4px 6px rgba(0,0,0,0.3)",
                transition: "all 0.2s ease",
              }}
              onClick={() => {
                if (item === "=") calculate();
                else handleClick(item.replace("÷", "/").replace("×", "*"));
              }}
              onMouseOver={(e) =>
                (e.target.style.backgroundColor = isOperator
                  ? "#ffa733"
                  : "#444")
              }
              onMouseOut={(e) =>
                (e.target.style.backgroundColor = isOperator
                  ? "#ff9500"
                  : "#333")
              }
            >
              {item}
            </button>
          );
        })}

        {/* Clear Button */}
        <button
          style={{
            gridColumn: "span 4",
            padding: "18px",
            backgroundColor: "#e63946",
            color: "white",
            border: "none",
            borderRadius: "10px",
            fontWeight: "bold",
            fontSize: "1.2rem",
            cursor: "pointer",
            boxShadow: "0 4px 6px rgba(0,0,0,0.3)",
            transition: "background 0.2s",
          }}
          onClick={clearInput}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#ff4757")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#e63946")}
        >
          C
        </button>
      </div>
    </div>
  );
}
