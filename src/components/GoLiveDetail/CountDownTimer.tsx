import { useState, useEffect } from 'react';
import './CountdownTimer.scss';

const CountdownTimer = ({ date, onTimerComplete }) => {
  const targetDate = new Date(date);
  const initialTimeDifference = calculateTimeDifference(targetDate);

  const [time, setTime] = useState(initialTimeDifference);

  useEffect(() => {
    const interval = setInterval(() => {
      const newTimeDifference = calculateTimeDifference(targetDate);

      if (newTimeDifference.totalMilliseconds <= 0) {
        clearInterval(interval);

        if (onTimerComplete && typeof onTimerComplete === 'function') {
          onTimerComplete();
        }
      } else {
        setTime(newTimeDifference);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate, onTimerComplete]);

  return (
    <div className="countdown-timer">
      <div className="bloc-time days">
        <span className="count-title">Days</span>

        <div className="figure days days-1">
          <span className="top">{String(time.days).padStart(2, '0')[0]}</span>
          <span className="top-back">
            <span>{String(time.days).padStart(2, '0')[0]}</span>
          </span>
          <span className="bottom">{String(time.days).padStart(2, '0')[0]}</span>
          <span className="bottom-back">
            <span>{String(time.days).padStart(2, '0')[0]}</span>
          </span>
        </div>

        <div className="figure days days-2">
          <span className="top">{String(time.days).padStart(2, '0')[1]}</span>
          <span className="top-back">
            <span>{String(time.days).padStart(2, '0')[1]}</span>
          </span>
          <span className="bottom">{String(time.days).padStart(2, '0')[1]}</span>
          <span className="bottom-back">
            <span>{String(time.days).padStart(2, '0')[1]}</span>
          </span>
        </div>
      </div>

      <div className="bloc-time hours">
        <span className="count-title-hr">Hours</span>

        <div className="figure hours hours-1">
          <span className="top">{String(time.hours).padStart(2, '0')[0]}</span>
          <span className="top-back">
            <span>{String(time.hours).padStart(2, '0')[0]}</span>
          </span>
          <span className="bottom">{String(time.hours).padStart(2, '0')[0]}</span>
          <span className="bottom-back">
            <span>{String(time.hours).padStart(2, '0')[0]}</span>
          </span>
        </div>

        <div className="figure hours hours-2">
          <span className="top">{String(time.hours).padStart(2, '0')[1]}</span>
          <span className="top-back">
            <span>{String(time.hours).padStart(2, '0')[1]}</span>
          </span>
          <span className="bottom">{String(time.hours).padStart(2, '0')[1]}</span>
          <span className="bottom-back">
            <span>{String(time.hours).padStart(2, '0')[1]}</span>
          </span>
        </div>
      </div>

      <div className="bloc-time min">
        <span className="count-title-min">Minutes</span>

        <div className="figure min min-1">
          <span className="top">{String(time.minutes).padStart(2, '0')[0]}</span>
          <span className="top-back">
            <span>{String(time.minutes).padStart(2, '0')[0]}</span>
          </span>
          <span className="bottom">{String(time.minutes).padStart(2, '0')[0]}</span>
          <span className="bottom-back">
            <span>{String(time.minutes).padStart(2, '0')[0]}</span>
          </span>
        </div>

        <div className="figure min min-2">
          <span className="top">{String(time.minutes).padStart(2, '0')[1]}</span>
          <span className="top-back">
            <span>{String(time.minutes).padStart(2, '0')[1]}</span>
          </span>
          <span className="bottom">{String(time.minutes).padStart(2, '0')[1]}</span>
          <span className="bottom-back">
            <span>{String(time.minutes).padStart(2, '0')[1]}</span>
          </span>
        </div>
      </div>

      <div className="bloc-time sec">
        <span className="count-title-sec">Seconds</span>

        <div className="figure sec sec-1">
          <span className="top">{String(time.seconds).padStart(2, '0')[0]}</span>
          <span className="top-back">
            <span>{String(time.seconds).padStart(2, '0')[0]}</span>
          </span>
          <span className="bottom">{String(time.seconds).padStart(2, '0')[0]}</span>
          <span className="bottom-back">
            <span>{String(time.seconds).padStart(2, '0')[0]}</span>
          </span>
        </div>

        <div className="figure sec sec-2">
          <span className="top">{String(time.seconds).padStart(2, '0')[1]}</span>
          <span className="top-back">
            <span>{String(time.seconds).padStart(2, '0')[1]}</span>
          </span>
          <span className="bottom">{String(time.seconds).padStart(2, '0')[1]}</span>
          <span className="bottom-back">
            <span>{String(time.seconds).padStart(2, '0')[1]}</span>
          </span>
        </div>
      </div>
    </div>
  );
};

const calculateTimeDifference = (targetDate) => {
  const now = new Date();
  const difference = targetDate.getTime() - now.getTime();

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((difference % (1000 * 60)) / 1000);

  return {
    totalMilliseconds: difference,
    days,
    hours,
    minutes,
    seconds,
  };
};

export default CountdownTimer;
