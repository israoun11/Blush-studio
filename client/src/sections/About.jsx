import ImageBox from '../components/ImageBox.jsx';

export default function About({ about }) {
  const [lead, ...rest] = about.description.split(/\n\s*\n/).filter(Boolean);

  return (
    <section id="about" className="about">
      <div className="about-inner">
        <h2>{about.title}</h2>
        <p className="about-lead">{lead}</p>
        <div className="about-body">
          {rest.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          <a className="pill pill-pink" href="#membership">Let’s move together</a>
        </div>
        <ImageBox image={about.image} alt="Inside the studio" className="about-image" />
      </div>
    </section>
  );
}
