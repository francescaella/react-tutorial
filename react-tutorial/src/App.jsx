
import './App.css'

const scientists = [
  {
    name: "Katherine Johnson",
    image: "https://i.imgur.com/MK3eW3As.jpg",
    bio: "Mathematician who calculated trajectories for NASA missions.",
  },
  {
    name: "Marie Curie",
    image: "https://upload.wikimedia.org/wikipedia/commons/6/69/Marie_Curie_c1920.jpg",
    bio: "Pioneer in radioactivity, first woman to win a Nobel Prize.",
  },
  {
    name: "Ada Lovelace",
    image: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Ada_Lovelace_portrait.jpg",
    bio: "First computer programmer, worked on Charles Babbage’s Analytical Engine.",
  },
  {
    name: "Rosalind Franklin",
    image: "https://upload.wikimedia.org/wikipedia/en/3/37/Rosalind_Franklin.jpg",
    bio: "Her work was critical in discovering the DNA double helix.",
  },
];

function Profile({ scientist }) {
  return (
    <div className="profile-card">
      <img src={scientist.image} alt={scientist.name} className="profile-img" />
      <h2>{scientist.name}</h2>
      <p>{scientist.bio}</p>
    </div>
  );
}

export default function Gallery() {
  return (
    <section className="gallery-container">
      <h1 className="gallery-title">Amazing Scientists</h1>
      <div className="gallery-grid">
        {scientists.map((sci, index) => (
          <Profile key={index} scientist={sci} />
        ))}
      </div>

      {/* Styling */}
      <style jsx>{`
        .gallery-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 40px 20px;
          background: linear-gradient(135deg, #1e3c72, #2a5298);
          color: #fff;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          text-align: center;
          border-radius: 12px;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
        }

        .gallery-title {
          font-size: 3rem;
          margin-bottom: 40px;
          letter-spacing: 2px;
          text-transform: uppercase;
          text-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
        }

        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 30px;
        }

        .profile-card {
          background: #ffffff11;
          border-radius: 15px;
          padding: 20px;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(255, 255, 255, 0.1);
        }

        .profile-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.5);
          background: #ffffff22;
        }

        .profile-img {
          width: 100%;
          height: 280px;
          object-fit: cover;
          border-radius: 12px;
          margin-bottom: 20px;
          box-shadow: 0 6px 15px rgba(0, 0, 0, 0.3);
        }

        h2 {
          margin-bottom: 10px;
          font-size: 1.5rem;
          text-shadow: 0 1px 3px rgba(0, 0, 0, 0.6);
        }

        p {
          font-size: 1rem;
          line-height: 1.5;
          color: #dcdcdccc;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
        }

        @media (max-width: 600px) {
          .gallery-title {
            font-size: 2rem;
          }
          .profile-img {
            height: 200px;
          }
        }
      `}</style>
    </section>
  );
}