import React, { useState, useEffect } from "react";
// import './TimerButton.css'; // You'll need to create this CSS file

const TimerButton = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [time, setTime] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  // Timer logic
  useEffect(() => {
    let interval = null;
    if (isRunning) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  // Progress bar simulation
  const handleProgressClick = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 2000); // Progress bar shows for 2 seconds
  };

  // Format time as MM:SS
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <div className="timer-container">
      <div className="timer-display">{formatTime(time)}</div>

      <div className="button-group">
        <button
          onClick={() => setIsRunning(!isRunning)}
          className="timer-button"
        >
          {isRunning ? "Pause" : time === 0 ? "Start" : "Resume"}
        </button>

        <button
          onClick={() => {
            setIsRunning(false);
            setTime(0);
          }}
          className="timer-button reset-button"
          disabled={time === 0}
        >
          Reset
        </button>

        <button
          onClick={handleProgressClick}
          disabled={isLoading}
          className="progress-button"
        >
          {isLoading ? "Loading..." : "Show Progress"}
        </button>
      </div>

      {isLoading && (
        <div className="progress-bar">
          <div className="progress-bar-fill"></div>
        </div>
      )}
    </div>
  );
};

export default TimerButton;
