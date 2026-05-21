import { useRef, useEffect, useState } from 'react'
import { Point } from '../types/canvas'
import { theme } from '../theme'

interface DynamicInputProps {
  position: Point | null
  drawStart: Point | null
  currentPoint: Point | null
  isDrawing: boolean
  activeTool: string
  gridSize: number
  gridEnabled: boolean
  orthoEnabled: boolean
  screenPosition?: { x: number; y: number }
}

export function DynamicInput({
  position,
  drawStart,
  currentPoint,
  isDrawing,
  activeTool,
  gridSize,
  gridEnabled,
  orthoEnabled,
  screenPosition,
}: DynamicInputProps) {
  const [displayPos, setDisplayPos] = useState<{ x: number; y: number } | null>(null)

  useEffect(() => {
    if (screenPosition) {
      setDisplayPos(screenPosition)
    }
  }, [screenPosition])

  if (!position && !currentPoint) return null

  const displayPoint = currentPoint || position
  if (!displayPoint) return null

  let snappedX = displayPoint.x
  let snappedY = displayPoint.y

  if (gridEnabled) {
    snappedX = Math.round(displayPoint.x / gridSize) * gridSize
    snappedY = Math.round(displayPoint.y / gridSize) * gridSize
  }

  let distance = 0
  let angle = 0
  if (drawStart && currentPoint) {
    const dx = currentPoint.x - drawStart.x
    const dy = currentPoint.y - drawStart.y
    distance = Math.sqrt(dx * dx + dy * dy)
    angle = (Math.atan2(dy, dx) * 180) / Math.PI
  }

  const style: React.CSSProperties = {
    position: 'fixed',
    left: screenPosition ? screenPosition.x + 15 : 0,
    top: screenPosition ? screenPosition.y - 30 : 0,
    pointerEvents: 'none',
    zIndex: 250,
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  }

  return (
    <div className="dynamic-input" style={style}>
      <div className="dynamic-coords">
        <span className="coord-label">X</span>
        <span className="coord-value">{snappedX.toFixed(2)}</span>
        <span className="coord-sep">,</span>
        <span className="coord-label">Y</span>
        <span className="coord-value">{snappedY.toFixed(2)}</span>
      </div>

      {isDrawing && distance > 0 && (
        <div className="dynamic-measure">
          <span className="measure-value">{distance.toFixed(2)}</span>
          <span className="measure-unit">mm</span>
          {orthoEnabled && (
            <>
              <span className="measure-sep">&lt;</span>
              <span className="measure-angle">{angle.toFixed(1)}°</span>
            </>
          )}
        </div>
      )}

      <style>{`
        .dynamic-input {
          background: ${theme.colors.bgSecondary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          padding: 3px ${theme.spacing.sm};
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
          font-family: ${theme.fonts.mono};
          font-size: 11px;
          white-space: nowrap;
        }

        .dynamic-coords {
          display: flex;
          align-items: center;
          gap: 2px;
        }

        .coord-label {
          color: ${theme.colors.textMuted};
          font-size: 9px;
        }

        .coord-value {
          color: ${theme.colors.accent};
          font-weight: 600;
        }

        .coord-sep {
          color: ${theme.colors.textDisabled};
        }

        .dynamic-measure {
          display: flex;
          align-items: center;
          gap: 2px;
          margin-left: ${theme.spacing.sm};
          padding-left: ${theme.spacing.sm};
          border-left: 1px solid ${theme.colors.border};
        }

        .measure-value {
          color: ${theme.colors.textPrimary};
          font-weight: 600;
        }

        .measure-unit {
          color: ${theme.colors.textMuted};
          font-size: 9px;
        }

        .measure-sep {
          color: ${theme.colors.textDisabled};
          margin-left: 2px;
        }

        .measure-angle {
          color: ${theme.colors.warning};
          font-weight: 500;
        }
      `}</style>
    </div>
  )
}
