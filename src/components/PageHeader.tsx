import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useTheme } from '@emotion/react'
import { IconButton, Text } from '.'

export const BackButton = () => {
  const navigate = useNavigate()
  return <IconButton name="arrow-left" color="text" onPress={() => navigate(-1)} />
}

export const PageHeader = ({
  title,
  actions,
}: {
  title: React.ReactNode
  actions?: React.ReactNode
}) => {
  const theme = useTheme()
  return (
    <header
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: theme.spacing.s,
        padding: theme.spacing.m,
        backgroundColor: theme.colors.headerBackground,
      }}>
      <BackButton />
      <Text variant="primary" size="large" style={{ flex: 1 }}>
        {title}
      </Text>
      {actions && (
        <div style={{ display: 'flex', gap: theme.spacing.m }}>{actions}</div>
      )}
    </header>
  )
}
export default PageHeader