import ImageBox from '../components/ImageBox.jsx';

export default function Classes({ classes }) {
  return (
    <section id="classes" className="classes">
      <h2 className="classes-title">OUR CLASSES</h2>
      {classes.length === 0 ? (
        <p className="empty-note">Classes will be announced soon.</p>
      ) : (
        <div className="class-list">
          {classes.map((item, index) => (
            <article key={item._id} className={`class-card tone-${index % 3}`}>
              <span className="class-tab">{item.level}</span>
              <ImageBox image={item.image} alt={item.name} className="class-image" />
              <div className="class-body">
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <a className={`pill ${index % 3 === 0 ? 'pill-pink' : 'pill-dark'}`} href="#membership">
                  {item.ctaLabel}
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
