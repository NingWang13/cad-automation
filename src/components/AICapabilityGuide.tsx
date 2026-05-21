import { useState, useCallback } from 'react'
import { theme } from '../theme'

interface AICapabilityGuideProps {
  onClose: () => void
}

const AI_CAPABILITIES = [
  {
    category: '文字生成图形',
    icon: '✏️',
    description: '用自然语言描述图形，AI 会自动生成对应的 CAD 图形元素',
    examples: [
      '画一个长 200 宽 100 的矩形',
      '在坐标 (100, 100) 处画一个半径 50 的圆',
      '画一条从 (0, 0) 到 (200, 150) 的直线',
      '画一个边长为 80 的正六边形',
    ],
    tips: '描述越精确，生成的图形越符合预期。建议包含位置、尺寸等具体参数。',
  },
  {
    category: '图片识别绘图',
    icon: '🖼️',
    description: '上传手绘草图或参考图片，AI 会识别并转换为 CAD 图形',
    examples: [
      '上传手绘的平面布局草图',
      '上传参考图片并描述需要绘制的部分',
      '上传机械零件照片生成对应轮廓',
    ],
    tips: '图片越清晰识别效果越好。建议配合文字描述一起使用，提高准确度。',
  },
  {
    category: '智能标注',
    icon: '📏',
    description: 'AI 可以自动为图形添加尺寸标注和文字说明',
    examples: [
      '为选中的图形添加尺寸标注',
      '标注这个矩形的长和宽',
      '标注圆的直径',
    ],
    tips: '标注功能需要先选中目标图形，AI 会根据图形属性自动生成对应标注。',
  },
]

const AI_LIMITATIONS = [
  {
    title: '复杂图形识别有限',
    description: 'AI 目前擅长基础几何图形（直线、矩形、圆、多边形），对于复杂的曲线和不规则图形可能识别不够精确。',
  },
  {
    title: '需要明确参数',
    description: '模糊的描述如"画个好看的图形"无法得到满意结果。建议提供具体的尺寸、位置和形状类型。',
  },
  {
    title: '不支持专业工程图',
    description: '当前 AI 无法生成符合行业标准的工程图纸（如三视图、剖视图等），这些仍需手动绘制。',
  },
  {
    title: '依赖网络连接',
    description: 'AI 功能需要联网调用大语言模型 API，断网状态下无法使用。',
  },
]

export function AICapabilityGuide({ onClose }: AICapabilityGuideProps) {
  const [activeTab, setActiveTab] = useState<'capabilities' | 'limitations' | 'tips'>('capabilities')

  const handleOverlayClick = useCallback((e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }, [onClose])

  return (
    <div className="ai-guide-overlay" onClick={handleOverlayClick}>
      <div className="ai-guide-panel">
        <div className="ai-guide-header">
          <h3>AI 功能说明</h3>
          <button className="ai-guide-close" onClick={onClose}>×</button>
        </div>

        <div className="ai-guide-tabs">
          <button
            className={`ai-guide-tab ${activeTab === 'capabilities' ? 'active' : ''}`}
            onClick={() => setActiveTab('capabilities')}
          >
            能力清单
          </button>
          <button
            className={`ai-guide-tab ${activeTab === 'limitations' ? 'active' : ''}`}
            onClick={() => setActiveTab('limitations')}
          >
            使用限制
          </button>
          <button
            className={`ai-guide-tab ${activeTab === 'tips' ? 'active' : ''}`}
            onClick={() => setActiveTab('tips')}
          >
            使用技巧
          </button>
        </div>

        <div className="ai-guide-content">
          {activeTab === 'capabilities' && (
            <div className="ai-capabilities-list">
              {AI_CAPABILITIES.map((cap) => (
                <div key={cap.category} className="ai-capability-card">
                  <div className="ai-capability-header">
                    <span className="ai-capability-icon">{cap.icon}</span>
                    <div>
                      <h4 className="ai-capability-title">{cap.category}</h4>
                      <p className="ai-capability-desc">{cap.description}</p>
                    </div>
                  </div>
                  <div className="ai-capability-examples">
                    <span className="example-label">示例：</span>
                    <ul className="example-list">
                      {cap.examples.map((ex, i) => (
                        <li key={i}>{ex}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="ai-capability-tip">💡 {cap.tips}</div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'limitations' && (
            <div className="ai-limitations-list">
              {AI_LIMITATIONS.map((item, i) => (
                <div key={i} className="ai-limitation-card">
                  <h4 className="ai-limitation-title">{item.title}</h4>
                  <p className="ai-limitation-desc">{item.description}</p>
                </div>
              ))}
              <div className="ai-limitation-note">
                <p>AI 功能处于持续迭代中，我们会定期更新和优化。如果你发现识别效果不理想，欢迎通过反馈面板提交建议。</p>
              </div>
            </div>
          )}

          {activeTab === 'tips' && (
            <div className="ai-tips-list">
              <div className="ai-tip-card">
                <h4 className="ai-tip-title">如何写出好的提示词</h4>
                <ol className="ai-tip-steps">
                  <li><strong>明确图形类型</strong>：说明你要画的是直线、矩形、圆还是其他图形</li>
                  <li><strong>提供具体参数</strong>：包含位置坐标、尺寸大小、角度等数值</li>
                  <li><strong>描述相对关系</strong>：如果有多个图形，说明它们之间的位置关系</li>
                  <li><strong>指定样式属性</strong>：需要特定颜色或线宽时可以一并说明</li>
                </ol>
              </div>
              <div className="ai-tip-card">
                <h4 className="ai-tip-title">对比示例</h4>
                <div className="ai-tip-comparison">
                  <div className="ai-tip-bad">
                    <span className="comparison-label">不够好</span>
                    <p>画个房子</p>
                  </div>
                  <div className="ai-tip-good">
                    <span className="comparison-label">更好</span>
                    <p>画一个矩形作为房体（长 300 高 200，起点在 (100, 100)），上方画一个三角形屋顶（底边与矩形顶部对齐）</p>
                  </div>
                </div>
              </div>
              <div className="ai-tip-card">
                <h4 className="ai-tip-title">快捷键</h4>
                <div className="ai-tip-shortcuts">
                  <div className="shortcut-item">
                    <kbd>Ctrl + Enter</kbd>
                    <span>发送 AI 请求</span>
                  </div>
                  <div className="shortcut-item">
                    <kbd>Esc</kbd>
                    <span>取消 AI 生成</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .ai-guide-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 9998;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .ai-guide-panel {
          width: 680px;
          max-width: 90vw;
          max-height: 80vh;
          background: ${theme.colors.bgSecondary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.lg};
          z-index: 9999;
          display: flex;
          flex-direction: column;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        }

        .ai-guide-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${theme.spacing.lg} ${theme.spacing.xl};
          border-bottom: 1px solid ${theme.colors.border};
        }

        .ai-guide-header h3 {
          font-size: 15px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
        }

        .ai-guide-close {
          width: 28px;
          height: 28px;
          border: none;
          background: transparent;
          color: ${theme.colors.textMuted};
          font-size: 16px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: ${theme.borderRadius.sm};
        }

        .ai-guide-close:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
        }

        .ai-guide-tabs {
          display: flex;
          border-bottom: 1px solid ${theme.colors.border};
          padding: 0 ${theme.spacing.xl};
        }

        .ai-guide-tab {
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          border: none;
          background: transparent;
          color: ${theme.colors.textMuted};
          font-size: 12px;
          cursor: pointer;
          border-bottom: 2px solid transparent;
          transition: all ${theme.transitions.fast};
        }

        .ai-guide-tab:hover {
          color: ${theme.colors.textSecondary};
        }

        .ai-guide-tab.active {
          color: ${theme.colors.accent};
          border-bottom-color: ${theme.colors.accent};
        }

        .ai-guide-content {
          flex: 1;
          overflow-y: auto;
          padding: ${theme.spacing.lg} ${theme.spacing.xl};
        }

        .ai-capability-card {
          padding: ${theme.spacing.md};
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.md};
          margin-bottom: ${theme.spacing.md};
        }

        .ai-capability-card:last-child {
          margin-bottom: 0;
        }

        .ai-capability-header {
          display: flex;
          align-items: flex-start;
          gap: ${theme.spacing.sm};
          margin-bottom: ${theme.spacing.sm};
        }

        .ai-capability-icon {
          font-size: 20px;
          flex-shrink: 0;
        }

        .ai-capability-title {
          font-size: 13px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
          margin: 0 0 2px 0;
        }

        .ai-capability-desc {
          font-size: 12px;
          color: ${theme.colors.textSecondary};
          margin: 0;
          line-height: 1.4;
        }

        .ai-capability-examples {
          margin-bottom: ${theme.spacing.sm};
        }

        .example-label {
          font-size: 11px;
          color: ${theme.colors.textMuted};
          font-weight: 500;
        }

        .example-list {
          margin: ${theme.spacing.xs} 0 0 0;
          padding-left: ${theme.spacing.md};
        }

        .example-list li {
          font-size: 11px;
          color: ${theme.colors.textSecondary};
          line-height: 1.6;
          font-family: ${theme.fonts.mono};
        }

        .ai-capability-tip {
          font-size: 11px;
          color: ${theme.colors.accent};
          background: rgba(245, 158, 11, 0.05);
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          border-radius: ${theme.borderRadius.sm};
          line-height: 1.5;
        }

        .ai-limitation-card {
          padding: ${theme.spacing.md};
          background: ${theme.colors.bgTertiary};
          border: 1px solid rgba(239, 68, 68, 0.1);
          border-radius: ${theme.borderRadius.md};
          margin-bottom: ${theme.spacing.md};
        }

        .ai-limitation-card:last-child {
          margin-bottom: 0;
        }

        .ai-limitation-title {
          font-size: 13px;
          font-weight: 600;
          color: ${theme.colors.error};
          margin: 0 0 ${theme.spacing.xs} 0;
        }

        .ai-limitation-desc {
          font-size: 12px;
          color: ${theme.colors.textSecondary};
          margin: 0;
          line-height: 1.5;
        }

        .ai-limitation-note {
          margin-top: ${theme.spacing.lg};
          padding: ${theme.spacing.md};
          background: rgba(59, 130, 246, 0.05);
          border: 1px solid rgba(59, 130, 246, 0.1);
          border-radius: ${theme.borderRadius.md};
        }

        .ai-limitation-note p {
          font-size: 12px;
          color: ${theme.colors.textSecondary};
          margin: 0;
          line-height: 1.6;
        }

        .ai-tip-card {
          padding: ${theme.spacing.md};
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.md};
          margin-bottom: ${theme.spacing.md};
        }

        .ai-tip-card:last-child {
          margin-bottom: 0;
        }

        .ai-tip-title {
          font-size: 13px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
          margin: 0 0 ${theme.spacing.sm} 0;
        }

        .ai-tip-steps {
          margin: 0;
          padding-left: ${theme.spacing.md};
        }

        .ai-tip-steps li {
          font-size: 12px;
          color: ${theme.colors.textSecondary};
          line-height: 1.8;
        }

        .ai-tip-steps li strong {
          color: ${theme.colors.textPrimary};
        }

        .ai-tip-comparison {
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.sm};
        }

        .ai-tip-bad,
        .ai-tip-good {
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          border-radius: ${theme.borderRadius.sm};
        }

        .ai-tip-bad {
          background: rgba(239, 68, 68, 0.05);
          border: 1px solid rgba(239, 68, 68, 0.1);
        }

        .ai-tip-good {
          background: rgba(34, 197, 94, 0.05);
          border: 1px solid rgba(34, 197, 94, 0.1);
        }

        .comparison-label {
          font-size: 10px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .ai-tip-bad .comparison-label {
          color: ${theme.colors.error};
        }

        .ai-tip-good .comparison-label {
          color: ${theme.colors.success};
        }

        .ai-tip-bad p,
        .ai-tip-good p {
          font-size: 12px;
          color: ${theme.colors.textSecondary};
          margin: ${theme.spacing.xs} 0 0 0;
          font-family: ${theme.fonts.mono};
        }

        .ai-tip-shortcuts {
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.sm};
        }

        .shortcut-item {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.md};
        }

        .shortcut-item kbd {
          padding: 2px 8px;
          background: ${theme.colors.bgPrimary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          font-family: ${theme.fonts.mono};
          font-size: 11px;
          color: ${theme.colors.textPrimary};
          min-width: 100px;
          text-align: center;
        }

        .shortcut-item span {
          font-size: 12px;
          color: ${theme.colors.textSecondary};
        }
      `}</style>
    </div>
  )
}
