import React from 'react'
import { useParams } from 'react-router-dom'
import { SpacedList, Text } from '../components'

// placeholder until the metrics view is ported
const SingleTaskMetrics = () => {
  const { id } = useParams()
  return (
    <SpacedList style={{ padding: 16 }}>
      <Text variant="primary">Metrics for task {id}</Text>
      <Text>Coming soon.</Text>
    </SpacedList>
  )
}

export default SingleTaskMetrics