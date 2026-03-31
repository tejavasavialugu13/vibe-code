import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const INITIAL_SPEED = 150;

type Point = { x: number; y: number };

export function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  
  const directionRef = useRef(direction);
  directionRef.current = direction;

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // Ensure food doesn't spawn on the snake
      const isOnSnake = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    setFood(generateFood(INITIAL_SNAKE));
    setHasStarted(true);
    setIsPaused(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd'].includes(e.key)) {
        e.preventDefault();
      }

      if (!hasStarted && !gameOver && ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd'].includes(e.key)) {
        setHasStarted(true);
      }

      const currentDir = directionRef.current;
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (currentDir.y !== 1) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (currentDir.y !== -1) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (currentDir.x !== 1) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (currentDir.x !== -1) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          setIsPaused(p => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hasStarted, gameOver]);

  useEffect(() => {
    if (gameOver || isPaused || !hasStarted) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + directionRef.current.x,
          y: head.y + directionRef.current.y,
        };

        // Check wall collision
        if (
          newHead.x < 0 || 
          newHead.x >= GRID_SIZE || 
          newHead.y < 0 || 
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        // Check self collision
        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Check food collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const speed = Math.max(50, INITIAL_SPEED - Math.floor(score / 50) * 10);
    const intervalId = setInterval(moveSnake, speed);

    return () => clearInterval(intervalId);
  }, [food, gameOver, isPaused, hasStarted, score, generateFood]);

  return (
    <div className="flex flex-col items-center">
      <div className="mb-6 flex justify-between items-center w-full max-w-[400px] px-4 py-3 bg-gray-900/80 backdrop-blur-md border border-cyan-500/50 rounded-xl shadow-[0_0_15px_rgba(6,182,212,0.3)]">
        <div className="text-cyan-400 font-digital text-3xl font-bold tracking-wider glitch-text" data-text={`SCORE: ${score.toString().padStart(4, '0')}`}>
          SCORE: <span className="text-white">{score.toString().padStart(4, '0')}</span>
        </div>
        <div className="text-cyan-500/70 text-sm font-mono uppercase tracking-widest">
          {gameOver ? 'Game Over' : isPaused ? 'Paused' : 'Playing'}
        </div>
      </div>

      <div className="relative bg-gray-950 border-2 border-cyan-500 rounded-lg shadow-[0_0_30px_rgba(6,182,212,0.2)] overflow-hidden"
           style={{ width: 400, height: 400 }}>
        
        {/* Grid Background */}
        <div className="absolute inset-0 opacity-10" 
             style={{
               backgroundImage: 'linear-gradient(rgba(6, 182, 212, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.5) 1px, transparent 1px)',
               backgroundSize: '20px 20px'
             }}>
        </div>

        {/* Snake */}
        {snake.map((segment, index) => {
          const isHead = index === 0;
          return (
            <div
              key={`${segment.x}-${segment.y}-${index}`}
              className={`absolute rounded-sm ${isHead ? 'bg-cyan-300 shadow-[0_0_10px_#67e8f9] z-10' : 'bg-cyan-500/80 shadow-[0_0_5px_#06b6d4]'}`}
              style={{
                left: `${(segment.x / GRID_SIZE) * 100}%`,
                top: `${(segment.y / GRID_SIZE) * 100}%`,
                width: `${100 / GRID_SIZE}%`,
                height: `${100 / GRID_SIZE}%`,
                transform: 'scale(0.9)',
              }}
            />
          );
        })}

        {/* Food */}
        <div
          className="absolute bg-fuchsia-500 rounded-full shadow-[0_0_15px_#d946ef] animate-pulse"
          style={{
            left: `${(food.x / GRID_SIZE) * 100}%`,
            top: `${(food.y / GRID_SIZE) * 100}%`,
            width: `${100 / GRID_SIZE}%`,
            height: `${100 / GRID_SIZE}%`,
            transform: 'scale(0.8)',
          }}
        />

        {/* Overlays */}
        {!hasStarted && !gameOver && (
          <div className="absolute inset-0 bg-gray-950/80 backdrop-blur-sm flex flex-col items-center justify-center z-20">
            <h2 className="text-6xl font-bold text-cyan-400 mb-4 tracking-widest drop-shadow-[0_0_10px_rgba(6,182,212,0.8)] font-digital glitch-text" data-text="NEON SNAKE">NEON SNAKE</h2>
            <p className="text-cyan-100/70 mb-6 font-mono">Press any arrow key to start</p>
            <div className="flex gap-2 text-cyan-500/50">
              <span className="px-2 py-1 border border-cyan-500/30 rounded">W</span>
              <span className="px-2 py-1 border border-cyan-500/30 rounded">A</span>
              <span className="px-2 py-1 border border-cyan-500/30 rounded">S</span>
              <span className="px-2 py-1 border border-cyan-500/30 rounded">D</span>
            </div>
          </div>
        )}

        {gameOver && (
          <div className="absolute inset-0 bg-gray-950/90 backdrop-blur-sm flex flex-col items-center justify-center z-20">
            <h2 className="text-6xl font-bold text-rose-500 mb-2 tracking-widest drop-shadow-[0_0_15px_rgba(244,63,94,0.8)] font-digital glitch-text" data-text="SYSTEM FAILURE">SYSTEM FAILURE</h2>
            <p className="text-cyan-400 font-mono text-xl mb-8">FINAL SCORE: {score}</p>
            <button 
              onClick={resetGame}
              className="px-6 py-3 bg-transparent border-2 border-cyan-500 text-cyan-400 font-bold tracking-widest hover:bg-cyan-500 hover:text-gray-950 transition-all shadow-[0_0_15px_rgba(6,182,212,0.4)] hover:shadow-[0_0_25px_rgba(6,182,212,0.8)]"
            >
              REBOOT
            </button>
          </div>
        )}

        {isPaused && hasStarted && !gameOver && (
          <div className="absolute inset-0 bg-gray-950/60 backdrop-blur-sm flex items-center justify-center z-20">
            <h2 className="text-6xl font-bold text-cyan-400 tracking-widest drop-shadow-[0_0_10px_rgba(6,182,212,0.8)] font-digital glitch-text" data-text="PAUSED">PAUSED</h2>
          </div>
        )}
      </div>
      
      <div className="mt-4 text-gray-500 font-mono text-xs">
        Press <kbd className="px-1 border border-gray-700 rounded">SPACE</kbd> to pause
      </div>
    </div>
  );
}
