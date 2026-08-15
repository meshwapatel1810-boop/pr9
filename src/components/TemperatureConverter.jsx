import React, { useState } from "react";
import "./TemperatureConverter.css";

function TemperatureConverter() {
  const [temperature, setTemperature] = useState("");
  const [unit, setUnit] = useState("C");
  const [result, setResult] = useState("");

  const convertTemperature = () => {
    if (temperature === "") {
      setResult("Please enter a temperature.");
      return;
    }

    const value = Number(temperature);

    if (unit === "C") {
      const fahrenheit = (value * 9) / 5 + 32;
      setResult(`${value}°C  →  ${fahrenheit.toFixed(2)}°F`);
    } else {
      const celsius = ((value - 32) * 5) / 9;
      setResult(`${value}°F  →  ${celsius.toFixed(2)}°C`);
    }
  };

  const clearConverter = () => {
    setTemperature("");
    setUnit("C");
    setResult("");
  };

  return (
    <div className="temp-app">

      <div className="ambient ambient-one"></div>
      <div className="ambient ambient-two"></div>

      <div className="temp-card">

        {/* Top Section */}
        <div className="top-section">

          <div className="mini-logo">
            <span>°</span>
          </div>

          <div>
            <p className="small-title">
              WEATHER LAB
            </p>

            <h1>
              Temperature
              <br />
              <span>Converter</span>
            </h1>
          </div>

        </div>

        <p className="intro">
          Convert temperatures between Celsius
          and Fahrenheit with precision.
        </p>

        {/* Temperature Display */}
        <div className="temperature-display">

          <div className="display-circle">
            <span className="display-value">
              {temperature === "" ? "--" : temperature}
            </span>

            <span className="display-unit">
              °{unit}
            </span>
          </div>

          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

        </div>

        {/* Input */}
        <div className="input-section">

          <label>
            TEMPERATURE
          </label>

          <input
            type="number"
            value={temperature}
            onChange={(e) => setTemperature(e.target.value)}
            placeholder="Type a value..."
          />

        </div>

        {/* Unit */}
        <div className="unit-section">

          <label>
            CONVERT FROM
          </label>

          <div className="unit-buttons">

            <button
              className={unit === "C" ? "unit active" : "unit"}
              onClick={() => setUnit("C")}
            >
              <span>°C</span>
              Celsius
            </button>

            <button
              className={unit === "F" ? "unit active" : "unit"}
              onClick={() => setUnit("F")}
            >
              <span>°F</span>
              Fahrenheit
            </button>

          </div>

        </div>

        {/* Action Buttons */}
        <div className="actions">

          <button
            className="convert"
            onClick={convertTemperature}
          >
            Convert
            <span>↗</span>
          </button>

          <button
            className="clear"
            onClick={clearConverter}
          >
            Clear
          </button>

        </div>

        {/* Result */}
        {result && (
          <div className="answer">

            <div className="answer-line"></div>

            <div>
              <p>CONVERTED VALUE</p>
              <strong>{result}</strong>
            </div>

            <div className="answer-icon">
              ✓
            </div>

          </div>
        )}

        <div className="bottom-text">
          PRECISION • SIMPLICITY • SPEED
        </div>

      </div>
    </div>
  );
}

export default TemperatureConverter;