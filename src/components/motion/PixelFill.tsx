"use client";

import { useEffect, useRef } from "react";

type Options = {
  color: string;
  cellSize: number;
  enterMs: number;
  leaveMs: number;
};

type Cell = {
  column: number;
  row: number;
  jitter: number;
  stepOffset: number;
  value: number;
  from: number;
  to: number;
  start: number;
  duration: number;
};

const OPACITY_STEPS = 4;

function noise(column: number, row: number, salt: number) {
  const value = Math.sin(column * 127.1 + row * 311.7 + salt * 74.7) * 43758.5453;
  return value - Math.floor(value);
}

function makeCell(column: number, row: number, previous?: Cell): Cell {
  const state = previous ?? { value: 0, from: 0, to: 0, start: 0, duration: 1 };
  return {
    ...state,
    column,
    row,
    jitter: noise(column, row, 1),
    stepOffset: noise(column, row, 2),
  };
}

function startPixelFill(context: CanvasRenderingContext2D, host: HTMLElement, options: Options) {
  const canvas = context.canvas;
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const size = options.cellSize;
  let width = 0;
  let height = 0;
  let columns = 0;
  let rows = 0;
  let pixelRatio = 1;
  let cells: Cell[] = [];
  let frameId = 0;
  let hovered = false;
  let focused = false;
  let filled = false;

  function resize() {
    const bounds = host.getBoundingClientRect();
    pixelRatio = Math.min(2, window.devicePixelRatio || 1);
    width = bounds.width;
    height = bounds.height;

    const canvasWidth = Math.max(1, Math.round(width * pixelRatio));
    const canvasHeight = Math.max(1, Math.round(height * pixelRatio));
    if (canvas.width !== canvasWidth || canvas.height !== canvasHeight) {
      canvas.width = canvasWidth;
      canvas.height = canvasHeight;
    }

    const nextColumns = Math.ceil(width / size);
    const nextRows = Math.ceil(height / size);
    if (nextColumns === columns && nextRows === rows) return;

    const previousCells = cells;
    const previousColumns = columns;
    const previousRows = rows;
    columns = nextColumns;
    rows = nextRows;
    cells = [];
    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        const nearest = previousCells.length
          ? previousCells[Math.min(row, previousRows - 1) * previousColumns + Math.min(column, previousColumns - 1)]
          : undefined;
        cells.push(makeCell(column, row, nearest));
      }
    }
  }

  function retarget() {
    const shouldFill = hovered || focused;
    if (shouldFill === filled && cells.length) return;
    filled = shouldFill;
    if (!width) resize();

    const now = performance.now();
    const total = filled ? options.enterMs : options.leaveMs;
    const cellDuration = reducedMotion ? 160 : total * 0.38;
    const spread = reducedMotion ? 0 : total - cellDuration;

    for (const cell of cells) {
      const horizontalPosition = (cell.column + 0.5) / columns;
      cell.from = cell.value;
      cell.to = filled ? 1 : 0;
      cell.start = now + (horizontalPosition * 0.72 + cell.jitter * 0.28) * spread;
      cell.duration = Math.max(1, cellDuration * Math.abs(cell.to - cell.from));
    }
    if (!frameId) frameId = requestAnimationFrame(frame);
  }

  function steppedOpacity(cell: Cell) {
    if (reducedMotion) return cell.value;
    return Math.min(1, Math.floor(cell.value * OPACITY_STEPS + cell.stepOffset) / OPACITY_STEPS);
  }

  function snap(position: number) {
    return Math.round(position * pixelRatio) / pixelRatio;
  }

  function paint(now: number) {
    let animating = false;
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    context.clearRect(0, 0, width, height);
    context.fillStyle = options.color;

    for (const cell of cells) {
      const progress = Math.min(1, Math.max(0, (now - cell.start) / cell.duration));
      cell.value = cell.from + (cell.to - cell.from) * progress;
      if (progress < 1) animating = true;

      const opacity = steppedOpacity(cell);
      if (opacity <= 0) continue;

      const left = snap(cell.column * size);
      const right = snap((cell.column + 1) * size);
      const top = snap(cell.row * size);
      const bottom = snap((cell.row + 1) * size);
      context.globalAlpha = opacity;
      context.fillRect(left, top, right - left, bottom - top);
    }

    context.globalAlpha = 1;
    return animating;
  }

  function frame(now: number) {
    frameId = 0;
    if (paint(now)) frameId = requestAnimationFrame(frame);
  }

  function onEnter() {
    hovered = true;
    resize();
    retarget();
  }

  function onLeave() {
    hovered = false;
    retarget();
  }

  function onFocus() {
    if (!host.matches(":focus-visible")) return;
    focused = true;
    resize();
    retarget();
  }

  function onBlur() {
    focused = false;
    retarget();
  }

  const resizeObserver = new ResizeObserver(() => {
    if (!width) return;
    resize();
    paint(performance.now());
  });

  host.addEventListener("pointerenter", onEnter);
  host.addEventListener("pointerleave", onLeave);
  host.addEventListener("focus", onFocus);
  host.addEventListener("blur", onBlur);
  resizeObserver.observe(host);

  return () => {
    host.removeEventListener("pointerenter", onEnter);
    host.removeEventListener("pointerleave", onLeave);
    host.removeEventListener("focus", onFocus);
    host.removeEventListener("blur", onBlur);
    resizeObserver.disconnect();
    cancelAnimationFrame(frameId);
  };
}

type Props = Partial<Options>;

export function PixelFill({ color = "white", cellSize = 22, enterMs = 560, leaveMs = 440 }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    if (!host || !context) return;
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    return startPixelFill(context, host, { color, cellSize, enterMs, leaveMs });
  }, [color, cellSize, enterMs, leaveMs]);

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0 -z-10 size-full" />;
}
