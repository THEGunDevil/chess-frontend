"use client";
import { useEffect, useRef, useState } from "react";

export default function GameBoard() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const squareSize = 100;

  // Full starting chessboard
  const [board, setBoard] = useState<string[][]>([
    ["bR", "bN", "bB", "bQ", "bK", "bB", "bN", "bR"], // black back row
    ["bP","bP","bP","bP","bP","bP","bP","bP"],       // black pawns
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["wP","wP","wP","wP","wP","wP","wP","wP"],       // white pawns
    ["wR","wN","wB","wQ","wK","wB","wN","wR"],       // white back row
  ]);

  const pieceImages: Record<string, HTMLImageElement> = {};
  const [selected, setSelected] = useState<{row: number; col: number} | null>(null);

  // Mapping all pieces to SVG paths
  const pieces = [
    // White
    { name: "wP", src: "/white_pieces/straight/Chess_plt45.svg" },
    { name: "wR", src: "/white_pieces/straight/Chess_rlt45.svg" },
    { name: "wN", src: "/white_pieces/straight/Chess_nlt45.svg" },
    { name: "wB", src: "/white_pieces/straight/Chess_blt45.svg" },
    { name: "wQ", src: "/white_pieces/straight/Chess_qlt45.svg" },
    { name: "wK", src: "/white_pieces/straight/Chess_klt45.svg" },

    // Black
    { name: "bP", src: "/black_pieces/straight/Chess_pdt45.svg" },
    { name: "bR", src: "/black_pieces/straight/Chess_rdt45.svg" },
    { name: "bN", src: "/black_pieces/straight/Chess_ndt45.svg" },
    { name: "bB", src: "/black_pieces/straight/Chess_bdt45.svg" },
    { name: "bQ", src: "/black_pieces/straight/Chess_qdt45.svg" },
    { name: "bK", src: "/black_pieces/straight/Chess_kdt45.svg" },
  ];

  // Load images
  useEffect(() => {
    const promises = pieces.map(({ name, src }) => {
      return new Promise<void>((resolve) => {
        const img = new Image();
        img.src = src;
        img.onload = () => resolve();
        pieceImages[name] = img;
      });
    });

    Promise.all(promises).then(() => {
      drawBoard();
    });
  }, []);

  // Draw the board and pieces
  const drawBoard = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size
    canvas.width = squareSize * 8;
    canvas.height = squareSize * 8;

    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        ctx.fillStyle = (row + col) % 2 === 0 ? "#f0d9b5" : "#b58863";
        ctx.fillRect(col * squareSize, row * squareSize, squareSize, squareSize);

        // Highlight selected square
        if (selected && selected.row === row && selected.col === col) {
          ctx.fillStyle = "rgba(0,255,0,0.3)";
          ctx.fillRect(col * squareSize, row * squareSize, squareSize, squareSize);
        }

        const piece = board[row][col];
        if (!piece) continue;
        const img = pieceImages[piece];
        if (!img) continue;
        ctx.drawImage(img, col * squareSize, row * squareSize, squareSize, squareSize);
      }
    }
  };

  // Handle click
  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const col = Math.floor(x / squareSize);
    const row = Math.floor(y / squareSize);

    const piece = board[row][col];

    if (selected) {
      // Move piece
      const newBoard = board.map(r => [...r]);
      newBoard[row][col] = newBoard[selected.row][selected.col];
      newBoard[selected.row][selected.col] = "";
      setBoard(newBoard);
      setSelected(null);
    } else {
      if (piece) {
        setSelected({ row, col });
      }
    }
  };

  // Redraw when board or selection changes
  useEffect(() => {
    drawBoard();
  }, [board, selected]);

  return (
    <main className="flex justify-center items-center h-screen">
      <canvas ref={canvasRef} className="border" onClick={handleClick} />
    </main>
  );
}
