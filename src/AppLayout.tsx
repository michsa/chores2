import React, { useState } from 'react'
import { Outlet, useLocation, useMatches } from 'react-router-dom'
import MainMenu from './components/MainMenu'
import {
  IconButton,
  IconButtonProps,
  Text,
  BackButton,
  AppRoot,
  AppSidebar,
  AppBody,
  AppHeader,
  AppMain,
  Box,
} from './components'
import { useMediaQuery } from './useMediaQuery'
import {
  HeaderRuntimeProvider,
  useHeaderRuntime,
  RouteHandle,
  HeaderAction,
} from './header'

// screens at or above this width get the persistent sidebar; below it, the
// menu becomes an overlay drawer
const WIDE = '(min-width: 760px)'

const Shell = () => {
  const isWide = useMediaQuery(WIDE)
  const { pathname } = useLocation()
  const { title: runtimeTitle, handlers } = useHeaderRuntime()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const closeDrawer = () => setDrawerOpen(false)

  // the current route's `handle` declares its header (title/actions)
  const matches = useMatches()
  const handle = (matches[matches.length - 1]?.handle ?? {}) as RouteHandle
  const header = handle.header
  const effectiveTitle = header?.title ?? runtimeTitle ?? ''

  const closeMenu = isWide ? undefined : closeDrawer
  const showMenu = isWide || drawerOpen

  const actionProps = (
    a: HeaderAction,
  ): Pick<IconButtonProps, 'color' | 'variant' | 'size'> => ({
    color: a.color,
    variant: a.variant,
    size: a.size,
  })

  // Detail pages (`/task/...`) always get a back button. Root pages get the
  // hamburger only when narrow (in widescreen the sidebar provides nav), and
  // the hamburger is styled like the back arrow (no background).
  const isDetail = pathname.startsWith('/task/')
  const leading = isDetail ? (
    <BackButton />
  ) : isWide ? null : (
    <IconButton
      name="menu"
      color="text"
      size="large"
      onPress={() => setDrawerOpen(true)}
    />
  )

  return (
    <AppRoot>
      {showMenu && (
        <AppSidebar $isWide={isWide}>
          <MainMenu onNavigate={closeMenu} onClose={closeMenu} />
        </AppSidebar>
      )}

      <AppBody $isWide={isWide}>
        <AppHeader>
          {leading}
          <Box flex={1} minWidth={0}>
            <Text variant="primary" size="large">
              {effectiveTitle}
            </Text>
          </Box>
          {header?.actions?.map(a => (
            <IconButton
              key={a.id}
              name={a.name}
              onPress={() => handlers[a.id]?.()}
              {...actionProps(a)}
            />
          ))}
        </AppHeader>
        <AppMain>
          <Outlet />
        </AppMain>
      </AppBody>
    </AppRoot>
  )
}

export const AppLayout = () => (
  <HeaderRuntimeProvider>
    <Shell />
  </HeaderRuntimeProvider>
)

export default AppLayout
