
import { useNavigate } from 'react-router-dom';
import './Hero.css';

const Hero = () => {

  const navigate = useNavigate();

  return (
    <section className="hero-section" id="home">

      <div className="hero-card">

        <p className="hero-label">New Arrival</p>

        <h1>
          Discover Our
          <br />
          New Collection
        </h1>

        <p className="hero-text">
          Lorem ipsum dolor sit amet, consectetur
          adipiscing elit. Ut elit tellus, luctus
          nec ullamcorper mattis.
        </p>

    <button
  className="hero-btn"
  onClick={() => {
    document.getElementById('shop')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }}
>
  BUY NOW
</button>

      </div>
    </section>
  );
};

export default Hero;