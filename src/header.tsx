import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { IconName } from './components/Icon'
import { Theme } from './theme'

// ---- route-declared header metadata (attached to routes via react-router `handle`) ----

export type HeaderAction = {
  id: string
  name: IconName
  color?: keyof Theme['colors']
  variant?: 'default' | 'primary'
  size?: keyof Theme['iconSizes']
}
export type RouteHandle = {
  header?: {
    /** Static title; when absent the page supplies one via usePageHeaderTitle. */
    title?: string
    /** Action buttons; pages wire up their onPress via usePageHeaderAction. */
    actions?: HeaderAction[]
  }
}

// ---- runtime bits the pages supply (dynamic titles + action handlers) ----

type HeaderRuntime = {
  title: string | undefined
  setTitle: (title: string | undefined) => void
  handlers: Record<string, () => void>
  setHandler: (id: string, handler?: () => void) => void
}

const HeaderRuntimeContext = createContext<HeaderRuntime>({
  title: undefined,
  setTitle: () => {},
  handlers: {},
  setHandler: () => {},
})

export const useHeaderRuntime = () => useContext(HeaderRuntimeContext)

export const HeaderRuntimeProvider = ({
  children,
}: {
  children: React.ReactNode
}) => {
  const [title, setTitleState] = useState<string | undefined>(undefined)
  const [handlers, setHandlers] = useState<Record<string, () => void>>({})

  const setTitle = useCallback((t: string | undefined) => setTitleState(t), [])
  const setHandler = useCallback((id: string, handler?: () => void) => {
    setHandlers(prev => {
      const next = { ...prev }
      if (handler) next[id] = handler
      else delete next[id]
      return next
    })
  }, [])

  const value = useMemo(
    () => ({ title, setTitle, handlers, setHandler }),
    [title, setTitle, handlers, setHandler]
  )
  return (
    <HeaderRuntimeContext.Provider value={value}>
      {children}
    </HeaderRuntimeContext.Provider>
  )
}

/**
 * Provide the data-driven title for a page whose header title depends on
 * runtime data (e.g. a task or filter name). The styling is owned by the shell.
 * Clears its value on unmount so a later static-title page doesn't inherit it.
 */
export const usePageHeaderTitle = (title: string) => {
  const { setTitle } = useContext(HeaderRuntimeContext)
  useLayoutEffect(() => {
    setTitle(title)
    return () => setTitle(undefined)
  }, [title, setTitle])
}

/**
 * Wire the onPress for a route-declared header action. The handler is kept in a
 * ref so the button always invokes the latest closure (important for
 * form-submit actions whose state changes as the user types).
 */
export const usePageHeaderAction = (id: string, handler: () => void) => {
  const { setHandler } = useContext(HeaderRuntimeContext)
  const handlerRef = useRef(handler)
  handlerRef.current = handler
  useEffect(() => {
    setHandler(id, () => handlerRef.current())
    return () => setHandler(id, undefined)
  }, [id, setHandler])
}