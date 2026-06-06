function MetricCard({ value, label }) {
  return (
    <article className="metric-card">
      <strong>{value}</strong>
      <span>{label}</span>
    </article>
  );
}

function HeroVisual() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="orb orb-a" />
      <div className="orb orb-b" />
      <div className="feature-card large">
        <span>Featured this week</span>
        <h3>Creative Market Packs</h3>
        <p>Hand-picked UI, branding, and mockup resources designed to speed up delivery.</p>
      </div>
      <div className="feature-card small top">UI Kits</div>
      <div className="feature-card small bottom">Brand Assets</div>
    </div>
  );
}

export default function HeroSection({ metrics }) {
  return (
    <section className="hero-panel">
      <div className="hero-copy">
        <p className="section-tag">Creative assets for modern brands</p>
        <h2>Design faster with a marketplace that feels curated, premium, and alive.</h2>
        <p className="hero-text">
          This React implementation captures an Envato-inspired visual direction with marketplace
          categories, featured products, and conversion-focused layout blocks.
        </p>

        <div className="hero-actions">
          <button className="primary-button">Browse Assets</button>
          <button className="secondary-button">View Collections</button>
        </div>

        <div className="metrics-row">
          {metrics.map((metric) => (
            <MetricCard key={metric.label} value={metric.value} label={metric.label} />
          ))}
        </div>
      </div>

      <HeroVisual />
    </section>
  );
}
