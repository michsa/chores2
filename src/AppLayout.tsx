import React, { useState } from 'react'
import { Outlet, useLocation, useMatches } from 'react-router-dom'
import { useTheme } from '@emotion/react'
import MainMenu from './components/MainMenu'
import { IconButton, IconButtonProps, Text, BackButton } from './components'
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
const MENU_WIDTH = 240

const Shell = () => {
  const theme = useTheme()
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
    a: HeaderAction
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
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      {showMenu && (
        <>
          {!isWide && (
            <div
              onClick={closeDrawer}
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                zIndex: 30,
              }}
            />
          )}
          <aside
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              bottom: 0,
              width: MENU_WIDTH,
              overflowY: 'auto',
              backgroundColor: theme.colors.background,
              borderRight: `1px solid ${theme.colors.underline}`,
              ...(isWide
                ? {}
                : { zIndex: 31, boxShadow: '0 0 16px rgba(0, 0, 0, 0.4)' }),
            }}>
            <MainMenu onNavigate={closeMenu} onClose={closeMenu} />
          </aside>
        </>
      )}

      <div style={{ minHeight: '100vh', marginLeft: isWide ? MENU_WIDTH : 0 }}>
        <header
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing.s,
            padding: theme.spacing.m,
            backgroundColor: theme.colors.headerBackground,
          }}>
          {leading}
          <Text variant="primary" size="large" style={{ flex: 1, minWidth: 0 }}>
            {effectiveTitle}
          </Text>
          {header?.actions?.map(a => (
            <IconButton
              key={a.id}
              name={a.name}
              onPress={() => handlers[a.id]?.()}
              {...actionProps(a)}
            />
          ))}
        </header>
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export const AppLayout = () => (
  <HeaderRuntimeProvider>
    <Shell />
  </HeaderRuntimeProvider>
)

export default AppLayout