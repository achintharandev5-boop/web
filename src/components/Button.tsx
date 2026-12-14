import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import { ArrowRight } from 'lucide-react'

type ButtonProps = (
  | (ComponentPropsWithoutRef<'a'> & { href: string })
  | (ComponentPropsWithoutRef<'button'> & { href?: never })
) & { variant?: 'primary' | 'secondary' | 'control' }

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', className, children, ...props }, ref
) {
  const classes = [variant === 'control' ? 'control' : 'button button-' + variant, className].filter(Boolean).join(' ')
  const content = variant === 'control' ? children : <>
    <span>{children}</span>
    {variant === 'primary' && <ArrowRight className="button-arrow" size={20} aria-hidden="true" />}
  </>

  if (props.href !== undefined) return <a {...props} className={classes}>{content}</a>
  return <button ref={ref} type="button" {...props} className={classes}>{content}</button>
})
