import React, { ReactNode } from 'react'
import { useTheme } from '@emotion/react'
import { useMediaQuery } from '../useMediaQuery'
import { Text } from '../components'
import { MultiTaskTab } from '../pages/MultiTaskView'

export type TabItem = {
  id: MultiTaskTab | string
  label: string
  content: ReactNode
}

type ResponsiveTabsProps = {
  tabs: TabItem[]
  activeTabId: string
  onTabChange: (id: string) => void
}

const ResponsiveTabs = ({
  tabs,
  activeTabId,
  onTabChange
}: ResponsiveTabsProps) => {
  const theme = useTheme()
  const isWide = useMediaQuery('(min-width: 760px)')
  const activeTab = tabs.find(t => t.id === activeTabId)

  return isWide ? (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'row',
        gap: theme.spacing.m,
        padding: theme.spacing.m,
        minHeight: 0
      }}>
      {tabs.map(tab => (
        <div key={tab.id} style={{ flex: 1, overflowY: 'auto', minHeight: 0 }}>
          {tab.content}
        </div>
      ))}
    </div>
  ) : (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        minHeight: 0
      }}>
      <div style={{ flex: 1, overflowY: 'auto', minHeight: 0 }}>
        {activeTab?.content}
      </div>
      <div
        style={{
          flexShrink: 0,
          display: 'flex',
          borderTop: `1px solid ${theme.colors.underline}`,
          backgroundColor: theme.colors.background
        }}>
        {tabs.map(tab => {
          const isActive = activeTabId === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              style={{
                flex: 1,
                minHeight: 64,
                backgroundColor: isActive
                  ? theme.colors.accent
                  : theme.colors.foreground,
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
              <Text
                color={isActive ? 'background' : 'text'}
                size="small"
                style={{ textTransform: 'uppercase', fontWeight: 'bold' }}>
                {tab.label}
              </Text>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default ResponsiveTabs
