export default function Membership({ plans }) {
  let plainCount = 0;

  return (
    <section id="membership" className="membership">
      <h2>OUR MEMBERSHIP</h2>
      {plans.length === 0 ? (
        <p className="empty-note">Membership plans are coming soon.</p>
      ) : (
        <div className="plans">
          {plans.map((plan) => {
            const tone = plan.featured ? 'plan-featured' : plainCount++ % 2 === 0 ? 'plan-cream' : 'plan-beige';
            return (
              <article key={plan._id} className={`plan ${tone}`}>
                {plan.featured && <span className="badge">Best value</span>}
                <h3>{plan.name}</h3>
                {plan.price && <p className="plan-price">{plan.price}</p>}
                {plan.description && <p>{plan.description}</p>}
                {plan.includes.length > 0 && (
                  <ul>
                    {plan.includes.map((line, index) => <li key={index}>{line}</li>)}
                  </ul>
                )}
                <a className={`pill ${plan.featured ? 'pill-pink' : 'pill-dark'}`} href="#contact">{plan.ctaLabel}</a>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
