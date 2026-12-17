prefer concise code. eg:

```
// good:
navigate(`/task/${id}${tabId === 'metrics' ? '/metrics' : ''}`)

// bad:
if (tabId === 'metrics') {
  navigate(`/task/${id}/metrics`)
} else {
  navigate(`/task/${id}`)
}
```
