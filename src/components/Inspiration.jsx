import { useNavigate } from 'react-router-dom';
import './Inspiration.css';

function Inspiration() {
  const navigate = useNavigate();

  return (
    <section className="inspiration-section">

      <div className="inspiration-text">
        <h2>50+ Beautiful rooms inspiration</h2>

        <p>
          Our designer already made a lot of beautiful
          room prototypes for you.
        </p>

        <button
  onClick={() => navigate('/shop')}
>
  Explore More
</button>
      </div>

      <div className="inspiration-image">
        <img
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0"
          alt="Beautiful interior"
        />
      </div>

    </section>
  );
}

export default Inspiration;
