import React, { ReactNode } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { useMediaQuery } from '../useMediaQuery'
import { Text, Box, Scrollable, Screen, TabBar, TabButton } from '../components'
import { MultiTaskTab } from '../pages/MultiTaskView'

export type TabItem = {
  id: MultiTaskTab | string
  label: string
  content: ReactNode
  route: string
}

type ResponsiveTabsProps = { tabs: TabItem[]; activeTabId: string }

const ResponsiveTabs = ({ tabs, activeTabId }: ResponsiveTabsProps) => {
  const navigate = useNavigate()
  const isWide = useMediaQuery('(min-width: 760px)')
  const activeTab = tabs.find(t => t.id === activeTabId)

  return isWide ? (
    <Box flex={1} display="flex" direction="row" gap="m" padding="m" minHeight={0}>
      {tabs.map(tab => (
        <Scrollable key={tab.id} flex={1}>
          {tab.content}
        </Scrollable>
      ))}
    </Box>
  ) : (
    <Screen>
      <Scrollable flex={1}>{activeTab?.content}</Scrollable>
      <TabBar>
        {tabs.map(tab => (
          <TabButton
            key={tab.id}
            active={activeTabId === tab.id}
            onClick={() => navigate(tab.route, { replace: true })}>
            <Text
              color={activeTabId === tab.id ? 'background' : 'text'}
              size="small"
              weight="bold"
              transform="uppercase">
              {tab.label}
            </Text>
          </TabButton>
        ))}
      </TabBar>
    </Screen>
  )
}

export default ResponsiveTabs
