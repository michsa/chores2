import React from 'react'
import styled from '@emotion/styled'

const Track = styled('button', {
  shouldForwardProp: prop => prop !== '$value',
})<{ $value?: boolean }>(({ theme, $value }) => ({
  flexShrink: 0,
  width: 40,
  height: 22,
  borderRadius: 11,
  border: 'none',
  background: $value ? theme.colors.accent : theme.colors.underline,
  position: 'relative',
  cursor: 'pointer',
  transition: 'background 0.15s',
}))

const Thumb = styled('span', {
  shouldForwardProp: prop => prop !== '$value',
})<{ $value?: boolean }>(({ theme, $value }) => ({
  position: 'absolute',
  top: 2,
  left: $value ? 20 : 2,
  width: 18,
  height: 18,
  borderRadius: 9,
  background: theme.isDark ? theme.colors.foreground : '#fff',
  transition: 'left 0.15s',
}))

export const Switch = ({
  value,
  onChange,
}: {
  value: boolean
  onChange: (value: boolean) => void
}) => (
  <Track
    type="button"
    role="switch"
    aria-checked={value}
    onClick={() => onChange(!value)}
    $value={value}>
    <Thumb $value={value} />
  </Track>
)
export default Switch
