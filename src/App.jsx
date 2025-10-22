import React, { useState, useEffect } from "react";


const CHOICES = [
  { id: "rock", label: "ROCK", emoji: "✊" },
  { id: "paper", label: "PAPER", emoji: "✋" },
  { id: "scissors", label: "SCISSORS", emoji: "✌" },
];

function getRandomChoice() {
  return CHOICES[Math.floor(Math.random() * CHOICES.length)];
}

function decideWinner(player, opponent) {
  if (player === opponent) return "draw";
  if (
    (player === "rock" && opponent === "scissors") ||
    (player === "scissors" && opponent === "paper") ||
    (player === "paper" && opponent === "rock")
  ) {
    return "win";
  }
  return "lose";
}

export default function App() {
  const [playerChoice, setPlayerChoice] = useState(null);
  const [opponentChoice, setOpponentChoice] = useState(null);
  const [result, setResult] = useState(null); // 'win' | 'lose' | 'draw'
  const [score, setScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!playerChoice) return;
    // Simulate a short delay for opponent "thinking"
    setIsPlaying(true);
    const t = setTimeout(() => {
      const opp = getRandomChoice();
      setOpponentChoice(opp);
      const outcome = decideWinner(playerChoice.id, opp.id);
      setResult(outcome);
      if (outcome === "win") setScore((s) => s + 1);
      setIsPlaying(false);
    }, 600);

    return () => clearTimeout(t);
  }, [playerChoice]);

  function handlePick(choice) {
    if (isPlaying) return;
    setPlayerChoice(choice);
    setOpponentChoice(null);
    setResult(null);
  }

  function resetRound() {
    setPlayerChoice(null);
    setOpponentChoice(null);
    setResult(null);
    setIsPlaying(false);
  }

  return (
    <div className="page">
      <header className="header">
        <div className="title-block">
          <div className="game-title">
            <div>ROCK</div>
            <div>PAPER</div>
            <div>SCISSORS</div>
          </div>
        </div>
        <div className="score-block">
          <div className="score-label">Score</div>
          <div className="score-value">{score}</div>
        </div>
      </header>
      <main className="board">
        <div className="players-row">
          <div className="player-col">
            <div className="player-title">YOU</div>
            <div className={`choice-circle ${result === "win" ? "win-glow" : ""}`}>
              {playerChoice ? (
                <div className="choice-emoji">{playerChoice.emoji}</div>
              ) : (
                <div className="placeholder">?</div>
              )}
            </div>
            <div className="choose-row">
              {CHOICES.map((c) => (
                <button
                  key={c.id}
                  className={`pick-btn ${playerChoice?.id === c.id ? "selected" : ""}`}
                  onClick={() => handlePick(c)}
                  disabled={isPlaying}
                >
                  <div className="btn-emoji">{c.emoji}</div>
                  <div className="btn-label">{c.label}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="player-col">
            <div className="player-title">OPPONENT</div>
            <div className={`choice-circle ${result === "lose" ? "win-glow" : ""}`}>
              {opponentChoice ? (
                <div className="choice-emoji">{opponentChoice.emoji}</div>
              ) : (
                <div className="placeholder">?</div>
              )}
            </div>
            <div className="spacer" />
          </div>
        </div>

        <div className="result-panel">
          {isPlaying && <div className="result-text">Opponent choosing...</div>}
          {!isPlaying && result && (
            <>
              <div className="result-text">
                {result === "win" && "YOU WON"}
                {result === "lose" && "YOU LOST"}
                {result === "draw" && "DRAW"}
              </div>
              <div className="result-actions">
                <button className="primary" onClick={resetRound}>
                  Play Again
                </button>
              </div>
            </>
          )}

          {!playerChoice && !isPlaying && (
            <div className="hint">Pick Rock, Paper or Scissors to start</div>
          )}
        </div>
      </main>

      <footer className="footer">
        <small>Built with React • Simple RPS demo</small>
      </footer>
    </div>
  );
}