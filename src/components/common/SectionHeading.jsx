function SectionHeading({ title, description, className = '' }) {
  const classes = ['section-heading', className].filter(Boolean).join(' ')

  return (
    <div className={classes}>
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  )
}

export default SectionHeading
