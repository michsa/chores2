import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { useTheme } from '@emotion/react'
import MainMenu from './components/MainMenu'
import { IconButton } from './components'
import { useMediaQuery } from './useMediaQuery'

// screens at or above this width get the persistent sidebar; below it, the
// menu becomes an overlay drawer toggled by a floating hamburger
const WIDE = '(min-width: 760px)'
const MENU_WIDTH = 240

export const AppLayout = () => {
  const theme = useTheme()
  const isWide = useMediaQuery(WIDE)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const closeDrawer = () => setDrawerOpen(false)

  // in widescreen the menu can't be closed; on narrow it's a dismissible drawer
  const closeMenu = isWide ? undefined : closeDrawer

  const showMenu = isWide || drawerOpen

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      {!isWide && (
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
      )}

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
          {/* the same aside either docked (pushes content right) or overlaid */}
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

      <div
        style={{
          minHeight: '100vh',
          marginLeft: isWide ? MENU_WIDTH : 0,
        }}>
        <Outlet />
      </div>
    </div>
  )
}

export default AppLayout