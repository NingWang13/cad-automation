import { useState, useCallback, useEffect } from 'react'
import { theme } from '../theme'

interface Toast {
  id: string
  message: string
  type: 'success' | 'error' | 'warning' | 'info'
  duration?: number
}

const toasts: Toast[] = []
let listeners: (() => void)[] = []

function notify(toast: Omit<Toast, 'id'>): string {
  const id = `toast_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
  toasts.push({ ...toast, id })
  listeners.forEach((fn) => fn())
  return id
}

export function showToast(message: string, type: Toast['type'] = 'info', duration = 3000): string {
  return notify({ message, type, duration })
}

export function showSuccess(message: string, duration = 3000): string {
  return notify({ message, type: 'success', duration })
}

export function showError(message: string, duration = 5000): string {
  return notify({ message, type: 'error', duration })
}

export function showWarning(message: string, duration = 4000): string {
  return notify({ message, type: 'warning', duration })
}

export function dismissToast(id: string): void {
  const index = toasts.findIndex((t) => t.id === id)
  if (index !== -1) {
    toasts.splice(index, 1)
    listeners.forEach((fn) => fn())
  }
}

export function ToastContainer() {
  const [items, setItems] = useState<Toast[]>([])

  useEffect(() => {
    const listener = () => {
      setItems([...toasts])
    }
    listeners.push(listener)

    return () => {
      listeners = listeners.filter((l) => l !== listener)
    }
  }, [])

  useEffect(() => {
    const timers = items
      .filter((t) => t.duration && t.duration > 0)
      .map((t) =>
        setTimeout(() => {
          dismissToast(t.id)
        }, t.duration)
      )

    return () => timers.forEach(clearTimeout)
  }, [items])

  const handleDismiss = useCallback((id: string) => {
    dismissToast(id)
  }, [])

  if (items.length === 0) return null

  return (
    <div className="toast-container">
      {items.map((toast) => (
        <div
          key={toast.id}
          className={`toast toast-${toast.type}`}
          onClick={() => handleDismiss(toast.id)}
        >
          <span className="toast-icon">
            {toast.type === 'success' && '✓'}
            {toast.type === 'error' && '✕'}
            {toast.type === 'warning' && '⚠'}
            {toast.type === 'info' && 'ℹ'}
          </span>
          <span className="toast-message">{toast.message}</span>
          <button className="toast-close" onClick={() => handleDismiss(toast.id)}>
            ×
          </button>
        </div>
      ))}

      <style>{`
        .toast-container {
          position: fixed;
          top: 60px;
          right: ${theme.spacing.lg};
          z-index: 10001;
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.sm};
          max-width: 360px;
        }

        .toast {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          background: ${theme.colors.bgSecondary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.md};
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          cursor: pointer;
          animation: slideIn 0.2s ease;
          min-width: 240px;
        }

        .toast-success {
          border-left: 3px solid ${theme.colors.success};
        }

        .toast-error {
          border-left: 3px solid ${theme.colors.error};
        }

        .toast-warning {
          border-left: 3px solid ${theme.colors.warning};
        }

        .toast-info {
          border-left: 3px solid ${theme.colors.accent};
        }

        .toast-icon {
          font-size: 14px;
          flex-shrink: 0;
        }

        .toast-success .toast-icon { color: ${theme.colors.success}; }
        .toast-error .toast-icon { color: ${theme.colors.error}; }
        .toast-warning .toast-icon { color: ${theme.colors.warning}; }
        .toast-info .toast-icon { color: ${theme.colors.accent}; }

        .toast-message {
          flex: 1;
          font-size: 12px;
          color: ${theme.colors.textPrimary};
          line-height: 1.4;
        }

        .toast-close {
          width: 20px;
          height: 20px;
          border: none;
          background: transparent;
          color: ${theme.colors.textMuted};
          font-size: 14px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: ${theme.borderRadius.sm};
          flex-shrink: 0;
          opacity: 0;
          transition: all ${theme.transitions.fast};
        }

        .toast:hover .toast-close {
          opacity: 1;
        }

        .toast-close:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  )
}
