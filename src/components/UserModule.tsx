import { useState, useCallback, useRef, useEffect } from 'react'
import { theme } from '../theme'
import { UserSettingsPanel } from './UserSettingsPanel'
import { RecoveryPanel } from './RecoveryPanel'
import { FeedbackPanel } from './FeedbackPanel'

type SettingsTab = 'profile' | 'settings' | 'permissions' | 'stats' | 'theme'

interface UserModuleProps {
  userName?: string
  userAvatar?: string
  userRole?: string
}

const USER_STATS = [
  { label: '设计数', value: '128' },
  { label: '收藏', value: '36' },
  { label: '协作', value: '12' },
]

const USER_MENU_ITEMS = [
  { icon: '👤', label: '个人资料', key: 'profile' },
  { icon: '⚙', label: '账户设置', key: 'settings' },
  { icon: '🔑', label: '权限管理', key: 'permissions' },
  { icon: '📊', label: '数据统计', key: 'stats' },
  { icon: '🎨', label: '主题偏好', key: 'theme' },
  { icon: '💬', label: '意见反馈', key: 'feedback' },
  { icon: '🔄', label: '找回设置', key: 'recovery' },
  { icon: '', label: '退出登录', key: 'logout', danger: true },
]

export function UserModule({ userName = 'Designer', userAvatar, userRole = '专业版' }: UserModuleProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [showSettings, setShowSettings] = useState<SettingsTab | null>(null)
  const [showRecovery, setShowRecovery] = useState(false)
  const [showFeedback, setShowFeedback] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (isOpen && menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isOpen])

  const handleMenuClick = useCallback((key: string) => {
    setIsOpen(false)
    if (key === 'logout') {
      console.log('User logout')
      return
    }
    if (key === 'recovery') {
      setShowRecovery(true)
      return
    }
    if (key === 'feedback') {
      setShowFeedback(true)
      return
    }
    setShowSettings(key as SettingsTab)
  }, [])

  const handleCloseSettings = useCallback(() => {
    setShowSettings(null)
  }, [])

  const handleCloseRecovery = useCallback(() => {
    setShowRecovery(false)
  }, [])

  const handleCloseFeedback = useCallback(() => {
    setShowFeedback(false)
  }, [])

  const initials = userName.slice(0, 2).toUpperCase()

  return (
    <div className="user-module" ref={menuRef}>
      <button
        className="user-trigger"
        onClick={() => setIsOpen(!isOpen)}
        title="用户菜单"
      >
        <div className="user-avatar">
          {userAvatar ? (
            <img src={userAvatar} alt={userName} />
          ) : (
            <span>{initials}</span>
          )}
        </div>
        <div className="user-info">
          <span className="user-name">{userName}</span>
          <span className="user-role">{userRole}</span>
        </div>
        <span className={`user-arrow ${isOpen ? 'open' : ''}`}></span>
      </button>

      {isOpen && (
        <div className="user-dropdown">
          <div className="dropdown-header">
            <div className="dropdown-avatar">
              {userAvatar ? (
                <img src={userAvatar} alt={userName} />
              ) : (
                <span>{initials}</span>
              )}
            </div>
            <div className="dropdown-user-info">
              <span className="dropdown-name">{userName}</span>
              <span className="dropdown-email">designer@cad.com</span>
              <span className="dropdown-badge">{userRole}</span>
            </div>
          </div>

          <div className="dropdown-stats">
            {USER_STATS.map((stat) => (
              <div key={stat.label} className="dropdown-stat">
                <span className="dropdown-stat-value">{stat.value}</span>
                <span className="dropdown-stat-label">{stat.label}</span>
              </div>
            ))}
          </div>

          <div className="dropdown-divider" />

          <div className="dropdown-menu">
            {USER_MENU_ITEMS.map((item) => (
              <button
                key={item.key}
                className={`dropdown-menu-item ${item.danger ? 'danger' : ''}`}
                onClick={() => handleMenuClick(item.key)}
              >
                <span className="menu-item-icon">{item.icon}</span>
                <span className="menu-item-label">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {showSettings && (
        <UserSettingsPanel initialTab={showSettings} onClose={handleCloseSettings} />
      )}

      {showRecovery && (
        <RecoveryPanel onClose={handleCloseRecovery} />
      )}

      {showFeedback && (
        <FeedbackPanel onClose={handleCloseFeedback} />
      )}

      <style>{`
        .user-module {
          position: relative;
          display: flex;
          align-items: center;
        }

        .user-trigger {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.md};
          cursor: pointer;
          transition: all ${theme.transitions.fast};
        }

        .user-trigger:hover {
          background: ${theme.colors.bgHover};
          border-color: ${theme.colors.bgActive};
        }

        .user-avatar {
          width: 28px;
          height: 28px;
          border-radius: ${theme.borderRadius.full};
          background: ${theme.colors.accent};
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          flex-shrink: 0;
        }

        .user-avatar span {
          font-size: 11px;
          font-weight: 600;
          color: ${theme.colors.bgPrimary};
          line-height: 1;
        }

        .user-avatar img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .user-info {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          line-height: 1.2;
        }

        .user-name {
          font-size: 12px;
          font-weight: 500;
          color: ${theme.colors.textPrimary};
        }

        .user-role {
          font-size: 10px;
          color: ${theme.colors.accent};
          font-weight: 500;
        }

        .user-arrow {
          width: 12px;
          height: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: ${theme.colors.textMuted};
          font-size: 10px;
          transition: transform ${theme.transitions.fast};
        }

        .user-arrow::after {
          content: '';
          display: block;
          width: 0;
          height: 0;
          border-left: 4px solid transparent;
          border-right: 4px solid transparent;
          border-top: 4px solid currentColor;
        }

        .user-arrow.open::after {
          transform: rotate(180deg);
        }

        .user-dropdown {
          position: absolute;
          top: calc(100% + ${theme.spacing.sm});
          left: 0;
          width: 280px;
          background: ${theme.colors.bgElevated};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.lg};
          box-shadow: ${theme.shadows.lg};
          overflow: hidden;
          z-index: 200;
          animation: dropdownFade 0.15s ease;
        }

        @keyframes dropdownFade {
          from {
            opacity: 0;
            transform: translateY(-4px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .dropdown-header {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
          padding: ${theme.spacing.md};
          background: ${theme.colors.bgTertiary};
        }

        .dropdown-avatar {
          width: 40px;
          height: 40px;
          border-radius: ${theme.borderRadius.full};
          background: ${theme.colors.accent};
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          flex-shrink: 0;
        }

        .dropdown-avatar span {
          font-size: 14px;
          font-weight: 600;
          color: ${theme.colors.bgPrimary};
        }

        .dropdown-avatar img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .dropdown-user-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
          min-width: 0;
        }

        .dropdown-name {
          font-size: 13px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
        }

        .dropdown-email {
          font-size: 11px;
          color: ${theme.colors.textMuted};
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .dropdown-badge {
          display: inline-block;
          width: fit-content;
          padding: 1px ${theme.spacing.xs};
          background: ${theme.colors.accentSubtle};
          border: 1px solid rgba(245, 158, 11, 0.2);
          border-radius: ${theme.borderRadius.full};
          font-size: 10px;
          color: ${theme.colors.accent};
          font-weight: 500;
        }

        .dropdown-stats {
          display: flex;
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          gap: ${theme.spacing.sm};
        }

        .dropdown-stat {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
          padding: ${theme.spacing.xs} 0;
          background: ${theme.colors.bgTertiary};
          border-radius: ${theme.borderRadius.sm};
        }

        .dropdown-stat-value {
          font-family: ${theme.fonts.mono};
          font-size: 14px;
          font-weight: 600;
          color: ${theme.colors.accent};
        }

        .dropdown-stat-label {
          font-size: 10px;
          color: ${theme.colors.textMuted};
        }

        .dropdown-divider {
          height: 1px;
          background: ${theme.colors.border};
          margin: 0 ${theme.spacing.sm};
        }

        .dropdown-menu {
          padding: ${theme.spacing.xs} 0;
        }

        .dropdown-menu-item {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
          width: 100%;
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          background: none;
          border: none;
          color: ${theme.colors.textSecondary};
          font-size: 12px;
          font-family: ${theme.fonts.display};
          text-align: left;
          cursor: pointer;
          transition: all ${theme.transitions.fast};
        }

        .dropdown-menu-item:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
        }

        .dropdown-menu-item.danger {
          color: ${theme.colors.error};
        }

        .dropdown-menu-item.danger:hover {
          background: rgba(239, 68, 68, 0.1);
          color: ${theme.colors.error};
        }

        .menu-item-icon {
          width: 16px;
          text-align: center;
          font-size: 12px;
          flex-shrink: 0;
        }

        .menu-item-label {
          flex: 1;
        }
      `}</style>
    </div>
  )
}
