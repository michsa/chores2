import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { startCase } from 'lodash'
import { name, version } from '../../package.json'
import { getFilters } from '../redux/selectors'
import { useSelector } from '../hooks'
import { Button, Text, IconButton, Row, Column, MenuLink, Divider } from '.'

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

  return (
    <Column padding="m" gap="s" as="nav">
      <Row justify="space-between" marginBottom="s">
        <Row gap="m" align="baseline">
          <Text variant="primary" size="large" color="accent">
            {name}
          </Text>
          <Text size="small" color="placeholderText">
            v{version}
          </Text>
        </Row>
        {onClose && <IconButton name="x" size="large" onPress={onClose} />}
      </Row>

      <Button title="New Task" icon="plus" onPress={() => go('/task/new')} />

      <Text color="placeholderText">FILTERS</Text>
      {filterList.map(f => (
        <MenuLink
          key={f.id}
          to={`/tasks/${f.id}`}
          onClick={onNavigate}
          $active={f.id === activeFilter}>
          {startCase(f.name)}
        </MenuLink>
      ))}

      <Divider />

      <MenuLink to="/tags" onClick={onNavigate}>
        Tags
      </MenuLink>
      <MenuLink to="/settings" onClick={onNavigate}>
        Settings
      </MenuLink>
      <MenuLink to="/about" onClick={onNavigate}>
        About
      </MenuLink>
    </Column>
  )
}
export default MainMenu
