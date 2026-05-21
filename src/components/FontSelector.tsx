import { useState, useEffect, useRef, useCallback, useMemo } from 'react'
import { detectInstalledFonts, getFontFallback } from '../utils/fontDetector'
import { theme } from '../theme'

interface FontSelectorProps {
  value: string
  onChange: (font: string) => void
  previewText?: string
}

const MAX_VISIBLE = 12

export function FontSelector({ value, onChange, previewText = '字体预览 AaBbCc 123' }: FontSelectorProps) {
  const [fonts, setFonts] = useState<string[]>([])
  const [search, setSearch] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const [highlightedIndex, setHighlightedIndex] = useState(-1)
  const [loading, setLoading] = useState(true)
  const containerRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    detectInstalledFonts().then((detected) => {
      setFonts(detected)
      setLoading(false)
    })
  }, [])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const filteredFonts = useMemo(() => {
    if (!search.trim()) return fonts
    const q = search.toLowerCase()
    return fonts.filter((f) => f.toLowerCase().includes(q))
  }, [fonts, search])

  const visibleFonts = useMemo(() => filteredFonts.slice(0, MAX_VISIBLE), [filteredFonts])

  const hasMore = filteredFonts.length > MAX_VISIBLE

  const handleSelect = useCallback((font: string) => {
    onChange(font)
    setSearch('')
    setIsOpen(false)
    setHighlightedIndex(-1)
  }, [onChange])

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (!isOpen && (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault()
      setIsOpen(true)
      setHighlightedIndex(0)
      return
    }

    if (!isOpen) return

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        setHighlightedIndex((prev) => Math.min(prev + 1, visibleFonts.length - 1))
        break
      case 'ArrowUp':
        e.preventDefault()
        setHighlightedIndex((prev) => Math.max(prev - 1, 0))
        break
      case 'Enter':
        e.preventDefault()
        if (highlightedIndex >= 0 && highlightedIndex < visibleFonts.length) {
          handleSelect(visibleFonts[highlightedIndex])
        }
        break
      case 'Escape':
        e.preventDefault()
        setIsOpen(false)
        setHighlightedIndex(-1)
        break
    }
  }, [isOpen, highlightedIndex, visibleFonts, handleSelect])

  useEffect(() => {
    if (highlightedIndex >= 0 && listRef.current) {
      const item = listRef.current.querySelector(`[data-font-index="${highlightedIndex}"]`)
      item?.scrollIntoView({ block: 'nearest' })
    }
  }, [highlightedIndex])

  const selectedFont = value || 'Arial'
  const selectedFallback = getFontFallback(selectedFont)

  return (
    <div className="font-selector-container" ref={containerRef} onKeyDown={handleKeyDown} role="combobox" aria-expanded={isOpen} aria-haspopup="listbox" aria-label="字体选择器">
      <div className="font-selector-trigger" onClick={() => { setIsOpen(!isOpen); if (!isOpen) setTimeout(() => inputRef.current?.focus(), 0) }} tabIndex={0} role="button" aria-label={`当前字体: ${selectedFont}`}>
        <span className="font-selector-current" style={{ fontFamily: selectedFallback }}>
          {selectedFont}
        </span>
        <span className="font-selector-arrow">{isOpen ? '▾' : '▸'}</span>
      </div>

      {isOpen && (
        <div className="font-selector-dropdown">
          <div className="font-search-wrapper">
            <span className="font-search-icon">🔍</span>
            <input
              ref={inputRef}
              className="font-search-input"
              placeholder="搜索字体名称..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setHighlightedIndex(0) }}
              aria-label="搜索字体"
            />
            {search && (
              <button className="font-search-clear" onClick={() => { setSearch(''); setHighlightedIndex(0) }} aria-label="清除搜索">
                ×
              </button>
            )}
          </div>

          <div className="font-preview-area" style={{ fontFamily: selectedFallback }}>
            <span className="font-preview-text">{previewText}</span>
          </div>

          <div className="font-list" ref={listRef} role="listbox" aria-label="可用字体列表">
            {loading ? (
              <div className="font-list-loading">
                <span className="loading-spinner">⏳</span>
                <span>正在检测系统字体...</span>
              </div>
            ) : visibleFonts.length === 0 ? (
              <div className="font-list-empty">
                {search ? '未找到匹配的字体' : '未检测到系统字体'}
              </div>
            ) : (
              visibleFonts.map((font, index) => {
                const isSelected = font === selectedFont
                const isHighlighted = index === highlightedIndex
                const fallback = getFontFallback(font)
                return (
                  <div
                    key={font}
                    data-font-index={index}
                    className={`font-list-item ${isSelected ? 'selected' : ''} ${isHighlighted ? 'highlighted' : ''}`}
                    onClick={() => handleSelect(font)}
                    onMouseEnter={() => setHighlightedIndex(index)}
                    role="option"
                    aria-selected={isSelected}
                    style={{ fontFamily: fallback }}
                  >
                    <span className="font-item-name">{font}</span>
                    <span className="font-item-preview" style={{ fontSize: 13 }}>
                      AaBbCc 123
                    </span>
                    {isSelected && <span className="font-item-check">✓</span>}
                  </div>
                )
              })
            )}
          </div>

          {hasMore && (
            <div className="font-list-more">
              还有 {filteredFonts.length - MAX_VISIBLE} 个字体，继续搜索以缩小范围
            </div>
          )}
        </div>
      )}

      <style>{`
        .font-selector-container {
          position: relative;
          width: 100%;
        }

        .font-selector-trigger {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          background: ${theme.colors.bgSecondary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.md};
          cursor: pointer;
          transition: all ${theme.transitions.fast};
          min-height: 36px;
        }

        .font-selector-trigger:hover,
        .font-selector-trigger:focus {
          border-color: ${theme.colors.accent};
          outline: none;
        }

        .font-selector-trigger:focus {
          box-shadow: 0 0 0 2px ${theme.colors.accentSubtle};
        }

        .font-selector-current {
          font-size: 13px;
          color: ${theme.colors.textPrimary};
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .font-selector-arrow {
          font-size: 12px;
          color: ${theme.colors.textMuted};
          margin-left: ${theme.spacing.sm};
          transition: transform ${theme.transitions.fast};
        }

        .font-selector-dropdown {
          position: absolute;
          top: calc(100% + ${theme.spacing.xs});
          left: 0;
          right: 0;
          z-index: 1000;
          background: ${theme.colors.bgSecondary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.lg};
          box-shadow: ${theme.shadows.lg};
          animation: fontDropdownFade 0.15s ease;
          max-height: 400px;
          display: flex;
          flex-direction: column;
        }

        @keyframes fontDropdownFade {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .font-search-wrapper {
          position: relative;
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          border-bottom: 1px solid ${theme.colors.border};
          display: flex;
          align-items: center;
        }

        .font-search-icon {
          font-size: 14px;
          margin-right: ${theme.spacing.sm};
          opacity: 0.6;
        }

        .font-search-input {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          color: ${theme.colors.textPrimary};
          font-size: 13px;
          font-family: ${theme.fonts.display};
          padding: ${theme.spacing.xs} 0;
        }

        .font-search-input::placeholder {
          color: ${theme.colors.textMuted};
        }

        .font-search-clear {
          background: none;
          border: none;
          color: ${theme.colors.textMuted};
          font-size: 18px;
          cursor: pointer;
          padding: 0 ${theme.spacing.xs};
          line-height: 1;
        }

        .font-search-clear:hover {
          color: ${theme.colors.textPrimary};
        }

        .font-preview-area {
          padding: ${theme.spacing.md};
          border-bottom: 1px solid ${theme.colors.border};
          background: ${theme.colors.bgTertiary};
        }

        .font-preview-text {
          font-size: 16px;
          color: ${theme.colors.textPrimary};
          line-height: 1.4;
        }

        .font-list {
          flex: 1;
          overflow-y: auto;
          max-height: 240px;
          padding: ${theme.spacing.xs};
        }

        .font-list-loading,
        .font-list-empty {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: ${theme.spacing.sm};
          padding: ${theme.spacing.xl};
          color: ${theme.colors.textMuted};
          font-size: 13px;
        }

        .loading-spinner {
          display: inline-block;
          animation: fontSpin 1s linear infinite;
        }

        @keyframes fontSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .font-list-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          border-radius: ${theme.borderRadius.sm};
          cursor: pointer;
          transition: all ${theme.transitions.fast};
          gap: ${theme.spacing.sm};
        }

        .font-list-item:hover,
        .font-list-item.highlighted {
          background: ${theme.colors.bgHover};
        }

        .font-list-item.selected {
          background: ${theme.colors.accentSubtle};
        }

        .font-list-item.selected.highlighted {
          background: ${theme.colors.accentSubtle};
        }

        .font-item-name {
          font-size: 13px;
          color: ${theme.colors.textPrimary};
          flex: 1;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          min-width: 0;
        }

        .font-item-preview {
          color: ${theme.colors.textSecondary};
          flex-shrink: 0;
          max-width: 100px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .font-item-check {
          color: ${theme.colors.accent};
          font-size: 14px;
          font-weight: 600;
          flex-shrink: 0;
        }

        .font-list-more {
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          text-align: center;
          font-size: 11px;
          color: ${theme.colors.textMuted};
          border-top: 1px solid ${theme.colors.border};
        }

        @media (max-width: 768px) {
          .font-selector-dropdown {
            position: fixed;
            left: ${theme.spacing.md};
            right: ${theme.spacing.md};
            top: auto;
            bottom: ${theme.spacing.md};
            max-height: 60vh;
          }

          .font-item-preview {
            display: none;
          }
        }
      `}</style>
    </div>
  )
}
