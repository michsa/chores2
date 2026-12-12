import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { useTheme } from '@emotion/react'
import MainMenu from './components/MainMenu'
import { IconButton } from './components'
import { useMediaQuery } from './useMediaQuery'

// screens at or above this width get the persistent sidebar; below it, the
// menu becomes an overlay drawer toggled by a floating hamburger
const WIDE = '(min-width: 760px)'

export const AppLayout = () => {
  const theme = useTheme()
  const isWide = useMediaQuery(WIDE)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const closeDrawer = () => setDrawerOpen(false)

  const mainMenu = <MainMenu onNavigate={isWide ? undefined : closeDrawer} />

  if (isWide) {
    return (
      <div style={{ display: 'flex', minHeight: '100vh' }}>
        <aside
          style={{
            width: 240,
            flexShrink: 0,
            borderRight: `1px solid ${theme.colors.underline}`,
            backgroundColor: theme.colors.background,
          }}>
          {mainMenu}
        </aside>
        <main style={{ flex: 1, minWidth: 0 }}>
          <Outlet />
        </main>
      </div>
    )
  }

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      <IconButton
        name="menu"
        variant="primary"
        onPress={() => setDrawerOpen(true)}
        containerStyle={{
          position: 'fixed',
          top: theme.spacing.m,
          left: theme.spacing.m,
          zIndex: 20,
        }}
      />
      <main>
        <Outlet />
      </main>
      {drawerOpen && (
        <>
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
          <aside
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              bottom: 0,
              width: 240,
              overflowY: 'auto',
              backgroundColor: theme.colors.background,
              zIndex: 31,
            }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                paddingTop: theme.spacing.m,
                paddingRight: theme.spacing.m,
              }}>
              <IconButton name="x" size="large" onPress={closeDrawer} />
            </div>
            {mainMenu}
          </aside>
        </>
      )}
    </div>
  )
}

export default AppLayout