import { Link } from 'react-router-dom';
import './Categories.css';

const Categories = () => {

  const categories = [
    {
      name: 'Dining',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c'
    },
    {
      name: 'Living',
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0'
    },
    {
      name: 'Bedroom',
      image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0'
    }
  ];

  return (
    <section className="range-section" id="shop">

      <div className="range-heading">
        <h2>Browse The Range</h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
      </div>

      <div className="range-container">
  {categories.map((category) => (
    <Link
      to={`/shop?category=${category.name.toLowerCase()}`}
      className="range-card"
      key={category.name}
    >
      <img src={category.image} alt={category.name} />
      <h3>{category.name}</h3>
    </Link>
  ))}
</div>
    

    </section>
  );
};

export default Categories;
