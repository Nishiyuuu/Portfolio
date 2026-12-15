// Four short facts a recruiter looks for first.
export default function Snapshot({ t }) {
  return (
    <section className="snapshot container" aria-label={t.snapshot.label}>
      <dl>
        {t.snapshot.items.map((item) => (
          <div key={item.title}>
            <dt>{item.title}</dt>
            <dd>{item.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
