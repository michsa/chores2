import React from 'react'
import { useTheme } from '@emotion/react'

// web stand-in for react-native's Switch
export const Switch = ({
  value,
  onChange,
}: {
  value: boolean
  onChange: (value: boolean) => void
}) => {
  const theme = useTheme()
  return (
    <button
      type="button"
      role="switch"
      aria-checked={value}
      onClick={() => onChange(!value)}
      style={{
        flexShrink: 0,
        width: 40,
        height: 22,
        borderRadius: 11,
        border: 'none',
        background: value ? theme.colors.accent : theme.colors.underline,
        position: 'relative',
        cursor: 'pointer',
        transition: 'background 0.15s',
      }}>
      <span
        style={{
          position: 'absolute',
          top: 2,
          left: value ? 20 : 2,
          width: 18,
          height: 18,
          borderRadius: 9,
          background: theme.isDark ? theme.colors.foreground : '#fff',
          transition: 'left 0.15s',
        }}
      />
    </button>
  )
}
export default Switch