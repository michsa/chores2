import React, { Children, ComponentType } from 'react'
import styled from '@emotion/styled'
import { Link } from 'react-router-dom'
import { Theme } from '../theme'

// ---------------------------------------------------------------------------
// Theme helpers
// ---------------------------------------------------------------------------

export type SpacingProp = keyof Theme['spacing'] | number | string
export type ColorProp = keyof Theme['colors'] | string

export const resolveSpace = (
  theme: Theme,
  value?: SpacingProp,
): number | string | undefined => {
  if (value === undefined) return undefined
  if (typeof value === 'number') return value
  if (typeof value === 'string' && value in theme.spacing) {
    return theme.spacing[value as keyof Theme['spacing']]
  }
  return value
}

export const resolveColor = (
  theme: Theme,
  value?: ColorProp,
): string | undefined => {
  if (value === undefined) return undefined
  if (typeof value === 'string' && value in theme.colors) {
    return theme.colors[value as keyof Theme['colors']]
  }
  return value
}

// ---------------------------------------------------------------------------
// Box — low-level layout primitive
// ---------------------------------------------------------------------------

export type BoxProps = {
  flex?: number | string
  grow?: number | string
  shrink?: number
  basis?: string
  display?: 'flex' | 'block' | 'inline-flex' | 'inline'
  direction?: 'row' | 'column'
  gap?: SpacingProp
  rowGap?: SpacingProp
  columnGap?: SpacingProp
  align?: React.CSSProperties['alignItems']
  alignSelf?: React.CSSProperties['alignSelf']
  justify?: React.CSSProperties['justifyContent']
  wrap?: React.CSSProperties['flexWrap']
  padding?: SpacingProp
  paddingX?: SpacingProp
  paddingY?: SpacingProp
  paddingTop?: SpacingProp
  paddingBottom?: SpacingProp
  paddingLeft?: SpacingProp
  paddingRight?: SpacingProp
  margin?: SpacingProp
  marginX?: SpacingProp
  marginY?: SpacingProp
  marginTop?: SpacingProp
  marginBottom?: SpacingProp
  marginLeft?: SpacingProp
  marginRight?: SpacingProp
  backgroundColor?: ColorProp
  color?: ColorProp
  borderRadius?: SpacingProp
  border?: string
  borderTop?: string
  borderBottom?: string
  borderLeft?: string
  borderRight?: string
  borderTopWidth?: SpacingProp
  borderTopStyle?: React.CSSProperties['borderTopStyle']
  borderRightWidth?: SpacingProp
  borderRightStyle?: React.CSSProperties['borderRightStyle']
  borderBottomWidth?: SpacingProp
  borderBottomStyle?: React.CSSProperties['borderBottomStyle']
  borderLeftWidth?: SpacingProp
  borderLeftStyle?: React.CSSProperties['borderLeftStyle']
  borderColor?: ColorProp
  borderTopColor?: ColorProp
  borderRightColor?: ColorProp
  borderBottomColor?: ColorProp
  borderLeftColor?: ColorProp
  borderWidth?: SpacingProp
  borderStyle?: React.CSSProperties['borderStyle']
  minHeight?: number | string
  maxHeight?: number | string
  height?: number | string
  width?: number | string
  minWidth?: number | string
  maxWidth?: number | string
  overflow?: React.CSSProperties['overflow']
  overflowX?: React.CSSProperties['overflowX']
  overflowY?: React.CSSProperties['overflowY']
  position?: React.CSSProperties['position']
  top?: number | string
  left?: number | string
  right?: number | string
  bottom?: number | string
  inset?: number | string
  zIndex?: number
  cursor?: React.CSSProperties['cursor']
  boxShadow?: string
  textAlign?: React.CSSProperties['textAlign']
  flexWrap?: React.CSSProperties['flexWrap']
  touchAction?: string
  children?: React.ReactNode
}

const boxPropNames = new Set<string>(([
  'flex',
  'grow',
  'shrink',
  'basis',
  'display',
  'direction',
  'gap',
  'rowGap',
  'columnGap',
  'align',
  'alignSelf',
  'justify',
  'wrap',
  'padding',
  'paddingX',
  'paddingY',
  'paddingTop',
  'paddingBottom',
  'paddingLeft',
  'paddingRight',
  'margin',
  'marginX',
  'marginY',
  'marginTop',
  'marginBottom',
  'marginLeft',
  'marginRight',
  'backgroundColor',
  'color',
  'borderRadius',
  'border',
  'borderTop',
  'borderBottom',
  'borderLeft',
  'borderRight',
  'borderTopWidth',
  'borderTopStyle',
  'borderRightWidth',
  'borderRightStyle',
  'borderBottomWidth',
  'borderBottomStyle',
  'borderLeftWidth',
  'borderLeftStyle',
  'borderColor',
  'borderTopColor',
  'borderRightColor',
  'borderBottomColor',
  'borderLeftColor',
  'borderWidth',
  'borderStyle',
  'minHeight',
  'maxHeight',
  'height',
  'width',
  'minWidth',
  'maxWidth',
  'overflow',
  'overflowX',
  'overflowY',
  'position',
  'top',
  'left',
  'right',
  'bottom',
  'inset',
  'zIndex',
  'cursor',
  'boxShadow',
  'textAlign',
  'flexWrap',
  'touchAction',
] as const).map(String))

export const shouldForwardBoxProp = (prop: string) =>
  typeof prop !== 'string' ||
  (!prop.startsWith('$') && !boxPropNames.has(prop))

export const Box = styled('div', {
  shouldForwardProp: shouldForwardBoxProp,
})<BoxProps>(
  ({
    theme,
    flex,
    grow,
    shrink,
    basis,
    display,
    direction,
    gap,
    rowGap,
    columnGap,
    align,
    alignSelf,
    justify,
    wrap,
    padding,
    paddingX,
    paddingY,
    paddingTop,
    paddingBottom,
    paddingLeft,
    paddingRight,
    margin,
    marginX,
    marginY,
    marginTop,
    marginBottom,
    marginLeft,
    marginRight,
    backgroundColor,
    color,
    borderRadius,
    border,
    borderTop,
    borderBottom,
    borderLeft,
    borderRight,
    borderTopWidth,
    borderTopStyle,
    borderRightWidth,
    borderRightStyle,
    borderBottomWidth,
    borderBottomStyle,
    borderLeftWidth,
    borderLeftStyle,
    borderColor,
    borderTopColor,
    borderRightColor,
    borderBottomColor,
    borderLeftColor,
    borderWidth,
    borderStyle,
    minHeight,
    maxHeight,
    height,
    width,
    minWidth,
    maxWidth,
    overflow,
    overflowX,
    overflowY,
    position,
    top,
    left,
    right,
    bottom,
    inset,
    zIndex,
    cursor,
    boxShadow,
    textAlign,
  }) => ({
    ...(display !== undefined && { display }),
    ...(flex !== undefined && { flex }),
    ...(grow !== undefined && { flexGrow: grow }),
    ...(shrink !== undefined && { flexShrink: shrink }),
    ...(basis !== undefined && { flexBasis: basis }),
    ...(direction !== undefined && { flexDirection: direction }),
    ...(gap !== undefined && { gap: resolveSpace(theme, gap) }),
    ...(rowGap !== undefined && { rowGap: resolveSpace(theme, rowGap) }),
    ...(columnGap !== undefined && {
      columnGap: resolveSpace(theme, columnGap),
    }),
    ...(align !== undefined && { alignItems: align }),
    ...(alignSelf !== undefined && { alignSelf }),
    ...(justify !== undefined && { justifyContent: justify }),
    ...(wrap !== undefined && { flexWrap: wrap }),
    ...(padding !== undefined && { padding: resolveSpace(theme, padding) }),
    ...(paddingX !== undefined && {
      paddingLeft: resolveSpace(theme, paddingX),
      paddingRight: resolveSpace(theme, paddingX),
    }),
    ...(paddingY !== undefined && {
      paddingTop: resolveSpace(theme, paddingY),
      paddingBottom: resolveSpace(theme, paddingY),
    }),
    ...(paddingTop !== undefined && {
      paddingTop: resolveSpace(theme, paddingTop),
    }),
    ...(paddingBottom !== undefined && {
      paddingBottom: resolveSpace(theme, paddingBottom),
    }),
    ...(paddingLeft !== undefined && {
      paddingLeft: resolveSpace(theme, paddingLeft),
    }),
    ...(paddingRight !== undefined && {
      paddingRight: resolveSpace(theme, paddingRight),
    }),
    ...(margin !== undefined && { margin: resolveSpace(theme, margin) }),
    ...(marginX !== undefined && {
      marginLeft: resolveSpace(theme, marginX),
      marginRight: resolveSpace(theme, marginX),
    }),
    ...(marginY !== undefined && {
      marginTop: resolveSpace(theme, marginY),
      marginBottom: resolveSpace(theme, marginY),
    }),
    ...(marginTop !== undefined && {
      marginTop: resolveSpace(theme, marginTop),
    }),
    ...(marginBottom !== undefined && {
      marginBottom: resolveSpace(theme, marginBottom),
    }),
    ...(marginLeft !== undefined && {
      marginLeft: resolveSpace(theme, marginLeft),
    }),
    ...(marginRight !== undefined && {
      marginRight: resolveSpace(theme, marginRight),
    }),
    ...(backgroundColor !== undefined && {
      backgroundColor: resolveColor(theme, backgroundColor),
    }),
    ...(color !== undefined && { color: resolveColor(theme, color) }),
    ...(borderRadius !== undefined && {
      borderRadius: resolveSpace(theme, borderRadius),
    }),
    ...(border !== undefined && { border }),
    ...(borderTop !== undefined && { borderTop }),
    ...(borderBottom !== undefined && { borderBottom }),
    ...(borderLeft !== undefined && { borderLeft }),
    ...(borderRight !== undefined && { borderRight }),
    ...(borderTopWidth !== undefined && {
      borderTopWidth: resolveSpace(theme, borderTopWidth),
    }),
    ...(borderTopStyle !== undefined && { borderTopStyle }),
    ...(borderRightWidth !== undefined && {
      borderRightWidth: resolveSpace(theme, borderRightWidth),
    }),
    ...(borderRightStyle !== undefined && { borderRightStyle }),
    ...(borderBottomWidth !== undefined && {
      borderBottomWidth: resolveSpace(theme, borderBottomWidth),
    }),
    ...(borderBottomStyle !== undefined && { borderBottomStyle }),
    ...(borderLeftWidth !== undefined && {
      borderLeftWidth: resolveSpace(theme, borderLeftWidth),
    }),
    ...(borderLeftStyle !== undefined && { borderLeftStyle }),
    ...(borderColor !== undefined && {
      borderColor: resolveColor(theme, borderColor),
    }),
    ...(borderTopColor !== undefined && {
      borderTopColor: resolveColor(theme, borderTopColor),
    }),
    ...(borderRightColor !== undefined && {
      borderRightColor: resolveColor(theme, borderRightColor),
    }),
    ...(borderBottomColor !== undefined && {
      borderBottomColor: resolveColor(theme, borderBottomColor),
    }),
    ...(borderLeftColor !== undefined && {
      borderLeftColor: resolveColor(theme, borderLeftColor),
    }),
    ...(borderWidth !== undefined && {
      borderWidth: resolveSpace(theme, borderWidth),
    }),
    ...(borderStyle !== undefined && { borderStyle }),
    ...(minHeight !== undefined && { minHeight }),
    ...(maxHeight !== undefined && { maxHeight }),
    ...(height !== undefined && { height }),
    ...(width !== undefined && { width }),
    ...(minWidth !== undefined && { minWidth }),
    ...(maxWidth !== undefined && { maxWidth }),
    ...(overflow !== undefined && { overflow }),
    ...(overflowX !== undefined && { overflowX }),
    ...(overflowY !== undefined && { overflowY }),
    ...(position !== undefined && { position }),
    ...(top !== undefined && { top }),
    ...(left !== undefined && { left }),
    ...(right !== undefined && { right }),
    ...(bottom !== undefined && { bottom }),
    ...(inset !== undefined && { inset }),
    ...(zIndex !== undefined && { zIndex }),
    ...(cursor !== undefined && { cursor }),
    ...(boxShadow !== undefined && { boxShadow }),
    ...(textAlign !== undefined && { textAlign }),
  }),
)

// ---------------------------------------------------------------------------
// Derived layout primitives
// ---------------------------------------------------------------------------

export const Column = styled(Box, {
  shouldForwardProp: shouldForwardBoxProp,
})({
  display: 'flex',
  flexDirection: 'column',
})

export type SpacedListProps<P extends Record<string, any> = {}> = BoxProps & {
  as?: ComponentType<P> | React.ElementType
  spacing?: keyof Theme['spacing']
  spacer?: ComponentType<{ size?: keyof Theme['spacing'] }>
} & P

export const Spacer = styled('div', {
  shouldForwardProp: prop => prop !== 'size',
})<{ size?: keyof Theme['spacing'] }>(({ theme, size = 's' }) => ({
  flex: '0 0 auto',
  width: theme.spacing[size],
  height: theme.spacing[size],
}))

export const SpacedList = <P extends Record<string, any>>({
  as: Component,
  spacing = 's',
  spacer: SpacerComponent = Spacer,
  direction = 'column',
  align,
  children,
  ...props
}: SpacedListProps<P>) => {
  const content = Children.toArray(children).map((child, i) =>
    child ? (
      <React.Fragment key={i}>
        {i > 0 && <SpacerComponent size={spacing} />}
        {child}
      </React.Fragment>
    ) : null,
  )

  const boxProps = {
    display: 'flex' as const,
    direction,
    align,
    ...(props as BoxProps),
  }

  return Component ? (
    <Box as={Component as any} {...boxProps}>
      {content}
    </Box>
  ) : (
    <Box {...boxProps}>{content}</Box>
  )
}

export const Row = <P extends Record<string, any>>({
  children,
  ...props
}: SpacedListProps<P>) => (
  <SpacedList direction="row" align="center" {...(props as BoxProps)}>
    {children}
  </SpacedList>
)

// ---------------------------------------------------------------------------
// Containers
// ---------------------------------------------------------------------------

export const Section = styled(Box)(({ theme }) => ({
  marginLeft: theme.spacing.m,
  marginRight: theme.spacing.m,
  marginTop: theme.spacing.s,
}))

export const Card = styled(Box, {
  shouldForwardProp: shouldForwardBoxProp,
})(({ theme: { spacing, colors } }) => ({
  backgroundColor: colors.foreground,
  paddingLeft: spacing.l,
  paddingRight: spacing.l,
  paddingTop: spacing.s,
  paddingBottom: spacing.s,
  borderRadius: spacing.s,
  borderColor: colors.highlight,
}))

export const ViewCard = styled(Card, {
  shouldForwardProp: shouldForwardBoxProp,
})(({ theme }) => ({
  paddingTop: theme.spacing.m,
  paddingBottom: theme.spacing.m,
}))

type DividerProps = {
  direction?: 'h' | 'v'
  size?: keyof Theme['spacing']
  color?: keyof Theme['colors']
}
export const Divider = styled(Box, {
  shouldForwardProp: shouldForwardBoxProp,
})<DividerProps>(
  ({ direction = 'h', size = 's', color = 'highlight', theme }) => ({
    alignSelf: 'stretch',
    flex: '0 0 auto',
    ...(direction === 'h' && {
      borderBottom: `1px solid ${theme.colors[color]}`,
      marginBottom: theme.spacing[size],
    }),
    ...(direction === 'v' && {
      borderRight: `1px solid ${theme.colors[color]}`,
      marginRight: theme.spacing[size],
    }),
  }),
)

export const Pressable = ({
  onPress,
  ...props
}: BoxProps & { onPress?: () => void }) => (
  <Box cursor={onPress ? 'pointer' : undefined} onClick={onPress} {...props} />
)

export const Scrollable = styled(Box, {
  shouldForwardProp: shouldForwardBoxProp,
})({
  overflowY: 'auto',
  minHeight: 0,
})

export const Screen = styled(Box, {
  shouldForwardProp: shouldForwardBoxProp,
})({
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  minHeight: 0,
})

export const Centered = styled(Box, {
  shouldForwardProp: shouldForwardBoxProp,
})(({ maxWidth = 720 }: { maxWidth?: number | string }) => ({
  maxWidth,
  marginLeft: 'auto',
  marginRight: 'auto',
}))

export const Floating = styled(Box, {
  shouldForwardProp: shouldForwardBoxProp,
})({
  position: 'fixed',
  left: 0,
  right: 0,
  display: 'flex',
  justifyContent: 'center',
})

export const ErrorBanner = styled(Box, {
  shouldForwardProp: shouldForwardBoxProp,
})(({ theme }) => ({
  padding: theme.spacing.s,
  color: theme.colors.danger,
}))

// ---------------------------------------------------------------------------
// Tabs
// ---------------------------------------------------------------------------

export const TabBar = styled(Box, {
  shouldForwardProp: shouldForwardBoxProp,
})(({ theme }) => ({
  flexShrink: 0,
  display: 'flex',
  borderTop: `1px solid ${theme.colors.underline}`,
  backgroundColor: theme.colors.background,
}))

export const TabButton = styled('button', {
  shouldForwardProp: prop => prop !== 'active',
})<{ active?: boolean }>(({ theme, active }) => ({
  flex: 1,
  minHeight: 64,
  backgroundColor: active ? theme.colors.accent : theme.colors.foreground,
  border: 'none',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  '&:disabled': {
    cursor: 'default',
  },
}))

// ---------------------------------------------------------------------------
// App shell pieces
// ---------------------------------------------------------------------------

export const AppRoot = styled.div({
  display: 'flex',
  minHeight: '100vh',
})

const StyledAppSidebar = styled.aside<{ $isWide?: boolean }>(
  ({ theme, $isWide }) => ({
    position: 'fixed',
    top: 0,
    left: 0,
    bottom: 0,
    width: 240,
    overflowY: 'auto',
    backgroundColor: theme.colors.background,
    borderRight: `1px solid ${theme.colors.underline}`,
    ...(!$isWide && {
      zIndex: 31,
      boxShadow: '0 0 16px rgba(0, 0, 0, 0.4)',
    }),
  }),
)

export const AppSidebar = (props: React.HTMLAttributes<HTMLElement> & { isWide?: boolean }) => (
  <StyledAppSidebar {...props} $isWide={props.isWide} />
)

const StyledAppBody = styled.div<{ $isWide?: boolean }>(({ $isWide }) => ({
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  marginLeft: $isWide ? 240 : 0,
  minHeight: 0,
}))

export const AppBody = (props: React.HTMLAttributes<HTMLDivElement> & { isWide?: boolean }) => (
  <StyledAppBody {...props} $isWide={props.isWide} />
)

export const AppHeader = styled.header(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing.s,
  padding: theme.spacing.m,
  backgroundColor: theme.colors.headerBackground,
  minHeight: 0,
}))

export const AppMain = styled.main({
  flex: 1,
  display: 'flex',
  minHeight: 0,
})

// ---------------------------------------------------------------------------
// Menu navigation
// ---------------------------------------------------------------------------

export const MenuLink = styled(Link, {
  shouldForwardProp: prop => prop !== 'active',
})<{ active?: boolean }>(({ theme, active }) => ({
  display: 'block',
  padding: `${theme.spacing.s}px ${theme.spacing.m}px`,
  borderRadius: theme.spacing.s,
  color: theme.colors.primaryText,
  textDecoration: 'none',
  background: active ? theme.colors.highlight : 'transparent',
}))
