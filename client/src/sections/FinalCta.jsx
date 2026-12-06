export default function FinalCta({ settings }) {
  const href = settings.email ? `mailto:${settings.email}` : '#contact';

  return (
    <section id="join" className="final-cta">
      <h2>READY TO TURN UP THE HEAT?</h2>
      <p>Your first class is a message away.</p>
      <a className="pill pill-dark" href={href}>Contact us</a>
    </section>
  );
}
