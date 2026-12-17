import { Theme } from './theme'

export const inputStyle = ({ theme }: { theme: Theme }) => ({
  marginTop: -theme.spacing.s,
  paddingLeft: theme.spacing.s,
  paddingRight: theme.spacing.s,
  paddingBottom: 2,
  border: 'none',
  borderBottom: `1px solid ${theme.colors.underline}`,
  backgroundColor: 'transparent',
  fontSize: theme.fontSizes.regular,
  height: theme.sizes.inputHeight,
  color: theme.colors.primaryText,
  '&::placeholder': {
    color: theme.colors.placeholderText,
    opacity: 1,
  },
})