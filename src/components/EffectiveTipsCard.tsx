import './EffectiveTipsCard.css'

export default function EffectiveTipsCard() {
  const tips = [
    {
      icon: '🎯',
      title: 'Be specific',
      description: 'State exactly what you want the official to do.',
    },
    {
      icon: '🤝',
      title: 'Be polite',
      description: 'Respectful communication is more persuasive.',
    },
    {
      icon: '✉️',
      title: 'Request a written response',
      description: 'Ask for a reply so you can track follow-up.',
    },
    {
      icon: '📝',
      title: 'Log everything',
      description: 'Keep records of all your outreach attempts.',
    },
    {
      icon: '⚠️',
      title: 'Avoid threats',
      description: 'Never use threatening language or ultimatums.',
    },
  ]

  return (
    <aside className="tips-card card" aria-labelledby="tips-title">
      <h3 id="tips-title" className="tips-card-title">
        How to Be Effective
      </h3>
      <p className="tips-card-intro">
        Calm, clear, and persistent communication works. Here's how to make your
        voice heard:
      </p>
      <ul className="tips-list" role="list">
        {tips.map((tip, index) => (
          <li key={index} className="tips-item">
            <span className="tips-icon" aria-hidden="true">
              {tip.icon}
            </span>
            <div className="tips-content">
              <strong className="tips-item-title">{tip.title}</strong>
              <span className="tips-item-description">{tip.description}</span>
            </div>
          </li>
        ))}
      </ul>
    </aside>
  )
}
