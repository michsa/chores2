import React, { ComponentType } from 'react'
import { Theme } from '../theme'
import { Spacer } from '.'

export type SpacedListProps = {
  as?: React.ElementType
  spacing?: keyof Theme['spacing']
  spacer?: ComponentType<{ size?: keyof Theme['spacing'] }>
  style?: React.CSSProperties
} & React.HTMLAttributes<HTMLDivElement>

export const SpacedList = ({
  spacing = 's',
  children,
  as: Component = 'div',
  spacer: SpacerComponent = Spacer,
  style,
  ...props
}: SpacedListProps) => (
  <Component
    style={{ display: 'flex', flexDirection: 'column', ...style }}
    {...props}>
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

export const Row = ({ style, ...props }: SpacedListProps) => (
  <SpacedList
    style={{ flexDirection: 'row', alignItems: 'center', ...style }}
    {...props}
  />
)
