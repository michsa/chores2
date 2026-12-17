import React from 'react'
import { useNavigate } from 'react-router-dom'
import { IconButton, Text, AppHeader, Box, Row } from '.'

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
}) => (
  <AppHeader>
    <BackButton />
    <Box flex={1} minWidth={0}>
      <Text variant="primary" size="large">
        {title}
      </Text>
    </Box>
    {actions && (
      <Row gap="m">
        {actions}
      </Row>
    )}
  </AppHeader>
)
export default PageHeader
