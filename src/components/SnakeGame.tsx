/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GRID_SIZE, GAME_SPEED } from '../constants';
import { Zap, RotateCcw, Play } from 'lucide-react';

interface Point {
  x: number;
  y: number;
}

interface SnakeGameProps {
  onScoreChange: (score: number) => void;
}

export default function SnakeGame({ onScoreChange }: SnakeGameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Point>({ x: 0, y: -1 });
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood(generateFood([{ x: 10, y: 10 }]));
    setDirection({ x: 0, y: -1 });
    setIsGameOver(false);
    setIsPaused(true);
    setScore(0);
    onScoreChange(0);
  };

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake(prevSnake => {
      const newHead = {
        x: (prevSnake[0].x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (prevSnake[0].y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      // Check collision with self
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        if (score > highScore) setHighScore(score);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check if food eaten
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => {
          const next = s + 10;
          onScoreChange(next);
          return next;
        });
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, score, highScore, onScoreChange, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y !== 1) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y !== -1) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x !== 1) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x !== -1) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          if (!isGameOver) setIsPaused(p => !p);
          else resetGame();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction, isGameOver]);

  useEffect(() => {
    gameLoopRef.current = setInterval(moveSnake, GAME_SPEED);
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
  }, [moveSnake]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = canvas.width / GRID_SIZE;

    // Clear background
    ctx.fillStyle = '#050505';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Static Noise
    for (let i = 0; i < 100; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.random() * 0.05})`;
        ctx.fillRect(x, y, 1, 1);
    }

    // Grid lines (harsh)
    ctx.strokeStyle = 'rgba(255, 0, 255, 0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
        ctx.beginPath();
        ctx.moveTo(i * size, 0);
        ctx.lineTo(i * size, canvas.height);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i * size);
        ctx.lineTo(canvas.width, i * size);
        ctx.stroke();
    }

    // Draw snake
    snake.forEach((segment, i) => {
      const isHead = i === 0;
      ctx.fillStyle = isHead ? '#00f2ff' : 'rgba(0, 242, 255, 0.6)';
      
      // Industrial squares
      ctx.fillRect(segment.x * size + 1, segment.y * size + 1, size - 2, size - 2);
      
      if (isHead) {
          ctx.strokeStyle = '#fff';
          ctx.lineWidth = 1;
          ctx.strokeRect(segment.x * size + 3, segment.y * size + 3, size - 6, size - 6);
      }
    });

    // Draw food
    ctx.fillStyle = '#ff00ff';
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#ff00ff';
    ctx.beginPath();
    ctx.rect(food.x * size + size / 4, food.y * size + size / 4, size / 2, size / 2);
    ctx.fill();

    // Reset shadow
    ctx.shadowBlur = 0;
  }, [snake, food]);

  return (
    <div id="game-container" className="relative">
      <div className="absolute -top-10 left-0 right-0 flex justify-between items-center px-2">
        <div className="flex items-center gap-2">
            <Zap className="w-3 h-3 text-cyan-400" />
            <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest">
                RECORD: {highScore}
            </span>
        </div>
      </div>

      <div className="relative p-2 bg-black border-2 border-cyan-400 shadow-[8px_8px_0_rgba(0,242,255,0.2)]">
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="bg-black cursor-none"
        />

        <AnimatePresence>
          {(isPaused || isGameOver) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-10 flex flex-col items-center justify-center backdrop-blur-md bg-black/80 p-6"
            >
              {isGameOver ? (
                <div className="text-center">
                    <h2 className="text-5xl font-black text-magenta-glow mb-4 glitch-text" data-text="TERMINATED">
                        TERMINATED
                    </h2>
                    <p className="text-white/60 mb-8 font-mono text-xs uppercase tracking-widest border-y border-white/10 py-2">
                        FINAL_SCORE: {score.toString().padStart(6, '0')}
                    </p>
                    <button
                        onClick={resetGame}
                        className="flex items-center gap-3 px-8 py-4 bg-magenta-glow text-black font-bold uppercase text-xs tracking-[0.2em] shadow-[4px_4px_0_white] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
                    >
                        <RotateCcw className="w-4 h-4" /> REBOOT_SYS
                    </button>
                    <p className="mt-6 text-[8px] text-white/30 uppercase tracking-[0.5em]">KEY://SPACE_TO_CONTINUE</p>
                </div>
              ) : (
                <div className="text-center">
                    <button
                        onClick={() => setIsPaused(false)}
                        className="w-16 h-16 flex items-center justify-center bg-cyan-400 text-black shadow-[4px_4px_0_white] hover:scale-105 transition-transform"
                    >
                        <Play className="w-8 h-8 fill-current ml-1" />
                    </button>
                    <p className="mt-8 text-cyan-400 font-mono text-[10px] uppercase tracking-[0.5em] glitch-text" data-text="READY_PLAYER_01">
                        READY_PLAYER_01
                    </p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-8 flex flex-col items-center gap-4">
        <div className="flex gap-4">
            <div className="px-3 py-2 border border-white/20 text-white/40 text-[9px] font-mono flex items-center gap-2">
                <span className="text-white uppercase">[Arrows]</span> Navigation
            </div>
            <div className="px-3 py-2 border border-white/20 text-white/40 text-[9px] font-mono flex items-center gap-2">
                <span className="text-white uppercase">[Space]</span> Execute / Break
            </div>
        </div>
      </div>
    </div>
  );
}
