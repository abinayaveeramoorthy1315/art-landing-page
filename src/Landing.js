import "./Landing.css";

function Landing() {
  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <h2>🎨 Artify</h2>

        <ul>
          <li>Home</li>
          <li>Gallery</li>
          <li>Artists</li>
          <li>Contact</li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Art Beyond Imagination</h1>

          <p>
            Discover breathtaking artworks crafted with passion,
            creativity, and imagination.
          </p>

          <button>Explore Gallery</button>
        </div>
      </section>

      {/* Featured Art */}
      <section className="featured">
        <h2>Featured Artworks</h2>

        <div className="art-grid">
          <div className="card">
            <img
              src="https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800"
              alt=""
            />
            <h3>Dream Canvas</h3>
          </div>

          <div className="card">
            <img
              src="https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800"
              alt=""
            />
            <h3>Abstract Vision</h3>
          </div>

          <div className="card">
            <img
              src="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800"
              alt=""
            />
            <h3>Color Symphony</h3>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="about">
        <div className="about-text">
          <h2>About The Artist</h2>

          <p>
            Every artwork tells a story. Through colors, textures,
            and imagination, we create experiences that inspire,
            connect, and leave a lasting impression.
          </p>
        </div>

        <img
          src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800"
          alt=""
        />
      </section>

      {/* Gallery */}
      <section className="gallery-section">
        <h2>Art Gallery</h2>

        <div className="gallery">
          <img src="https://images.unsplash.com/photo-1578301978018-3005759f48f7?w=800" alt="" />
          <img src="https://images.unsplash.com/photo-1579783901586-d88db74b4fe4?w=800" alt="" />
          <img src="https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=800" alt="" />
          <img src="https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800" alt="" />
          <img src="https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800" alt="" />
          <img src="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800" alt="" />
        </div>
      </section>

      {/* Contact */}
      <section className="contact">
        <h2>Get In Touch</h2>

        <form>
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea rows="5" placeholder="Your Message"></textarea>

          <button type="submit">Send Message</button>
        </form>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 Artify. All Rights Reserved.</p>
      </footer>
    </>
  );
}

export default Landing;