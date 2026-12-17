import React from 'react'
import { version } from '../../package.json'
import { SpacedList, Text, Box } from '../components'

const About = () => (
  <Box padding="l">
    <SpacedList spacing="s">
      <Text variant="primary">Chores</Text>
      <Text>Version {version}</Text>
      <Text variant="property">
        A progressive web app for managing recurring and one-off tasks, tracking
        completions and points. Rebuilt for the web from the original React
        Native app.
      </Text>
    </SpacedList>
  </Box>
)

export default About
