
'use client';

import { useState } from 'react';

interface ConfettiPiece {
  id: number;
  left: number;
  animationDelay: number;
  color: string;
}

export default function Page() {
  const [name, setName] = useState<string>('');
  const [showWish, setShowWish] = useState<boolean>(false);
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);

  const colors: string[] = [
    'bg-red-500',
    'bg-blue-500', 
    'bg-yellow-500',
    'bg-green-500',
    'bg-pink-500',
    'bg-purple-500'
  ];

  const createConfetti = (): void => {
    const newConfetti: ConfettiPiece[] = [];
    for (let i = 0; i < 50; i++) {
      newConfetti.push({
        id: i,
        left: Math.random() * 100,
        animationDelay: Math.random() * 3,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
    setConfetti(newConfetti);
  };

  const handleWish = (): void => {
    if (name.trim()) {
      setShowWish(true);
      createConfetti();
      
      // Clear confetti after animation
      setTimeout(() => {
        setConfetti([]);
      }, 3000);
    }
  };

  const handleReset = (): void => {
    setShowWish(false);
    setName('');
    setConfetti([]);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'Enter') {
      handleWish();
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* Confetti Animation */}
      {confetti.map((piece) => (
        <div
          key={piece.id}
          className={`absolute w-3 h-3 ${piece.color} rounded-sm animate-bounce`}
          style={{
            left: `${piece.left}%`,
            top: '-10px',
            animationDelay: `${piece.animationDelay}s`,
            animationDuration: '3s',
            animationTimingFunction: 'ease-out',
            animationFillMode: 'forwards',
            transform: 'translateY(100vh) rotate(360deg)'
          }}
        />
      ))}

      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center transform transition-all duration-500 hover:scale-105">
        {!showWish ? (
          // Input Form
          <div className="space-y-6">
            <div className="text-6xl mb-4">🎂</div>
            <h1 className="text-3xl font-bold text-gray-800 mb-6">
              Birthday Wishes
            </h1>
            <div className="space-y-4">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter name here..."
                className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:border-pink-500 focus:outline-none transition-colors"
                onKeyPress={handleKeyPress}
              />
              <button
                onClick={handleWish}
                disabled={!name.trim()}
                className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold py-3 px-6 rounded-xl text-lg transition-all duration-300 hover:from-pink-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
              >
                🎉 Wish Happy Birthday! 🎉
              </button>
            </div>
          </div>
        ) : (
          // Birthday Wish Display
          <div className="space-y-6 animate-pulse">
            <div className="text-7xl animate-bounce">🎊</div>
            <div className="space-y-3">
              <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600">
                Happy Birthday
              </h1>
              <h2 className="text-5xl font-bold text-gray-800 animate-pulse">
                {name}!
              </h2>
            </div>
            <div className="text-2xl">🎈🎂🎁</div>
            <p className="text-lg text-gray-600 italic">
              Hope your special day is wonderful!
            </p>
            <button
              onClick={handleReset}
              className="mt-6 bg-gradient-to-r from-blue-500 to-teal-500 text-white font-bold py-2 px-6 rounded-xl transition-all duration-300 hover:from-blue-600 hover:to-teal-600 transform hover:scale-105"
            >
              Wish Another Person
            </button>
          </div>
        )}
      </div>
    </main>
  );
}