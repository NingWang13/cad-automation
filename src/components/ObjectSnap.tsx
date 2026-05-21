import { useCallback } from 'react'
import { Point, SnapPoint, SnapMode, CADShape } from '../types/canvas'
import { theme } from '../theme'

const SNAP_RADIUS = 12
const SNAP_DISPLAY_RADIUS = 8

interface ObjectSnapProps {
  shapes: CADShape[]
  snapModes: SnapMode[]
  snapEnabled: boolean
  gridSize: number
  gridEnabled: boolean
  orthoEnabled: boolean
  drawStart: Point | null
}

export function useObjectSnap({
  shapes,
  snapModes,
  snapEnabled,
  gridSize,
  gridEnabled,
  orthoEnabled,
  drawStart,
}: ObjectSnapProps) {
  const findSnapPoint = useCallback(
    (mousePoint: Point): { point: Point; snapType: SnapMode; parentId?: string } | null => {
      if (!snapEnabled || snapModes.length === 0) {
        if (gridEnabled) {
          return {
            point: {
              x: Math.round(mousePoint.x / gridSize) * gridSize,
              y: Math.round(mousePoint.y / gridSize) * gridSize,
            },
            snapType: 'grid',
          }
        }
        return null
      }

      let closest: { point: Point; snapType: SnapMode; parentId?: string; dist: number } | null = null

      for (const shape of shapes) {
        if (shape.type === 'line' || shape.type === 'polyline') {
          for (let i = 0; i < shape.points.length; i++) {
            const p = shape.points[i]
            const dist = Math.sqrt(
              Math.pow(mousePoint.x - p.x, 2) + Math.pow(mousePoint.y - p.y, 2)
            )

            if (dist <= SNAP_RADIUS) {
              if (i === 0 || i === shape.points.length - 1) {
                if (snapModes.includes('endpoint') && (!closest || dist < closest.dist)) {
                  closest = { point: p, snapType: 'endpoint', parentId: shape.id, dist }
                }
              }
              if (snapModes.includes('nearest') && (!closest || dist < closest.dist)) {
                closest = { point: p, snapType: 'nearest', parentId: shape.id, dist }
              }
            }

            if (i < shape.points.length - 1) {
              const p2 = shape.points[i + 1]
              const mid = {
                x: (p.x + p2.x) / 2,
                y: (p.y + p2.y) / 2,
              }
              const midDist = Math.sqrt(
                Math.pow(mousePoint.x - mid.x, 2) + Math.pow(mousePoint.y - mid.y, 2)
              )
              if (midDist <= SNAP_RADIUS && snapModes.includes('midpoint') && (!closest || midDist < closest.dist)) {
                closest = { point: mid, snapType: 'midpoint', parentId: shape.id, dist: midDist }
              }
            }
          }

          for (let i = 0; i < shape.points.length - 1; i++) {
            const p1 = shape.points[i]
            const p2 = shape.points[i + 1]
            const perpPoint = getPerpendicularPoint(mousePoint, p1, p2)
            if (perpPoint) {
              const dist = Math.sqrt(
                Math.pow(mousePoint.x - perpPoint.x, 2) + Math.pow(mousePoint.y - perpPoint.y, 2)
              )
              if (dist <= SNAP_RADIUS && snapModes.includes('perpendicular') && (!closest || dist < closest.dist)) {
                closest = { point: perpPoint, snapType: 'perpendicular', parentId: shape.id, dist }
              }
            }
          }
        }

        if (shape.type === 'circle' || shape.type === 'ellipse') {
          const center = shape.points[0]
          const radius = shape.properties.radius || 0

          const centerDist = Math.sqrt(
            Math.pow(mousePoint.x - center.x, 2) + Math.pow(mousePoint.y - center.y, 2)
          )
          if (centerDist <= SNAP_RADIUS && snapModes.includes('center') && (!closest || centerDist < closest.dist)) {
            closest = { point: center, snapType: 'center', parentId: shape.id, dist: centerDist }
          }

          if (radius > 0) {
            const angle = Math.atan2(mousePoint.y - center.y, mousePoint.x - center.x)
            const circumferencePoint = {
              x: center.x + radius * Math.cos(angle),
              y: center.y + radius * Math.sin(angle),
            }
            const circDist = Math.sqrt(
              Math.pow(mousePoint.x - circumferencePoint.x, 2) +
              Math.pow(mousePoint.y - circumferencePoint.y, 2)
            )
            if (circDist <= SNAP_RADIUS && snapModes.includes('nearest') && (!closest || circDist < closest.dist)) {
              closest = { point: circumferencePoint, snapType: 'nearest', parentId: shape.id, dist: circDist }
            }

            const quadrants = [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2]
            for (const qAngle of quadrants) {
              const qPoint = {
                x: center.x + radius * Math.cos(qAngle),
                y: center.y + radius * Math.sin(qAngle),
              }
              const qDist = Math.sqrt(
                Math.pow(mousePoint.x - qPoint.x, 2) + Math.pow(mousePoint.y - qPoint.y, 2)
              )
              if (qDist <= SNAP_RADIUS && snapModes.includes('quadrant') && (!closest || qDist < closest.dist)) {
                closest = { point: qPoint, snapType: 'quadrant', parentId: shape.id, dist: qDist }
              }
            }
          }
        }

        if (shape.type === 'rectangle') {
          if (shape.points.length >= 2) {
            const [p1, p2] = shape.points
            const corners = [
              p1,
              { x: p2.x, y: p1.y },
              p2,
              { x: p1.x, y: p2.y },
            ]
            const center = {
              x: (p1.x + p2.x) / 2,
              y: (p1.y + p2.y) / 2,
            }

            for (const corner of corners) {
              const dist = Math.sqrt(
                Math.pow(mousePoint.x - corner.x, 2) + Math.pow(mousePoint.y - corner.y, 2)
              )
              if (dist <= SNAP_RADIUS && snapModes.includes('endpoint') && (!closest || dist < closest.dist)) {
                closest = { point: corner, snapType: 'endpoint', parentId: shape.id, dist }
              }
            }

            const centerDist = Math.sqrt(
              Math.pow(mousePoint.x - center.x, 2) + Math.pow(mousePoint.y - center.y, 2)
            )
            if (centerDist <= SNAP_RADIUS && snapModes.includes('center') && (!closest || centerDist < closest.dist)) {
              closest = { point: center, snapType: 'center', parentId: shape.id, dist: centerDist }
            }
          }
        }
      }

      if (closest) {
        return { point: closest.point, snapType: closest.snapType, parentId: closest.parentId }
      }

      if (gridEnabled) {
        return {
          point: {
            x: Math.round(mousePoint.x / gridSize) * gridSize,
            y: Math.round(mousePoint.y / gridSize) * gridSize,
          },
          snapType: 'grid',
        }
      }

      return null
    },
    [shapes, snapModes, snapEnabled, gridSize, gridEnabled]
  )

  const applyOrtho = useCallback(
    (point: Point): Point => {
      if (!orthoEnabled || !drawStart) return point

      const dx = Math.abs(point.x - drawStart.x)
      const dy = Math.abs(point.y - drawStart.y)
      if (dx > dy) {
        return { x: point.x, y: drawStart.y }
      }
      return { x: drawStart.x, y: point.y }
    },
    [orthoEnabled, drawStart]
  )

  return { findSnapPoint, applyOrtho }
}

function getPerpendicularPoint(mouse: Point, lineStart: Point, lineEnd: Point): Point | null {
  const dx = lineEnd.x - lineStart.x
  const dy = lineEnd.y - lineStart.y
  const lengthSq = dx * dx + dy * dy

  if (lengthSq === 0) return null

  let t = ((mouse.x - lineStart.x) * dx + (mouse.y - lineStart.y) * dy) / lengthSq
  t = Math.max(0, Math.min(1, t))

  return {
    x: lineStart.x + t * dx,
    y: lineStart.y + t * dy,
  }
}

export function SnapIndicator({
  snapPoint,
}: {
  snapPoint: { point: Point; snapType: SnapMode } | null
}) {
  if (!snapPoint) return null

  const snapColors: Record<SnapMode, string> = {
    endpoint: '#22c55e',
    midpoint: '#3b82f6',
    center: '#f59e0b',
    intersection: '#ef4444',
    quadrant: '#a855f7',
    tangent: '#ec4899',
    perpendicular: '#14b8a6',
    nearest: '#6b7280',
    grid: '#9896a8',
  }

  const snapIcons: Record<SnapMode, string> = {
    endpoint: '□',
    midpoint: '△',
    center: '○',
    intersection: '×',
    quadrant: '◇',
    tangent: '∠',
    perpendicular: '⊥',
    nearest: '●',
    grid: '+',
  }

  const color = snapColors[snapPoint.snapType] || snapColors.nearest
  const icon = snapIcons[snapPoint.snapType] || ''

  return (
    <div
      className="snap-indicator"
      style={{
        position: 'fixed',
        left: 0,
        top: 0,
        pointerEvents: 'none',
        zIndex: 260,
      }}
    >
      <div className="snap-marker" style={{ borderColor: color }}>
        <span className="snap-icon" style={{ color }}>
          {icon}
        </span>
      </div>
      <div className="snap-tooltip" style={{ borderColor: color }}>
        <span className="snap-type" style={{ color }}>
          {getSnapLabel(snapPoint.snapType)}
        </span>
      </div>

      <style>{`
        .snap-marker {
          position: absolute;
          width: ${SNAP_DISPLAY_RADIUS * 2}px;
          height: ${SNAP_DISPLAY_RADIUS * 2}px;
          border: 2px solid;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transform: translate(-50%, -50%);
          background: rgba(0, 0, 0, 0.3);
        }

        .snap-icon {
          font-size: 10px;
          font-weight: bold;
        }

        .snap-tooltip {
          position: absolute;
          top: ${SNAP_DISPLAY_RADIUS + 8}px;
          left: 50%;
          transform: translateX(-50%);
          background: ${theme.colors.bgSecondary};
          border: 1px solid;
          border-radius: ${theme.borderRadius.sm};
          padding: 1px ${theme.spacing.xs};
          white-space: nowrap;
        }

        .snap-type {
          font-family: ${theme.fonts.mono};
          font-size: 9px;
          font-weight: 600;
        }
      `}</style>
    </div>
  )
}

function getSnapLabel(mode: SnapMode): string {
  const labels: Record<SnapMode, string> = {
    endpoint: '端点',
    midpoint: '中点',
    center: '圆心',
    intersection: '交点',
    quadrant: '象限点',
    tangent: '切点',
    perpendicular: '垂足',
    nearest: '最近点',
    grid: '栅格',
  }
  return labels[mode] || mode
}
