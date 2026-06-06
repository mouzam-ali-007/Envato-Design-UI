function FeaturedCard({ title, text, accent }) {
  return (
    <article className="featured-card">
      <span className="accent-pill">{accent}</span>
      <h3>{title}</h3>
      <p>{text}</p>
      <a href="#collections">Explore category</a>
    </article>
  );
}

export default function FeaturedGrid({ items }) {
  return (
    <section className="featured-grid" id="explore">
      {items.map((item) => (
        <FeaturedCard key={item.title} {...item} />
      ))}
    </section>
  );
}
