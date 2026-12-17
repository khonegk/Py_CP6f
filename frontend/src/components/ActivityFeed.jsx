export default function ActivityFeed({ items }) {
  return (
    <section className="card">
      <p className="eyebrow">LIVE-СОБЫТИЯ</p>
      <h2>Последние обновления</h2>
      {items.length === 0 && <p className="muted">Новые расходы появятся здесь.</p>}
      <div className="activity-list">
        {items.map((item, index) => <article className="activity" key={`${item.text}-${index}`}>{item.text}<time>{item.time}</time></article>)}
      </div>
    </section>
  );
}