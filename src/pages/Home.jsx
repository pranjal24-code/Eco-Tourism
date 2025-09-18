import { assets } from "../assets/assets";
import Card from "../components/Card";
import "./Home.css"
// import { assests } from "../assets/assets";
function Home() {
  return (
    <div className="home-page">

      {/* ================= HERO ================= */}
      <section 
  className="hero" 
  style={{ backgroundImage: `url(${assets.BK})` }}
>
  <div className="hero-overlay"></div>
  <div className="hero-content">
    <h1>Welcome to EcoTour Jharkhand 🌿</h1>
    <p>
      Explore forests, waterfalls, tribal culture, and sustainable travel experiences.
    </p>
    <a href="/Itinerary" className="cta-btn">Plan Your Trip</a>
    <div className="hero-highlights">
      <div>
        <h2>150+</h2>
        <p>Destinations</p>
      </div>
      <div>
        <h2>50+</h2>
        <p>Eco Adventures</p>
      </div>
      <div>
        <h2>32</h2>
        <p>Tribal Communities</p>
      </div>
    </div>
  </div>
</section>

      {/* ================= ABOUT ================= */}
      <section className="about-section page-container">
        <h2>About Jharkhand</h2>
        <p>
          Jharkhand, located in eastern India, is a land blessed with lush forests,
          majestic waterfalls, vibrant tribal culture, and sacred pilgrimage sites.
        </p>
        <p>
          Experience trekking, wildlife, cultural festivals, and eco-friendly stays.
        </p>
        <div className="about-images">
          <img src={assets.Waterfall} alt="Waterfall"/>
          <img src={assets.Culture} alt="Culture"/>
          <img src={assets.Nature} alt="Nature"/>
        </div>
      </section>

      {/* ================= TOP DESTINATIONS ================= */}
      <section className="top-destinations page-container">
        <h2>Top Destinations</h2>
        <div className="card-grid">
          <Card
            title="Netarhat Hills"
            image={assets.Netarhat}
            description="Breathtaking sunrise and sunset views."
          />
          <Card
            title="Betla National Park"
            image={assets.Belta}
            description="A wildlife paradise with tigers, elephants, and rich flora."
          />
          <Card
            title="Hundru Falls"
            image={assets.Hundru}
            description="Spectacular waterfall on the Subarnarekha River."
          />
          <Card
            title="Deoghar"
            image={assets.Deoghar}
            description="Home to the sacred Baidyanath Temple and spiritual tourism."
          />
        </div>
        <a href="/Destinations" className="cta-btn">View All Destinations</a>
      </section>

      {/* ================= FEATURED EXPERIENCES ================= */}
      <section className="experience-section page-container">
        <h2>Featured Experiences</h2>
        <div className="card-grid">
          <Card
            title="Forest Camping"
            image={assets.Forest}
            description="Spend nights under the stars guided by locals."
          />
          <Card
            title="River Rafting"
            image={assets.River}
            description="Thrilling rafting adventures at scenic rivers."
          />
          <Card
            title="Tribal Art Workshops"
            image={assets.Tribal}
            description="Learn traditional Sohrai painting and crafts."
          />
        </div>
      </section>

      {/* ================= NATURE & WILDLIFE ================= */}
      <section className="nature-section page-container">
        <h2>Nature & Wildlife</h2>
        <p>Forests, waterfalls, and wildlife sanctuaries abound for nature lovers.</p>
        <div className="card-grid">
          <Card
            title="Dalma Wildlife Sanctuary"
            image={assets.Dalma}
            description="Home to wild elephants near Jamshedpur."
          />
          <Card
            title="Jonha Falls"
            image={assets.Jonhafall}
            description="Surrounded by lush greenery."
          />
          <Card
            title="Maithon Dam"
            image={assets.Maithon}
            description="Scenic dam with boating and eco-tourism."
          />
        </div>
      </section>

      {/* ================= CULTURAL TOURISM ================= */}
      <section className="culture-section page-container">
        <h2>Cultural Tourism</h2>
        <p>Explore Jharkhand’s tribal communities, festivals, music, and dance forms.</p>
        <div className="card-grid">
          <Card
            title="Chhau Dance"
           image={assets.Chhau}
            description="Traditional masked dance form."
          />
          <Card
            title="Sohrai Painting"
            image={assets.Sohrai}
            description="Wall paintings by tribal women using natural colors."
          />
          <Card
            title="Sarhul Festival"
            image={assets.Sarhul}
            description="Spring festival celebrated with songs, dances, and rituals."
          />
        </div>
      </section>

      {/* ================= ADVENTURE & ECO ================= */}
      <section className="adventure-section page-container">
        <h2>Adventure & Eco Activities</h2>
        <ul className="features-list">
          <li>⛰️ Trekking in Netarhat & Ranchi Hills</li>
          <li>🚣 Boating at Patratu & Dimna Lakes</li>
          <li>🏕️ Forest camping with local guides</li>
          <li>🚴 Cycling and eco-friendly tours</li>
          <li>📷 Wildlife photography tours</li>
        </ul>
      </section>

      {/* ================= MARKETPLACE ================= */}
      <section className="marketplace-section page-container">
        <h2>Marketplace Preview</h2>
        <p>Support local artisans by purchasing handicrafts and eco-friendly products.</p>
        <div className="card-grid">
          <Card
            title="Bamboo Baskets"
            image={assets.Bamboo}
            description="Eco-friendly baskets made by local artisans."
          />
          <Card
            title="Tribal Jewelry"
            image={assets.Jewelry}
            description="Authentic ornaments inspired by tribal heritage."
          />
          <Card
            title="Organic Products"
            image={assets.Bamboo}
            description="Millets, honey, and natural products directly from villages."
          />
        </div>
        <a id="" href="/Marketplace" className="cta-btn">Explore Marketplace</a>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="testimonials page-container">
        <h2>What Travelers Say</h2>
        <div className="card-grid">
          <div className="testimonial">
            <p>“EcoTour Jharkhand helped me plan a memorable trip!”</p>
            <strong>- Priya Sharma</strong>
          </div>
          <div className="testimonial">
            <p>“I loved exploring the tribal culture and handicrafts.”</p>
            <strong>- Arjun Mehta</strong>
          </div>
          <div className="testimonial">
            <p>“Jharkhand is truly beautiful! Amazing experiences!”</p>
            <strong>- Sarah Thomas</strong>
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="faq page-container">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-list">
          <div>
            <h3>Best time to visit Jharkhand?</h3>
            <p>October to March for pleasant weather and sightseeing.</p>
          </div>
          <div>
            <h3>How to book local guides?</h3>
            <p>Book verified guides directly through the platform securely.</p>
          </div>
          <div>
            <h3>Multiple language support?</h3>
            <p>Yes! Hindi, English, and local languages are supported.</p>
          </div>
        </div>
      </section>

      {/* ================= CALL TO ACTION ================= */}
      <section className="cta-section">
        <h2>Ready to Explore?</h2>
        <p>Plan your sustainable journey through Jharkhand today!</p>
        <a href="/Itinerary" className="cta-btn">Start Your Journey</a>
      </section>

    </div>
  );
}

export default Home;
