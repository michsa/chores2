import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useTheme } from '@emotion/react'
import { startCase } from 'lodash'
import { name, version } from '../../package.json'
import { getFilters } from '../redux/selectors'
import { useSelector } from '../hooks'
import { Button, Text, IconButton } from '.'

/**
 * App-wide navigation (the old drawer). Rendered as a persistent sidebar on
 * wide screens and an overlay drawer on narrow ones (see AppLayout).
 * `onNavigate` lets the layout close the narrow drawer after a link is chosen.
 */
export const MainMenu = ({
  onNavigate,
  onClose,
}: {
  onNavigate?: () => void
  onClose?: () => void
}) => {
  const theme = useTheme()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const filters = useSelector(getFilters)

  const go = (to: string) => {
    onNavigate?.()
    navigate(to)
  }

  const filterList = Object.values(filters).sort((a, b) =>
    a.name < b.name ? -1 : a.name > b.name ? 1 : 0,
  )
  const activeFilter = pathname.startsWith('/tasks/')
    ? pathname.split('/')[2]
    : undefined

  const linkStyle = (active: boolean): React.CSSProperties => ({
    display: 'block',
    padding: `${theme.spacing.s}px ${theme.spacing.m}px`,
    borderRadius: theme.spacing.s,
    color: theme.colors.primaryText,
    textDecoration: 'none',
    background: active ? theme.colors.highlight : 'transparent',
  })

  return (
    <nav
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing.s,
        padding: theme.spacing.m,
        boxSizing: 'border-box',
      }}>
      <div
        style={{
          marginBottom: theme.spacing.s,
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: theme.spacing.m,
          }}>
          <Text variant="primary" size="large" color="accent">
            {name}
          </Text>
          <Text size="small" color="placeholderText">
            v{version}
          </Text>
        </div>
        {onClose && <IconButton name="x" size="large" onPress={onClose} />}
      </div>

      <Button title="New Task" icon="plus" onPress={() => go('/task/new')} />

      <Text color="placeholderText">FILTERS</Text>
      {filterList.map(f => (
        <Link
          key={f.id}
          to={`/tasks/${f.id}`}
          onClick={onNavigate}
          style={linkStyle(f.id === activeFilter)}>
          {startCase(f.name)}
        </Link>
      ))}

      <hr />

      <Link to="/tags" onClick={onNavigate} style={linkStyle(false)}>
        Tags
      </Link>
      <Link to="/settings" onClick={onNavigate} style={linkStyle(false)}>
        Settings
      </Link>
      <Link to="/about" onClick={onNavigate} style={linkStyle(false)}>
        About
      </Link>
    </nav>
  )
}
export default MainMenu
