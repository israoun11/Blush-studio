export default function Philosophy() {
  return (
    <section id="philosophy" className="philosophy">
      <h2>Tired of workouts that <em>don’t</em> work?</h2>
      <div className="philosophy-notes">
        <div className="note note-cream">
          <h3>You’ve tried</h3>
          <ul>
            <li>Random gym sessions</li>
            <li>Quick-fix challenges</li>
            <li>Workouts that leave you bored</li>
          </ul>
        </div>
        <div className="note note-dark">
          <h3>You want</h3>
          <ul>
            <li>Visible tone</li>
            <li>Real strength</li>
            <li>A space that feels empowering, not intimidating</li>
          </ul>
        </div>
      </div>
      <p className="philosophy-statement">
        Built <em>for</em> people who want results and energy.
      </p>
      <p>Low impact. High burn. Maximum confidence.</p>
      <a className="pill pill-dark" href="#classes">See the classes</a>
    </section>
  );
}
