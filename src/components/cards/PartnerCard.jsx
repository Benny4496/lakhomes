function PartnerCard({ partner }) {
  const content = (
    <>
      {partner.logo ? (
        <img
          alt={partner.logoAlt || `${partner.name} logo`}
          loading="lazy"
          src={partner.logo}
        />
      ) : null}
      <h3>{partner.name}</h3>
      {partner.description ? <p>{partner.description}</p> : null}
    </>
  )

  return (
    <article className="content-card partner-card">
      {partner.url ? (
        <a href={partner.url} target="_blank" rel="noopener noreferrer">
          {content}
        </a>
      ) : (
        content
      )}
    </article>
  )
}

export default PartnerCard
