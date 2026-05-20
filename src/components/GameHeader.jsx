import React from "react";

const GameHeader = ({ score, moves, onReset }) => {
  return (
    <div className="game-header">
      <h1>🎮 Memory Game</h1>
      <div className="stats">
        <div className="stat-item">
          <span className="stat-label">SCORE:</span>
          <span className="stat-value">{score}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">MOVES:</span>
          <span className="stat-value">{moves}</span>
        </div>
      </div>
      <button className="reset-btn" onClick={onReset}>New Game</button>
    </div>
  );
};

export default GameHeader;
