
import './Gallery.css';

function Gallery() {

  const images = [
    'photo-1600210492486-724fe5c67fb0',
    'photo-1600607687939-ce8a6c25118c',
    'photo-1600566753086-00f18fb6b3ea',
    'photo-1600607687920-4e2a09cf159d',
    'photo-1600573472550-8090b5e0745e',
    'photo-1600607687644-c7171b42498f',
    'photo-1600566753190-17f0baa2a6c3',
    'photo-1616486338812-3dadae4b4ace',
    'photo-1600607687920-4e2a09cf159d'
  ];

  return (
    <section className="gallery-section">

      <h2>Share your setup with</h2>
      <h2 className="gallery-hashtag">
        #FurniroFurniture
      </h2>

      <div className="gallery-grid">

        {images.map((image, index) => (
          <div className="gallery-card" key={index}>

            <img
              src={`https://images.unsplash.com/${image}?auto=format&fit=crop&w=700&q=80`}
              alt={`Furniture inspiration ${index + 1}`}
              loading="lazy"
            />

          </div>
        ))}

      </div>

    </section>
  );
}

export default Gallery;
