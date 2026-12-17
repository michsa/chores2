import React from 'react'
import styled from '@emotion/styled'
import { inputStyle } from '../styles'
import { variants } from './utils'
import { Theme } from '../theme'

type ThemeProps = {
  color?: keyof Theme['colors']
  size?: keyof Theme['fontSizes']
  weight?: React.CSSProperties['fontWeight']
  transform?: React.CSSProperties['textTransform']
}
export type TextProps = React.HTMLAttributes<HTMLSpanElement> & ThemeProps

const BaseText = styled.span<ThemeProps>(
  ({ theme, color = 'text', size = 'small', weight, transform }) => ({
    color: theme.colors[color],
    fontSize: theme.fontSizes[size],
    ...(weight !== undefined && { fontWeight: weight }),
    ...(transform !== undefined && { textTransform: transform }),
  })
)

export const PrimaryText = (props: TextProps) => (
  <BaseText color="primaryText" size="regular" {...props} />
)

export const PropertyText = styled(PrimaryText)(({ theme }) => ({
  paddingTop: theme.spacing.s,
  paddingBottom: theme.spacing.s,
}))

export const Tag = styled.span<{ color?: keyof Theme['colors'] }>(
  ({ theme, color }) => ({
    backgroundColor: color ?? theme.colors.highlight,
    color: theme.colors.primaryText,
    paddingLeft: theme.spacing.m,
    paddingRight: theme.spacing.m,
    paddingTop: theme.spacing.xs,
    paddingBottom: theme.spacing.xs,
    borderRadius: theme.spacing.s,
  })
)

export const SmallTag = styled(Tag)(({ theme }) => ({
  paddingLeft: theme.spacing.s,
  paddingRight: theme.spacing.s,
  paddingTop: theme.spacing.xxs,
  paddingBottom: theme.spacing.xxs,
}))

export const FakeInputText = styled.span(({ theme }) => [
  inputStyle,
  {
    paddingBottom: theme.spacing.s,
    paddingTop: theme.spacing.l,
    fontSize: theme.spacing.l,
  },
])

export const ButtonText = styled(BaseText)(({ theme, color = 'primaryText' }) => ({
  flexShrink: 1,
  textAlign: 'center',
  paddingLeft: theme.spacing.s,
  paddingRight: theme.spacing.s,
  color: theme.colors[color],
  textTransform: 'uppercase',
  fontWeight: 'bold',
}))

export const Text = variants({
  primary: PrimaryText,
  property: PropertyText,
  input: FakeInputText,
  default: BaseText,
  tag: Tag,
  smallTag: SmallTag,
  button: ButtonText,
})
export default Text
