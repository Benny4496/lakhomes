function Button({ as: Element = 'button', children, className = '', type = 'button', ...props }) {
  const classes = ['button', className].filter(Boolean).join(' ')

  return (
    <Element className={classes} type={Element === 'button' ? type : undefined} {...props}>
      {children}
    </Element>
  )
}

export default Button
