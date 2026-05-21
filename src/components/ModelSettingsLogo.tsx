import { theme } from '../theme'

interface ModelSettingsLogoProps {
  size?: number
  variant?: 'default' | 'large' | 'icon'
}

export function ModelSettingsLogo({ size = 18, variant = 'default' }: ModelSettingsLogoProps) {
  const accentColor = theme.colors.accent

  if (variant === 'icon') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: 'block' }}
      >
        <circle cx="12" cy="12" r="4" stroke={accentColor} strokeWidth="1.5" fill="none" />
        <circle cx="12" cy="12" r="1.5" fill={accentColor} />
        <path
          d="M12 3V6M12 18V21M3 12H6M18 12H21M5.6 5.6L7.8 7.8M16.2 16.2L18.4 18.4M5.6 18.4L7.8 16.2M16.2 7.8L18.4 5.6"
          stroke={accentColor}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="12" cy="3" r="1" fill={accentColor} opacity="0.5" />
        <circle cx="12" cy="21" r="1" fill={accentColor} opacity="0.5" />
        <circle cx="3" cy="12" r="1" fill={accentColor} opacity="0.5" />
        <circle cx="21" cy="12" r="1" fill={accentColor} opacity="0.5" />
      </svg>
    )
  }

  if (variant === 'large') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: 'block' }}
      >
        <defs>
          <linearGradient id="logoGrad" x1="0" y1="0" x2="120" y2="120">
            <stop offset="0%" stopColor={accentColor} />
            <stop offset="100%" stopColor={accentColor} stopOpacity="0.6" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect
          x="4"
          y="4"
          width="112"
          height="112"
          rx="24"
          fill={theme.colors.bgSecondary}
          stroke={accentColor}
          strokeWidth="2"
          opacity="0.3"
        />

        <circle cx="60" cy="60" r="20" stroke="url(#logoGrad)" strokeWidth="2.5" fill="none" filter="url(#glow)" />
        <circle cx="60" cy="60" r="8" fill={accentColor} />

        <path
          d="M60 15V30M60 90V105M15 60H30M90 60H105M28 28L38 38M82 82L92 92M28 92L38 82M82 38L92 28"
          stroke={accentColor}
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        <circle cx="60" cy="15" r="4" fill={accentColor} opacity="0.6" />
        <circle cx="60" cy="105" r="4" fill={accentColor} opacity="0.6" />
        <circle cx="15" cy="60" r="4" fill={accentColor} opacity="0.6" />
        <circle cx="105" cy="60" r="4" fill={accentColor} opacity="0.6" />
        <circle cx="28" cy="28" r="3" fill={accentColor} opacity="0.4" />
        <circle cx="92" cy="92" r="3" fill={accentColor} opacity="0.4" />
        <circle cx="28" cy="92" r="3" fill={accentColor} opacity="0.4" />
        <circle cx="92" cy="28" r="3" fill={accentColor} opacity="0.4" />

        <circle cx="45" cy="45" r="2" fill={accentColor} opacity="0.3" />
        <circle cx="75" cy="45" r="2" fill={accentColor} opacity="0.3" />
        <circle cx="45" cy="75" r="2" fill={accentColor} opacity="0.3" />
        <circle cx="75" cy="75" r="2" fill={accentColor} opacity="0.3" />
      </svg>
    )
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'block' }}
    >
      <circle cx="12" cy="12" r="3.5" stroke={accentColor} strokeWidth="1.5" fill="none" />
      <circle cx="12" cy="12" r="1.5" fill={accentColor} />
      <path
        d="M12 2.5V5.5M12 18.5V21.5M2.5 12H5.5M18.5 12H21.5M5.4 5.4L7.5 7.5M16.5 16.5L18.6 18.6M5.4 18.6L7.5 16.5M16.5 7.5L18.6 5.4"
        stroke={accentColor}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="12" cy="2.5" r="1" fill={accentColor} opacity="0.6" />
      <circle cx="12" cy="21.5" r="1" fill={accentColor} opacity="0.6" />
      <circle cx="2.5" cy="12" r="1" fill={accentColor} opacity="0.6" />
      <circle cx="21.5" cy="12" r="1" fill={accentColor} opacity="0.6" />
    </svg>
  )
}
