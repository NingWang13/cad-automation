import { useState, useCallback, useEffect, useRef } from 'react'
import { useUserStore } from '../store/userStore'
import { useFileStore } from '../store/fileStore'
import { theme } from '../theme'
import { showSuccess, showError } from './Toast'

type SettingsTab = 'profile' | 'settings' | 'permissions' | 'stats' | 'theme'

interface UserSettingsPanelProps {
  initialTab?: SettingsTab
  onClose?: () => void
}

const TABS: { key: SettingsTab; label: string; icon: string }[] = [
  { key: 'profile', label: '个人资料', icon: '👤' },
  { key: 'settings', label: '账户设置', icon: '' },
  { key: 'permissions', label: '权限管理', icon: '🔑' },
  { key: 'stats', label: '数据统计', icon: '📊' },
  { key: 'theme', label: '主题偏好', icon: '🎨' },
]

function ProfileTab() {
  const { profile, updateProfile } = useUserStore()
  const [editing, setEditing] = useState(false)
  const [formData, setFormData] = useState(profile)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    setFormData(profile)
  }, [profile])

  const handleSave = useCallback(async () => {
    if (!formData.name.trim()) {
      setMessage('用户名不能为空')
      return
    }
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setMessage('邮箱格式不正确')
      return
    }
    setSaving(true)
    setMessage('')
    await new Promise((r) => setTimeout(r, 500))
    updateProfile(formData)
    setEditing(false)
    setSaving(false)
    setMessage('保存成功')
    setTimeout(() => setMessage(''), 2000)
  }, [formData, updateProfile])

  const handleCancel = useCallback(() => {
    setFormData(profile)
    setEditing(false)
    setMessage('')
  }, [profile])

  const handleChange = useCallback((field: keyof typeof profile, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }, [])

  const initials = profile.name.slice(0, 2).toUpperCase()

  return (
    <div className="settings-tab-content">
      <div className="profile-header">
        <div className="profile-avatar-large">
          {profile.avatar ? (
            <img src={profile.avatar} alt={profile.name} />
          ) : (
            <span>{initials}</span>
          )}
        </div>
        <div className="profile-header-info">
          <h3 className="profile-name">{profile.name}</h3>
          <span className="profile-role-badge">{profile.role}</span>
          <p className="profile-join-date">加入于 {profile.createdAt}</p>
        </div>
      </div>

      {message && (
        <div className={`settings-message ${message === '保存成功' ? 'success' : 'error'}`}>
          {message}
        </div>
      )}

      <div className="profile-form">
        <div className="form-group">
          <label className="form-label">用户名</label>
          {editing ? (
            <input
              className="form-input"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="请输入用户名"
            />
          ) : (
            <span className="form-value">{profile.name}</span>
          )}
        </div>

        <div className="form-group">
          <label className="form-label">邮箱</label>
          {editing ? (
            <input
              className="form-input"
              type="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder="请输入邮箱"
            />
          ) : (
            <span className="form-value">{profile.email}</span>
          )}
        </div>

        <div className="form-group">
          <label className="form-label">个人简介</label>
          {editing ? (
            <textarea
              className="form-textarea"
              value={formData.bio}
              onChange={(e) => handleChange('bio', e.target.value)}
              placeholder="介绍一下自己"
              rows={3}
            />
          ) : (
            <span className="form-value">{profile.bio || '暂无简介'}</span>
          )}
        </div>

        <div className="form-row">
          <div className="form-group half">
            <label className="form-label">公司</label>
            {editing ? (
              <input
                className="form-input"
                value={formData.company}
                onChange={(e) => handleChange('company', e.target.value)}
                placeholder="所在公司"
              />
            ) : (
              <span className="form-value">{profile.company || '-'}</span>
            )}
          </div>
          <div className="form-group half">
            <label className="form-label">地区</label>
            {editing ? (
              <input
                className="form-input"
                value={formData.location}
                onChange={(e) => handleChange('location', e.target.value)}
                placeholder="所在地区"
              />
            ) : (
              <span className="form-value">{profile.location || '-'}</span>
            )}
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">电话</label>
          {editing ? (
            <input
              className="form-input"
              value={formData.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              placeholder="联系电话"
            />
          ) : (
            <span className="form-value">{profile.phone || '-'}</span>
          )}
        </div>
      </div>

      <div className="profile-actions">
        {editing ? (
          <>
            <button className="settings-btn secondary" onClick={handleCancel}>
              取消
            </button>
            <button className="settings-btn primary" onClick={handleSave} disabled={saving}>
              {saving ? '保存中...' : '保存'}
            </button>
          </>
        ) : (
          <button className="settings-btn primary" onClick={() => setEditing(true)}>
            编辑资料
          </button>
        )}
      </div>
    </div>
  )
}

function SettingsTab() {
  const { settings, updateSettings } = useUserStore()
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  const handleToggle = useCallback((field: keyof typeof settings) => {
    updateSettings({ [field]: !settings[field] } as Partial<typeof settings>)
  }, [settings, updateSettings])

  const handleSave = useCallback(async () => {
    setSaving(true)
    await new Promise((r) => setTimeout(r, 300))
    setSaving(false)
    setMessage('设置已保存')
    setTimeout(() => setMessage(''), 2000)
  }, [])

  return (
    <div className="settings-tab-content">
      {message && <div className="settings-message success">{message}</div>}

      <div className="settings-section">
        <h4 className="settings-section-title">通知设置</h4>
        <div className="settings-row">
          <div className="settings-row-info">
            <span className="settings-row-label">邮件通知</span>
            <span className="settings-row-desc">接收项目更新和系统通知邮件</span>
          </div>
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={settings.emailNotifications}
              onChange={() => handleToggle('emailNotifications')}
            />
            <span className="toggle-slider" />
          </label>
        </div>
        <div className="settings-row">
          <div className="settings-row-info">
            <span className="settings-row-label">推送通知</span>
            <span className="settings-row-desc">接收浏览器推送通知</span>
          </div>
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={settings.pushNotifications}
              onChange={() => handleToggle('pushNotifications')}
            />
            <span className="toggle-slider" />
          </label>
        </div>
      </div>

      <div className="settings-section">
        <h4 className="settings-section-title">安全设置</h4>
        <div className="settings-row">
          <div className="settings-row-info">
            <span className="settings-row-label">两步验证</span>
            <span className="settings-row-desc">登录时需要额外的验证步骤</span>
          </div>
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={settings.twoFactorAuth}
              onChange={() => handleToggle('twoFactorAuth')}
            />
            <span className="toggle-slider" />
          </label>
        </div>
      </div>

      <div className="settings-section">
        <h4 className="settings-section-title">编辑设置</h4>
        <div className="settings-row">
          <div className="settings-row-info">
            <span className="settings-row-label">自动保存</span>
            <span className="settings-row-desc">定期自动保存设计文件</span>
          </div>
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={settings.autoSave}
              onChange={() => handleToggle('autoSave')}
            />
            <span className="toggle-slider" />
          </label>
        </div>
        {settings.autoSave && (
          <div className="settings-row settings-row-nested">
            <div className="settings-row-info">
              <span className="settings-row-label">保存间隔</span>
              <span className="settings-row-desc">自动保存的时间间隔（分钟）</span>
            </div>
            <select
              className="form-select"
              value={settings.autoSaveInterval}
              onChange={(e) => updateSettings({ autoSaveInterval: parseInt(e.target.value) })}
            >
              <option value={1}>1 分钟</option>
              <option value={3}>3 分钟</option>
              <option value={5}>5 分钟</option>
              <option value={10}>10 分钟</option>
              <option value={15}>15 分钟</option>
            </select>
          </div>
        )}
      </div>

      <div className="settings-section">
        <h4 className="settings-section-title">区域设置</h4>
        <div className="settings-row">
          <div className="settings-row-info">
            <span className="settings-row-label">语言</span>
          </div>
          <select
            className="form-select"
            value={settings.language}
            onChange={(e) => updateSettings({ language: e.target.value })}
          >
            <option value="zh-CN">简体中文</option>
            <option value="zh-TW">繁体中文</option>
            <option value="en-US">English</option>
            <option value="ja-JP">日本語</option>
          </select>
        </div>
        <div className="settings-row">
          <div className="settings-row-info">
            <span className="settings-row-label">时区</span>
          </div>
          <select
            className="form-select"
            value={settings.timezone}
            onChange={(e) => updateSettings({ timezone: e.target.value })}
          >
            <option value="Asia/Shanghai">UTC+8 北京时间</option>
            <option value="Asia/Tokyo">UTC+9 东京时间</option>
            <option value="America/New_York">UTC-5 东部时间</option>
            <option value="Europe/London">UTC+0 伦敦时间</option>
          </select>
        </div>
      </div>

      <div className="settings-actions">
        <button className="settings-btn primary" onClick={handleSave} disabled={saving}>
          {saving ? '保存中...' : '保存设置'}
        </button>
      </div>
    </div>
  )
}

function PermissionsTab() {
  const { permissions, updatePermission } = useUserStore()
  const [filter, setFilter] = useState('all')
  const categories = ['all', ...Array.from(new Set(permissions.map((p) => p.category)))]

  const filtered = filter === 'all' ? permissions : permissions.filter((p) => p.category === filter)

  const grantedCount = permissions.filter((p) => p.granted).length

  return (
    <div className="settings-tab-content">
      <div className="permissions-summary">
        <span className="permissions-count">
          已授权 <strong>{grantedCount}</strong> / {permissions.length} 项权限
        </span>
      </div>

      <div className="permissions-filter">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-chip ${filter === cat ? 'active' : ''}`}
            onClick={() => setFilter(cat)}
          >
            {cat === 'all' ? '全部' : cat}
          </button>
        ))}
      </div>

      <div className="permissions-list">
        {filtered.map((perm) => (
          <div key={perm.id} className="permission-item">
            <div className="permission-info">
              <span className="permission-name">{perm.name}</span>
              <span className="permission-desc">{perm.description}</span>
              <span className="permission-category">{perm.category}</span>
            </div>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={perm.granted}
                onChange={() => updatePermission(perm.id, !perm.granted)}
              />
              <span className="toggle-slider" />
            </label>
          </div>
        ))}
      </div>
    </div>
  )
}

function StatsTab() {
  const { stats } = useUserStore()
  const { getStorageUsage, currentProject, versions, recoveryRecords } = useFileStore()
  const [storageRefreshed, setStorageRefreshed] = useState(false)

  const realStorage = getStorageUsage()
  const storagePercent = Math.round(realStorage.percentage)
  const storageColor = storagePercent > 80 ? '#ef4444' : storagePercent > 50 ? '#f59e0b' : '#22c55e'

  const handleClearOldVersions = useCallback(() => {
    if (confirm('确定要清理超过30天的历史版本吗？此操作不可撤销。')) {
      const thirtyDaysAgo = Date.now() - 30 * 24 * 60 * 60 * 1000
      const keysToRemove: string[] = []
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i)
        if (key && key.startsWith('cad-version_')) {
          try {
            const data = JSON.parse(localStorage.getItem(key) || '{}')
            if (data.timestamp && new Date(data.timestamp).getTime() < thirtyDaysAgo) {
              keysToRemove.push(key)
            }
          } catch {
            keysToRemove.push(key)
          }
        }
      }
      keysToRemove.forEach((key) => localStorage.removeItem(key))
      showSuccess(`已清理 ${keysToRemove.length} 个旧版本`)
      setStorageRefreshed(true)
      setTimeout(() => setStorageRefreshed(false), 500)
    }
  }, [])

  const handleClearRecoveryRecords = useCallback(() => {
    if (confirm('确定要清理所有崩溃恢复记录吗？此操作不可撤销。')) {
      const keysToRemove: string[] = []
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i)
        if (key && key.startsWith('cad-recovery_')) {
          keysToRemove.push(key)
        }
      }
      keysToRemove.forEach((key) => localStorage.removeItem(key))
      showSuccess(`已清理 ${keysToRemove.length} 条恢复记录`)
      setStorageRefreshed(true)
      setTimeout(() => setStorageRefreshed(false), 500)
    }
  }, [])

  const handleClearAnalytics = useCallback(() => {
    if (confirm('确定要清除所有埋点数据吗？此操作不可撤销。')) {
      const keysToRemove: string[] = []
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i)
        if (key && key.startsWith('cad-analytics_')) {
          keysToRemove.push(key)
        }
      }
      keysToRemove.forEach((key) => localStorage.removeItem(key))
      showSuccess(`已清理 ${keysToRemove.length} 条埋点数据`)
      setStorageRefreshed(true)
      setTimeout(() => setStorageRefreshed(false), 500)
    }
  }, [])

  const formatBytes = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
  }

  const mainStats = [
    { label: '总设计数', value: stats.totalDesigns, icon: '📐' },
    { label: '总浏览量', value: stats.totalViews.toLocaleString(), icon: '👁' },
    { label: '总点赞数', value: stats.totalLikes.toLocaleString(), icon: '❤' },
    { label: '总分享数', value: stats.totalShares.toLocaleString(), icon: '' },
    { label: '本月设计', value: stats.designsThisMonth, icon: '📅' },
    { label: '活跃协作', value: stats.activeCollaborations, icon: '🤝' },
  ]

  return (
    <div className="settings-tab-content">
      <div className="stats-grid">
        {mainStats.map((stat) => (
          <div key={stat.label} className="stat-card">
            <span className="stat-card-icon">{stat.icon}</span>
            <span className="stat-card-value">{stat.value}</span>
            <span className="stat-card-label">{stat.label}</span>
          </div>
        ))}
      </div>

      <div className="stats-section">
        <h4 className="settings-section-title">存储空间使用情况</h4>
        <div className="storage-detail-card">
          <div className="storage-overview">
            <div className="storage-bar-wrapper">
              <div className="storage-bar-bg">
                <div
                  className="storage-bar-fill"
                  style={{ width: `${storagePercent}%`, background: storageColor }}
                />
              </div>
              <div className="storage-info">
                <span>{formatBytes(realStorage.used)} / {formatBytes(realStorage.limit)}</span>
                <span style={{ color: storageColor, fontWeight: 600 }}>{storagePercent}%</span>
              </div>
            </div>
          </div>

          <div className="storage-breakdown">
            <div className="breakdown-item">
              <span className="breakdown-label">当前项目</span>
              <span className="breakdown-value">
                {currentProject ? formatBytes(new Blob([JSON.stringify(currentProject)]).size) : '0 B'}
              </span>
            </div>
            <div className="breakdown-item">
              <span className="breakdown-label">历史版本</span>
              <span className="breakdown-value">{versions.length} 个</span>
            </div>
            <div className="breakdown-item">
              <span className="breakdown-label">恢复记录</span>
              <span className="breakdown-value">{recoveryRecords.length} 条</span>
            </div>
          </div>

          <div className="storage-actions">
            <button className="storage-action-btn" onClick={handleClearOldVersions}>
              清理30天前版本
            </button>
            <button className="storage-action-btn" onClick={handleClearRecoveryRecords}>
              清理恢复记录
            </button>
            <button className="storage-action-btn danger" onClick={handleClearAnalytics}>
              清理埋点数据
            </button>
          </div>

          {storagePercent > 80 && (
            <div className="storage-warning">
              ⚠ 存储空间使用率已超过 80%，建议及时清理旧数据或导出项目备份
            </div>
          )}
        </div>
      </div>

      <div className="stats-section">
        <h4 className="settings-section-title">设计类型分布</h4>
        <div className="design-type-list">
          {Object.entries(stats.designsByType).map(([type, count]) => {
            const percent = Math.round((count / stats.totalDesigns) * 100)
            return (
              <div key={type} className="design-type-item">
                <span className="design-type-name">{type}</span>
                <div className="design-type-bar-wrapper">
                  <div className="design-type-bar-bg">
                    <div className="design-type-bar-fill" style={{ width: `${percent}%` }} />
                  </div>
                  <span className="design-type-count">{count}</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="stats-section">
        <h4 className="settings-section-title">月度活动</h4>
        <div className="activity-chart">
          {stats.monthlyActivity.map((item) => {
            const maxVal = Math.max(...stats.monthlyActivity.map((m) => m.designs))
            const height = Math.round((item.designs / maxVal) * 100)
            return (
              <div key={item.month} className="activity-bar-wrapper">
                <div className="activity-bar" style={{ height: `${height}%` }}>
                  <span className="activity-bar-value">{item.designs}</span>
                </div>
                <span className="activity-bar-label">{item.month}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function ThemeTab() {
  const { themePrefs, updateThemePrefs } = useUserStore()
  const [message, setMessage] = useState('')

  const handleSave = useCallback(() => {
    setMessage('主题设置已应用')
    setTimeout(() => setMessage(''), 2000)
  }, [])

  const accentColors = [
    { value: '#f59e0b', label: '琥珀' },
    { value: '#3b82f6', label: '蓝色' },
    { value: '#22c55e', label: '绿色' },
    { value: '#ef4444', label: '红色' },
    { value: '#8b5cf6', label: '紫色' },
    { value: '#ec4899', label: '粉色' },
  ]

  return (
    <div className="settings-tab-content">
      {message && <div className="settings-message success">{message}</div>}

      <div className="settings-section">
        <h4 className="settings-section-title">主题模式</h4>
        <div className="theme-options">
          {(['dark', 'light', 'auto'] as const).map((t) => (
            <button
              key={t}
              className={`theme-option ${themePrefs.theme === t ? 'active' : ''}`}
              onClick={() => updateThemePrefs({ theme: t })}
            >
              <span className="theme-option-icon">
                {t === 'dark' ? '🌙' : t === 'light' ? '☀' : '🔄'}
              </span>
              <span className="theme-option-label">
                {t === 'dark' ? '深色' : t === 'light' ? '浅色' : '跟随系统'}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="settings-section">
        <h4 className="settings-section-title">强调色</h4>
        <div className="accent-colors">
          {accentColors.map((color) => (
            <button
              key={color.value}
              className={`accent-color-btn ${themePrefs.accentColor === color.value ? 'active' : ''}`}
              style={{ background: color.value }}
              onClick={() => updateThemePrefs({ accentColor: color.value })}
              title={color.label}
            >
              {themePrefs.accentColor === color.value && <span>✓</span>}
            </button>
          ))}
        </div>
      </div>

      <div className="settings-section">
        <h4 className="settings-section-title">界面设置</h4>
        <div className="settings-row">
          <div className="settings-row-info">
            <span className="settings-row-label">紧凑模式</span>
            <span className="settings-row-desc">减少界面元素间距，显示更多内容</span>
          </div>
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={themePrefs.compactMode}
              onChange={() => updateThemePrefs({ compactMode: !themePrefs.compactMode })}
            />
            <span className="toggle-slider" />
          </label>
        </div>
        <div className="settings-row">
          <div className="settings-row-info">
            <span className="settings-row-label">显示网格</span>
            <span className="settings-row-desc">在画布上显示参考网格</span>
          </div>
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={themePrefs.showGrid}
              onChange={() => updateThemePrefs({ showGrid: !themePrefs.showGrid })}
            />
            <span className="toggle-slider" />
          </label>
        </div>
      </div>

      <div className="settings-actions">
        <button className="settings-btn primary" onClick={handleSave}>
          应用主题
        </button>
      </div>
    </div>
  )
}

export function UserSettingsPanel({ initialTab = 'profile', onClose }: UserSettingsPanelProps) {
  const [activeTab, setActiveTab] = useState<SettingsTab>(initialTab)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        onClose?.()
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [onClose])

  const renderTab = () => {
    switch (activeTab) {
      case 'profile': return <ProfileTab />
      case 'settings': return <SettingsTab />
      case 'permissions': return <PermissionsTab />
      case 'stats': return <StatsTab />
      case 'theme': return <ThemeTab />
      default: return <ProfileTab />
    }
  }

  return (
    <div className="user-settings-overlay" ref={panelRef}>
      <div className="user-settings-panel">
        <div className="settings-panel-header">
          <h3 className="settings-panel-title">用户设置</h3>
          <button className="settings-panel-close" onClick={onClose}>×</button>
        </div>

        <div className="settings-panel-body">
          <div className="settings-sidebar">
            {TABS.map((tab) => (
              <button
                key={tab.key}
                className={`settings-tab-btn ${activeTab === tab.key ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.key)}
              >
                <span className="tab-icon">{tab.icon}</span>
                <span className="tab-label">{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="settings-content">
            {renderTab()}
          </div>
        </div>
      </div>

      <style>{`
        .user-settings-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          animation: overlayFade 0.2s ease;
        }

        @keyframes overlayFade {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .user-settings-panel {
          width: 720px;
          max-width: 90vw;
          max-height: 85vh;
          background: ${theme.colors.bgSecondary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.lg};
          box-shadow: ${theme.shadows.lg};
          display: flex;
          flex-direction: column;
          overflow: hidden;
          animation: panelSlide 0.2s ease;
        }

        @keyframes panelSlide {
          from {
            opacity: 0;
            transform: scale(0.95) translateY(10px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        .settings-panel-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${theme.spacing.md} ${theme.spacing.lg};
          border-bottom: 1px solid ${theme.colors.border};
          flex-shrink: 0;
        }

        .settings-panel-title {
          font-size: 15px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
        }

        .settings-panel-close {
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: none;
          border: none;
          color: ${theme.colors.textMuted};
          font-size: 20px;
          cursor: pointer;
          border-radius: ${theme.borderRadius.sm};
        }

        .settings-panel-close:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
        }

        .settings-panel-body {
          display: flex;
          flex: 1;
          overflow: hidden;
        }

        .settings-sidebar {
          width: 160px;
          background: ${theme.colors.bgTertiary};
          border-right: 1px solid ${theme.colors.border};
          padding: ${theme.spacing.sm} 0;
          flex-shrink: 0;
          overflow-y: auto;
        }

        .settings-tab-btn {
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

        .settings-tab-btn:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
        }

        .settings-tab-btn.active {
          background: ${theme.colors.accentSubtle};
          color: ${theme.colors.accent};
          border-right: 2px solid ${theme.colors.accent};
        }

        .tab-icon {
          width: 16px;
          text-align: center;
          font-size: 12px;
        }

        .tab-label {
          flex: 1;
        }

        .settings-content {
          flex: 1;
          overflow-y: auto;
          padding: ${theme.spacing.lg};
        }

        .settings-tab-content {
          max-width: 480px;
        }

        .settings-message {
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          border-radius: ${theme.borderRadius.sm};
          font-size: 12px;
          margin-bottom: ${theme.spacing.md};
        }

        .settings-message.success {
          background: rgba(34, 197, 94, 0.1);
          border: 1px solid rgba(34, 197, 94, 0.2);
          color: ${theme.colors.success};
        }

        .settings-message.error {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.2);
          color: ${theme.colors.error};
        }

        .settings-section {
          margin-bottom: ${theme.spacing.lg};
        }

        .settings-section-title {
          font-size: 13px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
          margin-bottom: ${theme.spacing.sm};
        }

        .settings-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${theme.spacing.sm} 0;
        }

        .settings-row-nested {
          padding-left: ${theme.spacing.lg};
        }

        .settings-row-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
          flex: 1;
          min-width: 0;
        }

        .settings-row-label {
          font-size: 12px;
          color: ${theme.colors.textPrimary};
        }

        .settings-row-desc {
          font-size: 11px;
          color: ${theme.colors.textMuted};
        }

        .toggle-switch {
          position: relative;
          width: 40px;
          height: 22px;
          flex-shrink: 0;
          margin-left: ${theme.spacing.sm};
        }

        .toggle-switch input {
          opacity: 0;
          width: 0;
          height: 0;
        }

        .toggle-slider {
          position: absolute;
          cursor: pointer;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: ${theme.colors.bgActive};
          border-radius: ${theme.borderRadius.full};
          transition: ${theme.transitions.fast};
        }

        .toggle-slider::before {
          content: '';
          position: absolute;
          height: 16px;
          width: 16px;
          left: 3px;
          bottom: 3px;
          background: ${theme.colors.textMuted};
          border-radius: 50%;
          transition: ${theme.transitions.fast};
        }

        .toggle-switch input:checked + .toggle-slider {
          background: ${theme.colors.accent};
        }

        .toggle-switch input:checked + .toggle-slider::before {
          transform: translateX(18px);
          background: ${theme.colors.bgPrimary};
        }

        .form-select {
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          color: ${theme.colors.textPrimary};
          font-size: 12px;
          font-family: ${theme.fonts.display};
          outline: none;
          cursor: pointer;
        }

        .form-select:focus {
          border-color: ${theme.colors.accent};
        }

        .settings-actions {
          display: flex;
          justify-content: flex-end;
          gap: ${theme.spacing.sm};
          margin-top: ${theme.spacing.lg};
          padding-top: ${theme.spacing.md};
          border-top: 1px solid ${theme.colors.border};
        }

        .settings-btn {
          padding: ${theme.spacing.xs} ${theme.spacing.md};
          border-radius: ${theme.borderRadius.sm};
          font-size: 12px;
          font-family: ${theme.fonts.display};
          cursor: pointer;
          transition: all ${theme.transitions.fast};
          border: 1px solid ${theme.colors.border};
          background: ${theme.colors.bgTertiary};
          color: ${theme.colors.textSecondary};
        }

        .settings-btn:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
        }

        .settings-btn.primary {
          background: ${theme.colors.accent};
          border-color: ${theme.colors.accent};
          color: ${theme.colors.bgPrimary};
          font-weight: 600;
        }

        .settings-btn.primary:hover {
          background: ${theme.colors.accentHover};
        }

        .settings-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .profile-header {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.md};
          margin-bottom: ${theme.spacing.lg};
          padding-bottom: ${theme.spacing.md};
          border-bottom: 1px solid ${theme.colors.border};
        }

        .profile-avatar-large {
          width: 56px;
          height: 56px;
          border-radius: ${theme.borderRadius.full};
          background: ${theme.colors.accent};
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          flex-shrink: 0;
        }

        .profile-avatar-large span {
          font-size: 18px;
          font-weight: 600;
          color: ${theme.colors.bgPrimary};
        }

        .profile-avatar-large img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .profile-header-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .profile-name {
          font-size: 16px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
        }

        .profile-role-badge {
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

        .profile-join-date {
          font-size: 11px;
          color: ${theme.colors.textMuted};
        }

        .profile-form {
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.md};
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .form-row {
          display: flex;
          gap: ${theme.spacing.md};
        }

        .form-group.half {
          flex: 1;
        }

        .form-label {
          font-size: 11px;
          color: ${theme.colors.textMuted};
          font-weight: 500;
        }

        .form-value {
          font-size: 13px;
          color: ${theme.colors.textPrimary};
          padding: ${theme.spacing.xs} 0;
        }

        .form-input {
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          color: ${theme.colors.textPrimary};
          font-size: 13px;
          font-family: ${theme.fonts.display};
          outline: none;
          transition: border-color ${theme.transitions.fast};
        }

        .form-input:focus {
          border-color: ${theme.colors.accent};
        }

        .form-textarea {
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          color: ${theme.colors.textPrimary};
          font-size: 13px;
          font-family: ${theme.fonts.display};
          outline: none;
          resize: vertical;
          transition: border-color ${theme.transitions.fast};
        }

        .form-textarea:focus {
          border-color: ${theme.colors.accent};
        }

        .profile-actions {
          display: flex;
          justify-content: flex-end;
          gap: ${theme.spacing.sm};
          margin-top: ${theme.spacing.lg};
        }

        .permissions-summary {
          margin-bottom: ${theme.spacing.md};
        }

        .permissions-count {
          font-size: 12px;
          color: ${theme.colors.textSecondary};
        }

        .permissions-count strong {
          color: ${theme.colors.accent};
        }

        .permissions-filter {
          display: flex;
          gap: ${theme.spacing.xs};
          margin-bottom: ${theme.spacing.md};
          flex-wrap: wrap;
        }

        .filter-chip {
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.full};
          color: ${theme.colors.textMuted};
          font-size: 11px;
          font-family: ${theme.fonts.display};
          cursor: pointer;
          transition: all ${theme.transitions.fast};
        }

        .filter-chip:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
        }

        .filter-chip.active {
          background: ${theme.colors.accentSubtle};
          border-color: rgba(245, 158, 11, 0.3);
          color: ${theme.colors.accent};
        }

        .permissions-list {
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.xs};
        }

        .permission-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          background: ${theme.colors.bgTertiary};
          border-radius: ${theme.borderRadius.sm};
          transition: background ${theme.transitions.fast};
        }

        .permission-item:hover {
          background: ${theme.colors.bgHover};
        }

        .permission-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
          flex: 1;
          min-width: 0;
        }

        .permission-name {
          font-size: 12px;
          color: ${theme.colors.textPrimary};
          font-weight: 500;
        }

        .permission-desc {
          font-size: 11px;
          color: ${theme.colors.textMuted};
        }

        .permission-category {
          font-size: 10px;
          color: ${theme.colors.textDisabled};
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: ${theme.spacing.sm};
          margin-bottom: ${theme.spacing.lg};
        }

        .stat-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          padding: ${theme.spacing.md};
          background: ${theme.colors.bgTertiary};
          border-radius: ${theme.borderRadius.md};
          text-align: center;
        }

        .stat-card-icon {
          font-size: 18px;
        }

        .stat-card-value {
          font-family: ${theme.fonts.mono};
          font-size: 18px;
          font-weight: 600;
          color: ${theme.colors.accent};
        }

        .stat-card-label {
          font-size: 10px;
          color: ${theme.colors.textMuted};
        }

        .stats-section {
          margin-bottom: ${theme.spacing.lg};
        }

        .storage-bar-wrapper {
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.xs};
        }

        .storage-bar-bg {
          width: 100%;
          height: 8px;
          background: ${theme.colors.bgActive};
          border-radius: ${theme.borderRadius.full};
          overflow: hidden;
        }

        .storage-bar-fill {
          height: 100%;
          background: ${theme.colors.accent};
          border-radius: ${theme.borderRadius.full};
          transition: width 0.3s ease;
        }

        .storage-info {
          display: flex;
          justify-content: space-between;
          font-size: 11px;
          color: ${theme.colors.textMuted};
        }

        .storage-detail-card {
          padding: ${theme.spacing.md};
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.md};
        }

        .storage-overview {
          margin-bottom: ${theme.spacing.md};
        }

        .storage-breakdown {
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.sm};
          margin-bottom: ${theme.spacing.md};
          padding-top: ${theme.spacing.sm};
          border-top: 1px solid ${theme.colors.border};
        }

        .breakdown-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: ${theme.spacing.xs} 0;
        }

        .breakdown-label {
          font-size: 12px;
          color: ${theme.colors.textSecondary};
        }

        .breakdown-value {
          font-size: 12px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
          font-family: ${theme.fonts.mono};
        }

        .storage-actions {
          display: flex;
          flex-wrap: wrap;
          gap: ${theme.spacing.sm};
          padding-top: ${theme.spacing.sm};
          border-top: 1px solid ${theme.colors.border};
        }

        .storage-action-btn {
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          font-size: 11px;
          border-radius: ${theme.borderRadius.sm};
          border: 1px solid ${theme.colors.border};
          background: ${theme.colors.bgSecondary};
          color: ${theme.colors.textSecondary};
          cursor: pointer;
          transition: all ${theme.transitions.fast};
        }

        .storage-action-btn:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
        }

        .storage-action-btn.danger {
          color: ${theme.colors.error};
          border-color: rgba(239, 68, 68, 0.2);
        }

        .storage-action-btn.danger:hover {
          background: rgba(239, 68, 68, 0.1);
        }

        .storage-warning {
          margin-top: ${theme.spacing.md};
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          background: rgba(245, 158, 11, 0.1);
          border: 1px solid rgba(245, 158, 11, 0.2);
          border-radius: ${theme.borderRadius.sm};
          font-size: 11px;
          color: ${theme.colors.warning};
          line-height: 1.5;
        }

        .design-type-list {
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.sm};
        }

        .design-type-item {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
        }

        .design-type-name {
          font-size: 12px;
          color: ${theme.colors.textSecondary};
          width: 80px;
          flex-shrink: 0;
        }

        .design-type-bar-wrapper {
          flex: 1;
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
        }

        .design-type-bar-bg {
          flex: 1;
          height: 6px;
          background: ${theme.colors.bgActive};
          border-radius: ${theme.borderRadius.full};
          overflow: hidden;
        }

        .design-type-bar-fill {
          height: 100%;
          background: ${theme.colors.accent};
          border-radius: ${theme.borderRadius.full};
          transition: width 0.3s ease;
        }

        .design-type-count {
          font-family: ${theme.fonts.mono};
          font-size: 11px;
          color: ${theme.colors.textMuted};
          width: 30px;
          text-align: right;
          flex-shrink: 0;
        }

        .activity-chart {
          display: flex;
          align-items: flex-end;
          gap: ${theme.spacing.sm};
          height: 120px;
          padding-top: ${theme.spacing.sm};
        }

        .activity-bar-wrapper {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: ${theme.spacing.xs};
          height: 100%;
        }

        .activity-bar {
          width: 100%;
          min-height: 4px;
          background: ${theme.colors.accent};
          border-radius: ${theme.borderRadius.sm} ${theme.borderRadius.sm} 0 0;
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding-top: 2px;
          transition: height 0.3s ease;
          position: relative;
        }

        .activity-bar-value {
          font-family: ${theme.fonts.mono};
          font-size: 9px;
          color: ${theme.colors.bgPrimary};
          font-weight: 600;
        }

        .activity-bar-label {
          font-size: 10px;
          color: ${theme.colors.textMuted};
        }

        .theme-options {
          display: flex;
          gap: ${theme.spacing.sm};
        }

        .theme-option {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: ${theme.spacing.xs};
          padding: ${theme.spacing.md};
          background: ${theme.colors.bgTertiary};
          border: 2px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.md};
          color: ${theme.colors.textSecondary};
          font-size: 12px;
          font-family: ${theme.fonts.display};
          cursor: pointer;
          transition: all ${theme.transitions.fast};
        }

        .theme-option:hover {
          border-color: ${theme.colors.bgActive};
          color: ${theme.colors.textPrimary};
        }

        .theme-option.active {
          border-color: ${theme.colors.accent};
          color: ${theme.colors.accent};
          background: ${theme.colors.accentSubtle};
        }

        .theme-option-icon {
          font-size: 20px;
        }

        .accent-colors {
          display: flex;
          gap: ${theme.spacing.sm};
        }

        .accent-color-btn {
          width: 32px;
          height: 32px;
          border-radius: ${theme.borderRadius.full};
          border: 2px solid transparent;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all ${theme.transitions.fast};
          color: white;
          font-size: 14px;
          font-weight: bold;
        }

        .accent-color-btn:hover {
          transform: scale(1.1);
        }

        .accent-color-btn.active {
          border-color: ${theme.colors.textPrimary};
          box-shadow: 0 0 0 2px ${theme.colors.bgSecondary};
        }

        @media (max-width: 600px) {
          .user-settings-panel {
            width: 100vw;
            max-height: 100vh;
            border-radius: 0;
          }

          .settings-panel-body {
            flex-direction: column;
          }

          .settings-sidebar {
            width: 100%;
            border-right: none;
            border-bottom: 1px solid ${theme.colors.border};
            display: flex;
            overflow-x: auto;
            padding: 0;
          }

          .settings-tab-btn {
            flex-shrink: 0;
            border-right: none;
            border-bottom: 2px solid transparent;
            padding: ${theme.spacing.sm} ${theme.spacing.md};
          }

          .settings-tab-btn.active {
            border-right: none;
            border-bottom-color: ${theme.colors.accent};
          }

          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </div>
  )
}
