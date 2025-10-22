import React, { useState, useEffect, useRef } from 'react';

// ==================== DATA ====================
const quotes = [
  { text: "Time is what we want most, but what we use worst.", author: "William Penn" },
  { text: "The key is in not spending time, but in investing it.", author: "Stephen R. Covey" },
  { text: "Lost time is never found again.", author: "Benjamin Franklin" },
  { text: "Time flies over us, but leaves its shadow behind.", author: "Nathaniel Hawthorne" },
  { text: "Better three hours too soon than a minute too late.", author: "William Shakespeare" },
  { text: "Time is the most valuable thing a man can spend.", author: "Theophrastus" },
  { text: "The future is something which everyone reaches at the rate of sixty minutes an hour.", author: "C.S. Lewis" },
  { text: "Time is free, but it's priceless. You can't own it, but you can use it.", author: "Harvey MacKay" },
  { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
  { text: "Time = life; therefore, waste your time and waste your life, or master your time and master your life.", author: "Alan Lakein" }
];

// ==================== CLOCK COMPONENTS ====================

// ClockAnalog.jsx
const ClockAnalog = ({ minutes, seconds, progress, isDark }) => {
  const totalSeconds = parseInt(minutes) * 60 + parseInt(seconds);
  const minutesAngle = (parseInt(minutes) % 60) * 6;

  // ✅ Second hand = anticlockwise (reverse)
  const secondsAngle = 360 - ((totalSeconds % 60) * 6);
  return (
    <div className="relative w-72 h-72 mx-auto flex items-center justify-center">
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 blur-3xl animate-pulse-slow" />
      
      <svg className="absolute w-full h-full -rotate-90">
        <circle
          cx="144"
          cy="144"
          r="130"
          fill="none"
          stroke={isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)'}
          strokeWidth="2"
        />
        <circle
          cx="144"
          cy="144"
          r="130"
          fill="none"
          stroke={isDark ? "url(#gradient)" : "url(#gradientLight)"}
          strokeWidth="8"
          strokeDasharray={`${(progress / 100) * 817} 817`}
          strokeLinecap="round"
          className="transition-all duration-500 ease-out"
        />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="50%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
          <linearGradient id="gradientLight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e40af" />
            <stop offset="50%" stopColor="#6d28d9" />
            <stop offset="100%" stopColor="#be185d" />
          </linearGradient>
        </defs>
      </svg>
      
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-56 h-56 flex items-center justify-center">
          {[...Array(60)].map((_, i) => (
            <div
              key={i}
              className={`absolute ${
                i % 5 === 0 ? 'w-0.5 h-3' : 'w-px h-2'
              } ${isDark ? 'bg-white/30' : 'bg-black/30'}`}
              style={{
                left: '50%',
                top: '50%',
                transformOrigin: '50% 112px',
                transform: `translateX(-50%) translateY(-112px) rotate(${i * 6}deg)`,
              }}
            />
          ))}
          
          <div
            className={`absolute w-1 h-20 rounded-full origin-bottom transition-all duration-700 ease-out ${
              isDark 
                ? 'bg-gradient-to-t from-white to-white' 
                : 'bg-gradient-to-t from-blue-700 to-blue-600'
            }`}
            style={{
              left: '50%',
              top: '50%',
              transform: `translateX(-50%) translateY(-100%) rotate(${minutesAngle}deg)`
            }}
          />
          
          <div
            className={`absolute w-0.5 h-24 rounded-full origin-bottom transition-all duration-500 ease-out ${
              isDark 
                ? 'bg-gradient-to-t from-white to-white' 
                : 'bg-gradient-to-t from-purple-700 to-purple-600'
            }`}
            style={{
              left: '50%',
              top: '50%',
              transform: `translateX(-50%) translateY(-100%) rotate(${secondsAngle}deg)`
            }}
          />
          
          <div className={`absolute w-3 h-3 ${isDark ? 'bg-white' : 'bg-black'} rounded-full left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 ring-4 ${isDark ? 'ring-black' : 'ring-white'}`} />
        </div>
      </div>
    </div>
  );
};

// ClockDigital.jsx
const ClockDigital = ({ minutes, seconds, milliseconds, textPrimary, textSecondary, cardBg, borderColor }) => (
  <div className="flex items-center justify-center gap-3 py-16 ">
    <div className={`${cardBg} backdrop-blur-2xl border-2 ${borderColor} rounded-3xl px-8 py-10 transform transition-all duration-500 hover:scale-105`}>
      <div className={`text-7xl font-light ${textPrimary} tracking-wider transition-all duration-300`}>{minutes}</div>
      <div className={`text-xs ${textSecondary} text-center mt-2 tracking-widest uppercase font-medium`}>Min</div>
    </div>
    <div className={`text-6xl ${textSecondary} font-extralight animate-pulse`}>:</div>
    <div className={`${cardBg} backdrop-blur-2xl border-2 ${borderColor} rounded-3xl px-8 py-10 transform transition-all duration-500 hover:scale-105`}>
      <div className={`text-7xl font-light ${textPrimary} tracking-wider transition-all duration-300`}>{seconds}</div>
      <div className={`text-xs ${textSecondary} text-center mt-2 tracking-widest uppercase font-medium`}>Sec</div>
    </div>
    <div className={`${cardBg} backdrop-blur-2xl border-2 ${borderColor} rounded-3xl px-6 py-10 transform transition-all duration-500 hover:scale-105`}>
      <div className={`text-5xl font-light ${textSecondary} tracking-wider transition-all duration-300`}>{milliseconds}</div>
      <div className={`text-xs ${textSecondary} text-center mt-2 tracking-widest uppercase font-medium`}>Ms</div>
    </div>
  </div>
);

// ClockMinimal.jsx
const ClockMinimal = ({ minutes, seconds, milliseconds, progress, isDark, textPrimary, textSecondary }) => (
  <div className="py-20 ">
    <div className={`text-9xl font-mono font-light ${textPrimary} text-center tracking-tight transition-all duration-300`}>
      {minutes}:{seconds}
    </div>
    <div className={`text-3xl font-mono font-light ${textSecondary} text-center mt-4 tracking-wider transition-all duration-300`}>
      .{milliseconds}
    </div>
    <div className="relative w-full max-w-md mx-auto mt-12 h-1 overflow-hidden rounded-full">
      <div className={`absolute inset-0 ${isDark ? 'bg-white/10' : 'bg-black/10'}`} />
      <div 
        className="absolute left-0 top-0 h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transition-all duration-500 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  </div>
);

// ClockCircular.jsx
const ClockCircular = ({ minutes, seconds, milliseconds, progress, isDark, textPrimary, textSecondary }) => {
  const circumference = 2 * Math.PI * 140;
  const offset = circumference - (progress / 100) * circumference;
  
  return (
    <div className="relative w-80 h-80 mx-auto flex items-center justify-center">
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 blur-3xl animate-pulse" />
      
      <svg className="absolute inset-0 -rotate-90" width="320" height="320">
        <circle
          cx="160"
          cy="160"
          r="140"
          fill="none"
          stroke={isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)'}
          strokeWidth="3"
        />
        <circle
          cx="160"
          cy="160"
          r="140"
          fill="none"
          stroke="url(#circularGradient)"
          strokeWidth="6"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-500 ease-out"
        />
        <defs>
          <linearGradient id="circularGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="50%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
        </defs>
      </svg>
      
      <div className="relative text-center">
        <div className={`text-7xl font-light ${textPrimary} tracking-tight transition-all duration-300`}>
          {minutes}:{seconds}
        </div>
        <div className={`text-2xl font-light ${textSecondary} mt-2 transition-all duration-300`}>
          .{milliseconds}
        </div>
      </div>
    </div>
  );
};

// ==================== MAIN APP ====================
function App() {
  const [theme, setTheme] = useState('dark');
  const [clockStyle, setClockStyle] = useState('analog');
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]);
  const [inputMinutes, setInputMinutes] = useState('25');
  const [inputSeconds, setInputSeconds] = useState('00');
  const [targetTime, setTargetTime] = useState(0);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [quote, setQuote] = useState(quotes[Math.floor(Math.random() * quotes.length)]);
  const [ripples, setRipples] = useState([]);
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const startTimeRef = useRef(0);
  const pausedTimeRef = useRef(0);
  const audioContextRef = useRef(null);

  const clockStyles = ['analog', 'digital', 'minimal', 'circular'];

  // Play completion sound
  const playCompletionSound = () => {
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      audioContextRef.current = audioContext;
      
      // Create three beeps
      const beep = (frequency, startTime, duration) => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = frequency;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.3, startTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + duration);
        
        oscillator.start(startTime);
        oscillator.stop(startTime + duration);
      };
      
      const now = audioContext.currentTime;
      beep(800, now, 0.15);
      beep(800, now + 0.2, 0.15);
      beep(1000, now + 0.4, 0.3);
    } catch (e) {
      console.log('Audio not supported');
    }
  };

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const quoteTimer = setInterval(() => {
      const newQuote = quotes[Math.floor(Math.random() * quotes.length)];
      setQuote(newQuote);
    }, 10000);
    return () => clearInterval(quoteTimer);
  }, []);

  useEffect(() => {
    let animationFrameId;
    
    if (isRunning && time > 0) {
      startTimeRef.current = Date.now();
      pausedTimeRef.current = time;
      
      const updateTime = () => {
        const elapsed = Date.now() - startTimeRef.current;
        const newTime = pausedTimeRef.current - elapsed;
        if (newTime <= 0) {
          setTime(0);
          setIsRunning(false);
          setShowCompletionModal(true);
          playCompletionSound();
        } else {
          setTime(newTime);
          animationFrameId = requestAnimationFrame(updateTime);
        }
      };
      
      animationFrameId = requestAnimationFrame(updateTime);
    }
    
    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [isRunning, time]);

  const handleStart = () => {
    if (time === 0 && !isRunning) {
      const totalMs = (parseInt(inputMinutes) * 60 * 1000) + (parseInt(inputSeconds) * 1000);
      setTargetTime(totalMs);
      setTime(totalMs);
      setIsRunning(true);
    } else {
      setIsRunning(!isRunning);
    }
  };

  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
    setLaps([]);
    setTargetTime(0);
    pausedTimeRef.current = 0;
    startTimeRef.current = 0;
  };

  const handleLap = () => {
    if (time > 0) {
      setLaps([...laps, { 
        id: Date.now(),
        time: time,
        lapNumber: laps.length + 1
      }]);
    }
  };

  const createRipple = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const ripple = { x, y, id: Date.now() };
    setRipples([...ripples, ripple]);
    setTimeout(() => {
      setRipples(r => r.filter(rip => rip.id !== ripple.id));
    }, 800);
  };

  const nextClockStyle = () => {
    const currentIndex = clockStyles.indexOf(clockStyle);
    const nextIndex = (currentIndex + 1) % clockStyles.length;
    setClockStyle(clockStyles[nextIndex]);
  };

  const prevClockStyle = () => {
    const currentIndex = clockStyles.indexOf(clockStyle);
    const prevIndex = (currentIndex - 1 + clockStyles.length) % clockStyles.length;
    setClockStyle(clockStyles[prevIndex]);
  };

  const formatTime = (ms) => {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const milliseconds = Math.floor((ms % 1000) / 10);
    return {
      minutes: minutes.toString().padStart(2, '0'),
      seconds: seconds.toString().padStart(2, '0'),
      milliseconds: milliseconds.toString().padStart(2, '0')
    };
  };

  const formatCurrentTime = () => {
    return currentTime.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const { minutes, seconds, milliseconds } = formatTime(time);
  const progress = targetTime > 0 ? ((targetTime - time) / targetTime) * 100 : 0;

  const isDark = theme === 'dark';
  const bgClass = isDark 
    ? 'bg-gradient-to-br from-black via-slate-950 to-black' 
    : 'bg-gradient-to-br from-gray-50 via-white to-gray-100';
  const cardBg = isDark ? 'bg-black/40' : 'bg-white/80';
  const textPrimary = isDark ? 'text-white' : 'text-black';
  const textSecondary = isDark ? 'text-slate-400' : 'text-slate-600';
  const borderColor = isDark ? 'border-white/20' : 'border-black/20';
  const buttonBg = isDark ? 'bg-white text-black' : 'bg-black text-white';
  const buttonShadow = isDark ? 'shadow-xl shadow-white/20' : 'shadow-xl shadow-black/20';
  const nothingFont = clockStyle === 'minimal' ? 'font-mono' : '';

  return (
    <div className={`min-h-screen ${bgClass} transition-all duration-700 overflow-hidden relative`}>
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-blob`} />
        <div className={`absolute top-1/3 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-blob animation-delay-2000`} />
        <div className={`absolute bottom-1/4 left-1/3 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-blob animation-delay-4000`} />
      </div>

      {/* Completion Modal */}
      {showCompletionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className={`${cardBg} backdrop-blur-2xl border-2 ${borderColor} rounded-[2.5rem] p-12 max-w-md mx-4 transform transition-all duration-500 scale-100 animate-bounce-once`}>
            <div className="text-center">
              <div className="text-6xl mb-6">🎉</div>
              <h2 className={`text-3xl font-light ${textPrimary} mb-4 tracking-tight`}>Time's Up!</h2>
              <p className={`text-lg ${textSecondary} mb-8`}>Your timer has completed successfully.</p>
              <button
                onClick={() => {
                  setShowCompletionModal(false);
                  handleReset();
                }}
                className={`px-10 py-4 ${buttonBg} rounded-full font-light tracking-wide transition-all duration-300 hover:scale-105 ${buttonShadow} hover:shadow-2xl`}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="relative max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className={`text-4xl ${nothingFont} font-light ${textPrimary} tracking-tight`}>ChronoTrack</h1>
            <p className={`text-sm ${textSecondary} mt-1 tracking-wide font-medium`}>Precision Timer</p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className={`text-2xl ${nothingFont} ${textPrimary} tracking-wider font-medium`}>
              {formatCurrentTime()}
            </div>
            
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className={`p-3 ${cardBg} backdrop-blur-2xl border-2 ${borderColor} rounded-2xl hover:scale-110 transition-all duration-300 ${buttonShadow}`}
            >
              {theme === 'dark' ? (
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-6 h-6 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Main Timer Card */}
        <div className={`${cardBg} backdrop-blur-2xl border-2 ${borderColor} rounded-[2.5rem] p-8 mb-8 transition-all duration-700 hover:shadow-2xl`}>
          {/* Clock Style Navigator */}
          <div className="flex items-center justify-center gap-6 mb-8">
            <button
              onClick={prevClockStyle}
              className={`p-3 ${cardBg} border-2 ${borderColor} rounded-2xl hover:scale-110 transition-all duration-300 ${textPrimary} ${buttonShadow}`}
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            <div className={`text-sm ${textSecondary} uppercase tracking-[0.3em] ${nothingFont} min-w-[120px] text-center font-medium`}>
              {clockStyle}
            </div>
            
            <button
              onClick={nextClockStyle}
              className={`p-3 ${cardBg} border-2 ${borderColor} rounded-2xl hover:scale-110 transition-all duration-300 ${textPrimary} ${buttonShadow}`}
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Time Input */}
          {time === 0 && !isRunning && (
            <div className="flex items-center justify-center gap-4 mb-8">
              <div>
                <label className={`text-xs ${textSecondary} uppercase tracking-wider mb-2 block font-medium`}>Minutes</label>
                <input
                  type="number"
                  value={inputMinutes}
                  onChange={(e) => setInputMinutes(e.target.value)}
                  className={`w-24 px-4 py-3 ${cardBg} border-2 ${borderColor} rounded-2xl ${textPrimary} text-center text-2xl font-light focus:outline-none focus:border-blue-500 transition-all duration-300`}
                  min="0"
                  max="99"
                />
              </div>
              <div className={`text-3xl ${textSecondary} mt-6 font-light`}>:</div>
              <div>
                <label className={`text-xs ${textSecondary} uppercase tracking-wider mb-2 block font-medium`}>Seconds</label>
                <input
                  type="number"
                  value={inputSeconds}
                  onChange={(e) => setInputSeconds(e.target.value)}
                  className={`w-24 px-4 py-3 ${cardBg} border-2 ${borderColor} rounded-2xl ${textPrimary} text-center text-2xl font-light focus:outline-none focus:border-blue-500 transition-all duration-300`}
                  min="0"
                  max="59"
                />
              </div>
            </div>
          )}

          {/* Quote Display - Moved Above Clock */}
          <div className="text-center mb-8 px-4">
            <p className={`text-base md:text-lg ${textPrimary} italic font-light mb-3 leading-relaxed`}>
              "{quote.text}"
            </p>
            <p className={`text-xs md:text-sm ${textSecondary} tracking-wider font-medium`}>
              — {quote.author}
            </p>
          </div>

          {/* Clock Display - Scaled Down for Mobile */}
          <div className="transition-all duration-500 scale-75 md:scale-100 origin-center">
            {clockStyle === 'analog' && <ClockAnalog minutes={minutes} seconds={seconds} progress={progress} isDark={isDark} />}
            {clockStyle === 'digital' && <ClockDigital minutes={minutes} seconds={seconds} milliseconds={milliseconds} isDark={isDark} textPrimary={textPrimary} textSecondary={textSecondary} cardBg={cardBg} borderColor={borderColor} />}
            {clockStyle === 'minimal' && <ClockMinimal minutes={minutes} seconds={seconds} milliseconds={milliseconds} progress={progress} isDark={isDark} textPrimary={textPrimary} textSecondary={textSecondary} />}
            {clockStyle === 'circular' && <ClockCircular minutes={minutes} seconds={seconds} milliseconds={milliseconds} progress={progress} isDark={isDark} textPrimary={textPrimary} textSecondary={textSecondary} />}
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={(e) => {
                handleStart();
                createRipple(e);
              }}
              disabled={time === 0 && !isRunning && (inputMinutes === '0' || !inputMinutes) && (inputSeconds === '0' || !inputSeconds)}
              className={`relative overflow-hidden px-12 py-4 ${buttonBg} rounded-full font-light tracking-wide transition-all duration-300 hover:scale-105 ${buttonShadow} hover:shadow-2xl disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:scale-100`}
            >
              {ripples.map(ripple => (
                <span
                  key={ripple.id}
                  className="absolute bg-white/30 rounded-full animate-ripple"
                  style={{
                    left: ripple.x,
                    top: ripple.y,
                    width: 0,
                    height: 0,
                  }}
                />
              ))}
              {isRunning ? 'Pause' : time > 0 ? 'Resume' : 'Start'}
            </button>

            {time > 0 && (
              <button
                onClick={(e) => {
                  handleLap();
                  createRipple(e);
                }}
                className={`relative overflow-hidden px-12 py-4 ${cardBg} border-2 ${borderColor} rounded-full ${textPrimary} font-light tracking-wide hover:scale-105 transition-all duration-300 ${buttonShadow} hover:shadow-2xl`}
              >
                Lap
              </button>
            )}

            <button
              onClick={(e) => {
                handleReset();
                createRipple(e);
              }}
              className={`relative overflow-hidden px-12 py-4 ${cardBg} border-2 ${borderColor} rounded-full ${textSecondary} font-light tracking-wide hover:scale-105 transition-all duration-300 ${buttonShadow} hover:shadow-2xl`}
            >
              Reset
            </button>
          </div>
        </div>

        {/* Quote Display */}
        <div className={`${cardBg} backdrop-blur-2xl border-2 ${borderColor} rounded-[2.5rem] p-8 mb-8 transition-all duration-700 hidden`}>
          <div className="text-center">
            <p className={`text-lg ${textPrimary} italic font-light mb-4 leading-relaxed`}>
              "{quote.text}"
            </p>
            <p className={`text-sm ${textSecondary} tracking-wider font-medium`}>
              — {quote.author}
            </p>
          </div>
        </div>

        {/* Laps */}
        {laps.length > 0 && (
          <div className={`${cardBg} backdrop-blur-2xl border-2 ${borderColor} rounded-[2.5rem] p-6 transition-all duration-700`}>
            <h3 className={`text-lg font-light ${textPrimary} mb-4 tracking-wide uppercase text-center`}>Laps</h3>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {[...laps].reverse().map((lap) => {
                const lapTime = formatTime(lap.time);
                return (
                  <div key={lap.id} className={`flex justify-between items-center py-4 px-6 ${cardBg} border-2 ${borderColor} rounded-2xl transition-all duration-300 hover:scale-[1.02]`}>
                    <span className={`${textSecondary} font-medium tracking-wide`}>Lap {lap.lapNumber}</span>
                    <span className={`${textPrimary} ${nothingFont} font-light tracking-wider`}>
                      {lapTime.minutes}:{lapTime.seconds}.{lapTime.milliseconds}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        @keyframes ripple {
          to {
            width: 500px;
            height: 500px;
            opacity: 0;
            transform: translate(-50%, -50%);
          }
        }
        .animate-ripple {
          animation: ripple 0.8s ease-out;
        }
        @keyframes bounce-once {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        .animate-bounce-once {
          animation: bounce-once 0.5s ease-out;
        }
      `}</style>
    </div>
  );
}

export default App;