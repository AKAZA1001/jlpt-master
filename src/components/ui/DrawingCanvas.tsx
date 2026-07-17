import { useRef, useState, useEffect } from 'react';
import { Trash2, Edit } from 'lucide-react';

interface DrawingCanvasProps {
  traceCharacter?: string;
}

export default function DrawingCanvas({ traceCharacter }: DrawingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [brushSize, setBrushSize] = useState(6);
  const [brushColor, setBrushColor] = useState('#7c3aed'); // Neon purple default

  // Setup canvas size and responsive scaling
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas dimensions matching its bounding container
    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      
      // Save current drawings (optional) before resizing
      const tempCanvas = document.createElement('canvas');
      tempCanvas.width = canvas.width;
      tempCanvas.height = canvas.height;
      const tempCtx = tempCanvas.getContext('2d');
      if (tempCtx) {
        tempCtx.drawImage(canvas, 0, 0);
      }

      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;

      // Restore drawing properties
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = brushColor;
      ctx.lineWidth = brushSize;

      // Draw saved content back
      ctx.drawImage(tempCanvas, 0, 0, canvas.width, canvas.height);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  // Update context when brush size or color changes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.lineWidth = brushSize;
    ctx.strokeStyle = brushColor;
  }, [brushSize, brushColor]);

  // Drawing event handlers
  const getCoordinates = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };

    const rect = canvas.getBoundingClientRect();
    
    // Support Touch Events
    if ('touches' in e) {
      if (e.touches.length === 0) return { x: 0, y: 0 };
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top,
      };
    } else {
      // Support Mouse Events
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    }
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault(); // Prevents screen scrolling on touch devices
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const coords = getCoordinates(e);
    ctx.beginPath();
    ctx.moveTo(coords.x, coords.y);
    setIsDrawing(true);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    e.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const coords = getCoordinates(e);
    ctx.lineTo(coords.x, coords.y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const brushOptions = [3, 6, 10, 16];
  const colorOptions = [
    { value: '#7c3aed', name: 'Purple' }, // theme colors
    { value: '#0d9488', name: 'Teal' },
    { value: '#3b82f6', name: 'Blue' },
    { value: '#0f172a', name: 'Dark' }
  ];

  return (
    <div className="canvas-container" style={{ width: '100%' }}>
      <div className="canvas-header">
        <Edit size={16} />
        <span>Writing Canvas (Draw Kanji here)</span>
      </div>

      <div className="canvas-board-wrapper">
        {traceCharacter && <div className="canvas-watermark">{traceCharacter}</div>}
        <canvas
          ref={canvasRef}
          className="drawing-canvas"
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
        />
      </div>

      <div className="canvas-toolbar">
        {/* Brush Sizes */}
        <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
          {brushOptions.map((size) => (
            <button
              key={size}
              onClick={() => setBrushSize(size)}
              className="btn btn-outline"
              style={{
                width: '32px',
                height: '32px',
                padding: 0,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderColor: brushSize === size ? 'var(--color-primary)' : 'var(--border-color)',
                backgroundColor: brushSize === size ? 'var(--color-primary-glow)' : 'transparent',
                color: brushSize === size ? 'var(--color-primary)' : 'var(--text-primary)',
              }}
            >
              <div 
                style={{ 
                  width: `${Math.min(size, 16)}px`, 
                  height: `${Math.min(size, 16)}px`, 
                  borderRadius: '50%', 
                  backgroundColor: 'currentColor' 
                }} 
              />
            </button>
          ))}
        </div>

        {/* Brush Colors */}
        <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
          {colorOptions.map((c) => (
            <button
              key={c.value}
              onClick={() => setBrushColor(c.value)}
              className="btn"
              style={{
                width: '24px',
                height: '24px',
                padding: 0,
                borderRadius: '50%',
                backgroundColor: c.value,
                border: brushColor === c.value ? '2px solid var(--text-primary)' : '1px solid var(--border-color)',
                cursor: 'pointer',
                transition: 'transform 0.1s',
                transform: brushColor === c.value ? 'scale(1.15)' : 'scale(1)'
              }}
              title={c.name}
              type="button"
            />
          ))}
        </div>

        {/* Clear Button */}
        <button 
          onClick={clearCanvas} 
          className="btn btn-danger btn-icon-only"
          title="Clear canvas"
          style={{ width: '36px', height: '36px', padding: 0 }}
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}
