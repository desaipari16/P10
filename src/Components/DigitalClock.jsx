import React, { useEffect, useState } from "react";

function DigitalClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    // Update time every second
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    // Cleanup when component is removed
    return () => {
      clearInterval(timer);
    };
  }, []);

  // Format time
  const hours = time.getHours();
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();

  const period = hours >= 12 ? "PM" : "AM";
  const displayHours = hours % 12 || 12;

  const formattedHours = String(displayHours).padStart(2, "0");
  const formattedMinutes = String(minutes).padStart(2, "0");
  const formattedSeconds = String(seconds).padStart(2, "0");

  const date = time.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="w-full max-w-lg">

      {/* Clock Card */}
      <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8 text-center">

        {/* Icon */}
        <div className="w-20 h-20 mx-auto rounded-full bg-blue-500/20 border border-blue-400/30 flex items-center justify-center mb-6">
          <span className="text-4xl">🕐</span>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold text-white">
          Digital Clock
        </h1>

        <p className="text-blue-200 mt-2">
          Live Current Time
        </p>

        {/* Time */}
        <div className="mt-8 bg-black/30 rounded-2xl p-6 border border-white/10">

          <div className="flex items-end justify-center gap-2">

            <span className="text-6xl md:text-7xl font-mono font-bold text-white tracking-wider">
              {formattedHours}
            </span>

            <span className="text-5xl text-blue-400 font-bold mb-2">
              :
            </span>

            <span className="text-6xl md:text-7xl font-mono font-bold text-white tracking-wider">
              {formattedMinutes}
            </span>

            <span className="text-5xl text-blue-400 font-bold mb-2">
              :
            </span>

            <span className="text-6xl md:text-7xl font-mono font-bold text-white tracking-wider">
              {formattedSeconds}
            </span>

            <span className="text-lg font-bold text-blue-300 mb-3 ml-2">
              {period}
            </span>

          </div>

        </div>

        {/* Date */}
        <div className="mt-6">
          <p className="text-lg text-white font-medium">
            {date}
          </p>
        </div>

        {/* Status */}
        <div className="mt-7 flex items-center justify-center gap-2">

          <span className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></span>

          <span className="text-sm text-green-300 font-medium">
            Live • Updates every second
          </span>

        </div>

      </div>

      {/* Footer */}
      <p className="text-center text-slate-400 text-sm mt-6">
        React • useState • useEffect • JSX
      </p>

    </div>
  );
}

export default DigitalClock;