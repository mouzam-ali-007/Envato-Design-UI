function CollectionRow({ index, title }) {
  return (
    <div className="collection-row">
      <span>{String(index + 1).padStart(2, "0")}</span>
      <p>{title}</p>
    </div>
  );
}

export default function CollectionsSection({ items }) {
  return (
    <section className="split-section" id="collections">
      <div className="split-copy">
        <p className="section-tag">Curated collections</p>
        <h2>Everything a creative team needs in one conversion-friendly storefront.</h2>
        <p>
          The layout mixes editorial spacing with marketplace utility, giving you a homepage that can
          showcase quality, trust, and category depth without feeling crowded.
        </p>
      </div>

      <div className="collection-panel">
        {items.map((item, index) => (
          <CollectionRow key={item} index={index} title={item} />
        ))}
      </div>
    </section>
  );
}
