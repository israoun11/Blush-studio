import ImageBox from '../components/ImageBox.jsx';
import StyledText from '../components/StyledText.jsx';

export default function Hero({ hero }) {
  return (
    <section id="home" className="hero">
      <ImageBox image={hero.image} alt="" className="hero-image" eager />
      <div className="hero-content">
        <p className="hero-support">{hero.supportingText}</p>
        <div className="hero-bottom">
          <a className="pill pill-dark" href={hero.ctaLink}>{hero.ctaLabel}</a>
          <h1><StyledText text={hero.heading} /></h1>
        </div>
      </div>
    </section>
  );
}
