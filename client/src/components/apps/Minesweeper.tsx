import React, { useState, useEffect, useCallback } from 'react';

type Cell = {
  isMine: boolean;
  isRevealed: boolean;
  isFlagged: boolean;
  neighborCount: number;
};

const ROWS = 10;
const COLS = 10;
const MINES = 10;

const Minesweeper: React.FC = () => {
  const [grid, setGrid] = useState<Cell[][]>([]);
  const [gameOver, setGameOver] = useState(false);
  const [win, setWin] = useState(false);
  const [mineCount, setMineCount] = useState(MINES);

  const initGrid = useCallback(() => {
    const newGrid: Cell[][] = Array(ROWS).fill(null).map(() =>
      Array(COLS).fill(null).map(() => ({
        isMine: false,
        isRevealed: false,
        isFlagged: false,
        neighborCount: 0,
      }))
    );

    let minesPlaced = 0;
    while (minesPlaced < MINES) {
      const r = Math.floor(Math.random() * ROWS);
      const c = Math.floor(Math.random() * COLS);
      if (!newGrid[r][c].isMine) {
        newGrid[r][c].isMine = true;
        minesPlaced++;
      }
    }

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (!newGrid[r][c].isMine) {
          let count = 0;
          for (let i = -1; i <= 1; i++) {
            for (let j = -1; j <= 1; j++) {
              if (r + i >= 0 && r + i < ROWS && c + j >= 0 && c + j < COLS) {
                if (newGrid[r + i][c + j].isMine) count++;
              }
            }
          }
          newGrid[r][c].neighborCount = count;
        }
      }
    }

    setGrid(newGrid);
    setGameOver(false);
    setWin(false);
    setMineCount(MINES);
  }, []);

  useEffect(() => {
    initGrid();
  }, [initGrid]);

  const revealCell = (r: number, c: number) => {
    if (gameOver || win || grid[r][c].isRevealed || grid[r][c].isFlagged) return;

    const newGrid = [...grid.map(row => [...row])];
    
    if (newGrid[r][c].isMine) {
      setGameOver(true);
      // Reveal all mines
      newGrid.forEach(row => row.forEach(cell => {
        if (cell.isMine) cell.isRevealed = true;
      }));
    } else {
      const revealRecursive = (row: number, col: number) => {
        if (row < 0 || row >= ROWS || col < 0 || col >= COLS || newGrid[row][col].isRevealed || newGrid[row][col].isFlagged) return;
        newGrid[row][col].isRevealed = true;
        if (newGrid[row][col].neighborCount === 0) {
          for (let i = -1; i <= 1; i++) {
            for (let j = -1; j <= 1; j++) {
              revealRecursive(row + i, col + j);
            }
          }
        }
      };
      revealRecursive(r, c);
    }

    setGrid(newGrid);
    checkWin(newGrid);
  };

  const toggleFlag = (e: React.MouseEvent, r: number, c: number) => {
    e.preventDefault();
    if (gameOver || win || grid[r][c].isRevealed) return;

    const newGrid = [...grid.map(row => [...row])];
    newGrid[r][c].isFlagged = !newGrid[r][c].isFlagged;
    setGrid(newGrid);
    setMineCount(MINES - newGrid.flat().filter(cell => cell.isFlagged).length);
  };

  const checkWin = (currentGrid: Cell[][]) => {
    const revealedCount = currentGrid.flat().filter(cell => cell.isRevealed).length;
    if (revealedCount === ROWS * COLS - MINES) {
      setWin(true);
    }
  };

  return (
    <div className="flex flex-col items-center bg-[#c0c0c0] p-4 border-2 border-white shadow-[2px_2px_0_0_#808080]">
      <div className="flex justify-between w-full mb-4 bg-black p-2 text-red-600 font-mono text-2xl border-inset border-2 border-[#808080]">
        <div className="w-12 text-center">{mineCount.toString().padStart(3, '0')}</div>
        <button 
          onClick={initGrid}
          className="bg-[#c0c0c0] border-2 border-white shadow-[1px_1px_0_0_#808080] p-1 active:shadow-inner"
        >
          {gameOver ? '☹️' : win ? '😎' : '🙂'}
        </button>
        <div className="w-12 text-center">000</div>
      </div>
      <div className="grid grid-cols-10 border-2 border-[#808080]">
        {grid.map((row, r) => row.map((cell, c) => (
          <div
            key={`${r}-${c}`}
            onClick={() => revealCell(r, c)}
            onContextMenu={(e) => toggleFlag(e, r, c)}
            className={`
              w-6 h-6 flex items-center justify-center text-xs font-bold border
              ${cell.isRevealed 
                ? 'bg-[#c0c0c0] border-[#808080]' 
                : 'bg-[#c0c0c0] border-white border-t-2 border-l-2 shadow-[1px_1px_0_0_#808080]'}
            `}
          >
            {cell.isRevealed && cell.isMine && '💣'}
            {cell.isRevealed && !cell.isMine && cell.neighborCount > 0 && (
              <span className={`
                ${cell.neighborCount === 1 ? 'text-blue-700' : ''}
                ${cell.neighborCount === 2 ? 'text-green-700' : ''}
                ${cell.neighborCount === 3 ? 'text-red-700' : ''}
                ${cell.neighborCount > 3 ? 'text-purple-900' : ''}
              `}>
                {cell.neighborCount}
              </span>
            )}
            {!cell.isRevealed && cell.isFlagged && '🚩'}
          </div>
        )))}
      </div>
    </div>
  );
};

export default Minesweeper;
