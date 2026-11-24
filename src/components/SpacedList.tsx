import React, { ComponentType } from 'react'
import { Theme } from '../theme'
import { Spacer } from '.'

export type SpacedListProps<P extends Record<string, any>> = {
  as?: ComponentType<P> | React.ElementType
  spacing?: keyof Theme['spacing']
  spacer?: ComponentType<{ size?: keyof Theme['spacing'] }>
} & P

export const SpacedList = <P extends Record<string, any>>({
  spacing = 's',
  children,
  as: Component = 'div',
  spacer: SpacerComponent = Spacer,
  style,
  ...props
}: SpacedListProps<P>) => (
  <Component
    style={{ display: 'flex', flexDirection: 'column', ...(style as any) }}
    {...(props as any)}>
    {React.Children.toArray(children).map(
      (child, i) =>
        !!child && (
          <React.Fragment key={i}>
            {i > 0 && <SpacerComponent size={spacing} />}
            {child}
          </React.Fragment>
        )
    )}
  </Component>
)
export default SpacedList

export const Row = <P extends Record<string, any>>({
  style,
  ...props
}: SpacedListProps<P>) => (
  <SpacedList
    style={{ flexDirection: 'row', alignItems: 'center', ...style }}
    {...props}
  />
)
