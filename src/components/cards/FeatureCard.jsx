import { BadgeCheck, MessagesSquare, PanelsTopLeft } from 'lucide-react'

const icons = {
  BadgeCheck,
  MessagesSquare,
  PanelsTopLeft,
}

function FeatureCard({ feature }) {
  const Icon = icons[feature.icon]

  return (
    <article className="content-card feature-card">
      <span className="feature-card__icon">
        {Icon ? <Icon aria-hidden="true" size={24} strokeWidth={1.6} /> : null}
      </span>
      {feature.isDraft ? <span className="draft-label">Draft content</span> : null}
      <h3>{feature.title}</h3>
      <p>{feature.description}</p>
      {feature.href ? <a className="text-link" href={feature.href}>Explore more</a> : null}
    </article>
  )
}

export default FeatureCard
