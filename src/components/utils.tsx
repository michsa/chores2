import React, { ComponentType } from 'react'

export const variants =
  <T, K extends string>(variantMapping: { [k in K]: ComponentType<T> }) =>
  ({
    variant = 'default' as K,
    ...props
  }: { variant?: keyof typeof variantMapping } & T) => {
    // type juggling is deferred to the caller's component; JSX generic
    // checking is too strict for this helper (old TS 4 preset was looser)
    const Component = variantMapping[variant] as ComponentType<any>
    return <Component {...(props as any)} />
  }
