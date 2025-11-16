import React from 'react'
import { useState, useEffect, useRef } from 'react';

const TimeCountdown = ({ initialHours = 24 }) => {
   const [time, setTime] = useState({
    hours: initialHours,
    minutes: 0,
    seconds: 0
  });

  const prevTimeRef = useRef(time);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(prevTime => {
        let { hours, minutes, seconds } = prevTime;
        
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        } else {
          clearInterval(timer);
          return prevTime;
        }
        
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);



  const TimeUnit = ({ value, label, className }) => (
    <div className="flex flex-col items-center">
      <div className={`${className} bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg p-4 md:p-6 lg:p-8 shadow-2xl`}>
        <span className="text-4xl md:text-5xl lg:text-7xl font-bold text-white">
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <span className="text-gray-400 text-sm md:text-base lg:text-lg mt-2 font-semibold uppercase">
        {label}
      </span>
    </div>
  );



  return (
   <div className="w-full bg-gray-950 py-12 md:py-16 lg:py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-center text-white mb-8 md:mb-12">
          Time Remaining
        </h2>
        <div className="flex justify-center items-center gap-4 md:gap-6 lg:gap-8">
          <TimeUnit value={time.hours} label="Hours" className="hours" />
          <span className="text-3xl md:text-4xl lg:text-6xl text-gray-500 font-bold mb-8">:</span>
          <TimeUnit value={time.minutes} label="Minutes" className="minutes" />
          <span className="text-3xl md:text-4xl lg:text-6xl text-gray-500 font-bold mb-8">:</span>
          <TimeUnit value={time.seconds} label="Seconds" className="seconds" />
        </div>
      </div>
    </div>
  )
}

export default TimeCountdown
