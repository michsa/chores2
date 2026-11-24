import { useState } from 'react'
import {
  Button,
  Card,
  Divider,
  Icon,
  IconButton,
  NumberInput,
  Picker,
  Row,
  SpacedList,
  Text,
} from './components'

// temporary dev page to exercise the ported primitive components;
// will be replaced by the task list view
function App() {
  const [count, setCount] = useState(0)
  const [points, setPoints] = useState<number | undefined>(5)
  const [selected, setSelected] = useState('a')
  return (
    <main style={{ maxWidth: 480, margin: '0 auto', padding: 16 }}>
      <SpacedList spacing="l">
        <Text variant="primary" size="large">
          Chores
        </Text>
        <Text>Component gallery (temporary dev page)</Text>
        <Card>
          <SpacedList>
            <Row>
              <Icon name="check-circle" color="accent" size="large" />
              <Text>react-icons render</Text>
              <IconButton name="pin" onPress={() => setCount(c => c + 1)} />
            </Row>
            <Divider />
            <Button title="Button" icon="plus" onPress={() => setCount(c => c + 1)} />
            <Text>count: {count}</Text>
            <Row>
              <Text style={{ minWidth: 80 }}>Points</Text>
              <NumberInput value={points} onChangeText={setPoints} allowEmpty />
            </Row>
            <Picker
              selectedValue={selected}
              onValueChange={setSelected}
              options={[
                { label: 'One', value: 'a' },
                { label: 'Two', value: 'b' },
              ]}
            />
          </SpacedList>
        </Card>
        <Text variant="tag">tag variant</Text>
      </SpacedList>
    </main>
  )
}

export default App
