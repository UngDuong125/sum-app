import React, { useState } from "react";
//import "./SumCalculator.css";

const SumCalculator = () => {
  
    const [number1, setNumber1] = useState("");
    const [number2, setNumber2] = useState("");
    const [result, setResult] = useState("");
    const [error, setError] = useState("");


    const handleCalculate = () => {

        if (number1 === "" || number2 === "") {
            setError("Please enter both numbers.");
            setResult(null);
            return;
        }

        if (isNaN(number1) || isNaN(number2)) {
            setError("Inputs must be valid numbers.");
            setResult(null);
            return;
        }


        const sum = parseFloat(number1) + parseFloat(number2);
        setResult(sum);
        setError("");
    };

    return (
        <div className="calculator-container">
            <h2> Sum Calculator</h2>

            <div className="input-group">
                <label>Number 1:</label>
                <input
                    type="text"
                    value={number1}
                    onChange={(e) => setNumber1(e.target.value)}
                    placeholder="Enter first number"
                />
            </div>

            <div className="input-group">
                <label>Number 2:</label>
                <input
                    type="text"
                    value={number2}
                    onChange={(e) => setNumber2(e.target.value)}
                    placeholder="Enter second number"
                />
            </div>
            
            <div className="result">
                <label>Result:</label>
                <input
                    value={result}
                />
            </div>
            {error && <p className="error">{error}</p>}
            <button onClick={handleCalculate}>Calculate Sum</button>
            {/* Hiển thị lỗi hoặc kết quả */}
            
            
        </div>
    );
};

export default SumCalculator;
