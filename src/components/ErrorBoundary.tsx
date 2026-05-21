import { Component, type ErrorInfo, type ReactNode } from 'react'
import { track } from '../utils/analytics'
import { theme } from '../theme'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
  errorInfo: ErrorInfo | null
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false, error: null, errorInfo: null }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error, errorInfo: null }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    this.setState({ error, errorInfo })
    track('error', {
      source: 'error_boundary',
      message: error.message,
      stack: error.stack,
      componentStack: errorInfo.componentStack,
    })
    console.error('应用错误:', error, errorInfo)
  }

  handleReset = (): void => {
    this.setState({ hasError: false, error: null, errorInfo: null })
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <div className="error-icon">⚠</div>
          <h2 className="error-title">出现了一些问题</h2>
          <p className="error-message">
            应用遇到了一个意外错误。你的绘图数据已自动保存在本地。
          </p>
          {this.state.error && (
            <details className="error-details">
              <summary>错误详情</summary>
              <pre className="error-stack">{this.state.error.message}</pre>
            </details>
          )}
          <div className="error-actions">
            <button className="error-btn primary" onClick={this.handleReset}>
              重新加载
            </button>
            <button
              className="error-btn secondary"
              onClick={() => window.location.reload()}
            >
              刷新页面
            </button>
          </div>
          <style>{`
            .error-boundary {
              position: fixed;
              inset: 0;
              background: ${theme.colors.bgPrimary};
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              padding: ${theme.spacing.xl};
              z-index: 10000;
            }

            .error-icon {
              font-size: 48px;
              margin-bottom: ${theme.spacing.lg};
            }

            .error-title {
              font-size: 20px;
              font-weight: 600;
              color: ${theme.colors.textPrimary};
              margin-bottom: ${theme.spacing.md};
            }

            .error-message {
              font-size: 14px;
              color: ${theme.colors.textSecondary};
              text-align: center;
              max-width: 400px;
              margin-bottom: ${theme.spacing.lg};
              line-height: 1.6;
            }

            .error-details {
              width: 100%;
              max-width: 500px;
              margin-bottom: ${theme.spacing.lg};
              padding: ${theme.spacing.md};
              background: ${theme.colors.bgTertiary};
              border: 1px solid ${theme.colors.border};
              border-radius: ${theme.borderRadius.md};
            }

            .error-details summary {
              cursor: pointer;
              font-size: 12px;
              color: ${theme.colors.textMuted};
              margin-bottom: ${theme.spacing.sm};
            }

            .error-stack {
              font-family: ${theme.fonts.mono};
              font-size: 11px;
              color: ${theme.colors.error};
              white-space: pre-wrap;
              word-break: break-all;
              max-height: 200px;
              overflow-y: auto;
            }

            .error-actions {
              display: flex;
              gap: ${theme.spacing.md};
            }

            .error-btn {
              padding: ${theme.spacing.sm} ${theme.spacing.lg};
              border-radius: ${theme.borderRadius.md};
              font-size: 13px;
              font-weight: 500;
              cursor: pointer;
              border: 1px solid ${theme.colors.border};
              transition: all ${theme.transitions.fast};
            }

            .error-btn.primary {
              background: ${theme.colors.accent};
              color: ${theme.colors.bgPrimary};
              border-color: ${theme.colors.accent};
            }

            .error-btn.primary:hover {
              background: ${theme.colors.accentHover};
            }

            .error-btn.secondary {
              background: ${theme.colors.bgTertiary};
              color: ${theme.colors.textSecondary};
            }

            .error-btn.secondary:hover {
              background: ${theme.colors.bgHover};
              color: ${theme.colors.textPrimary};
            }
          `}</style>
        </div>
      )
    }

    return this.props.children
  }
}
