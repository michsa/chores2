import React from 'react'
import { version } from '../../package.json'
import { PageHeader, SpacedList, Text } from '../components'

const About = () => (
  <div>
    <PageHeader title="About" />
    <SpacedList style={{ padding: 16 }} spacing="s">
      <Text variant="primary">Chores</Text>
      <Text>Version {version}</Text>
      <Text variant="property">
        A progressive web app for managing recurring and one-off tasks, tracking
        completions and points. Rebuilt for the web from the original React
        Native app.
      </Text>
    </SpacedList>
  </div>
)

export default About