// The title tile and two reviews fill the first row; later rows hold three reviews,
// or two wider ones when only two are left.
function columnSpan(index, total) {
  if (index < 2) return 2;
  const fullRows = Math.floor((total - 2) / 3) * 3;
  return index - 2 < fullRows ? 2 : 3;
}

export default function Testimonials({ testimonials }) {
  return (
    <section id="testimonials" className="testimonials">
      <div className="testimonial-grid">
        <div className="t-title" style={{ '--span': 2 }}>
          <h2>The glow <em>is</em> real.</h2>
        </div>
        {testimonials.map((item, index) => (
          <figure
            key={item._id}
            className={`t-card tt-${index % 2}`}
            style={{ '--span': columnSpan(index, testimonials.length) }}
          >
            <div>
              <p className="stars" role="img" aria-label={`${item.rating} out of 5 stars`}>
                {'★'.repeat(item.rating)}
              </p>
              <blockquote>{item.review}</blockquote>
            </div>
            <figcaption>
              <span className="avatar" aria-hidden="true">{item.name.charAt(0).toUpperCase()}</span>
              {item.name}
            </figcaption>
          </figure>
        ))}
      </div>
      {testimonials.length === 0 && <p className="empty-note">Reviews will appear here.</p>}
    </section>
  );
}
