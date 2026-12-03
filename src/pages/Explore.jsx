import { useState, useEffect } from "react";

const fallbackProperties = [
  {
    id: 1,
    name: "Otaniemi Timber Studio A2",
    location: "Espoo • Otaniemi (Aalto University Hub)",
    price: 510,
    type: "Studio",
    furnished: true,
    distance: "3 min walk to Otaniemi Metro",
    tag: "HOAS Partner",
    description: "All utilities & heating included",
    size: "24 m² • Studio • Available 1 Sep",
    amenities: ["Sauna Turn", "100M Fiber", "Bike Storage"],
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=700"
  },
  {
    id: 2,
    name: "Kallio Bohemian Loft Room",
    location: "Helsinki • Kallio & Sörnäinen",
    price: 420,
    type: "Shared Flat Room",
    furnished: true,
    distance: "5 min walk to Sörnäinen Metro",
    tag: "Top Choice",
    description: "Fixed electricity fee €15",
    size: "18 m² • 2-Person Shared • Immediate Move-in",
    amenities: ["Communal Kitchen", "In-building Laundry", "Fast WiFi"],
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700"
  },
  {
    id: 3,
    name: "Tikkurila Bright Student Loft",
    location: "Vantaa • Tikkurila Transit Hub",
    price: 480,
    type: "1-Bedroom Loft",
    furnished: true,
    distance: "14 min Train to Central Helsinki",
    tag: "Zone B",
    description: "Heating included",
    size: "28 m² • Private Loft • Available 1 Oct",
    amenities: ["Glazed Balcony", "Lift", "Commuter Train 2 min"],
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=700"
  },
  {
    id: 4,
    name: "Kamppi Quiet Courtyard Studio",
    location: "Helsinki • Kamppi & Töölö",
    price: 620,
    type: "Studio",
    furnished: true,
    distance: "4 min to Kamppi Hub",
    tag: "Zone A Prime",
    description: "Sauna & heating included",
    size: "26 m² • Studio • Available 15 Sep",
    amenities: ["Geothermal Heat", "Quiet Courtyard", "Rooftop Sauna"],
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=700"
  },
  {
    id: 5,
    name: "Tapiola Garden Quarter Flat",
    location: "Espoo • Tapiola & Otaniemi",
    price: 390,
    type: "Shared Room",
    furnished: true,
    distance: "6 min bike to Aalto Campus",
    tag: "Budget Pick",
    description: "All inclusive",
    size: "16 m² • 3-Person Shared • Immediate Move-in",
    amenities: ["Sauna Night Tue/Sat", "Near Sello & Metro", "Free Laundry"],
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=700"
  },
  {
    id: 6,
    name: "Myyrmäki Campus Residence Studio",
    location: "Vantaa • Myyrmäki Hub",
    price: 440,
    type: "Studio",
    furnished: true,
    distance: "400m to Metropolia UAS",
    tag: "Zone B Transit",
    description: "Fiber 100M & water included",
    size: "22 m² • Private Studio • Available 1 Sep",
    amenities: ["Resident Gym", "Direct I-Train Link", "Elevator"],
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=700"
  }
];

const normalizeProperty = (item) => ({
  id: item._id || item.id,
  name: item.name || item.title || "Student Apartment",
  location:
      item.location ||
      `${item.city || "Helsinki"}${item.zone ? ` • ${item.zone}` : ""}`,
  price: item.price ?? 0,
  type: item.type || "Studio",
  furnished: item.furnished ?? true,
  distance:
      item.distance ||
      (item.transit?.line && item.transit?.time
          ? `${item.transit.time} via ${item.transit.line}`
          : "Near public transit"),
  tag: item.tag || (item.available === false ? "Unavailable" : "Available"),
  description: item.description || "Student housing listing",
  size: item.size || "Student Unit",
  amenities: Array.isArray(item.amenities) ? item.amenities : ["WiFi", "Heating"],
  image:
      item.image ||
      item.image_url ||
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=700"
});

export default function Explore() {
  const [listings, setListings] = useState(fallbackProperties);
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("All Cities");
  const [saved, setSaved] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/api/properties")
        .then((res) => res.json())
        .then((data) => {
          if (Array.isArray(data) && data.length > 0) {
            setListings(data.map(normalizeProperty));
          }
        })
        .catch((err) => {
          console.error("Error fetching properties from backend:", err);
        });
  }, []);

  const filteredProperties = listings.filter((home) => {
    const matchesSearch =
        home.name.toLowerCase().includes(search.toLowerCase()) ||
        home.location.toLowerCase().includes(search.toLowerCase());

    const matchesCity =
        city === "All Cities" || home.location.includes(city);

    return matchesSearch && matchesCity;
  });

  const toggleSave = (id) => {
    setSaved((previous) =>
        previous.includes(id)
            ? previous.filter((item) => item !== id)
            : [...previous, id]
    );
  };

  return (
      <div className="explore-page">
        <div className="explore-container">

          {/* 2. Hero Section – Center Alignment */}
          <section className="explore-hero-section">
            {/* Small orange decorative element */}
            <div className="hero-decorative-badge">
              <span className="hero-badge-dot"></span>
              <span>Student Living in Finland</span>
              <span className="hero-badge-sparkle">✦</span>
            </div>

            {/* Centered Main Heading */}
            <h1 className="explore-hero-heading">
              Find Your Next Home in Finland
              <span className="hero-heading-dot">.</span>
            </h1>

            {/* Centered Subtitle */}
            <p className="explore-hero-subtitle">
              Verified student apartments across Helsinki, Espoo and Vantaa.
            </p>

            {/* Centered Search Bar */}
            <div className="explore-search-wrapper">
              <div className="explore-search-box">
              <span className="material-symbols-outlined search-box-icon">
                search
              </span>
                <input
                    type="text"
                    placeholder="Search by property name or location..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="explore-search-input"
                    aria-label="Search by property name or location"
                />
                {search && (
                    <button
                        type="button"
                        onClick={() => setSearch("")}
                        className="search-clear-btn"
                        title="Clear search"
                        aria-label="Clear search query"
                    >
                  <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>
                    close
                  </span>
                    </button>
                )}
              </div>
            </div>

            {/* Centered City Selection Buttons */}
            <div className="explore-city-filters">
              {["All Cities", "Helsinki", "Espoo", "Vantaa"].map((item) => (
                  <button
                      key={item}
                      type="button"
                      onClick={() => setCity(item)}
                      className={`city-filter-btn ${city === item ? "active" : ""}`}
                  >
                    <span className="city-filter-dot"></span>
                    {item}
                  </button>
              ))}
            </div>
          </section>

          {/* Results Bar */}
          <div className="results-header-bar">
            <h2 className="results-count-title">
              Showing {filteredProperties.length} verified student homes
            </h2>
            <span className="results-count-badge">
            {city}
          </span>
          </div>

          {/* Property Grid */}
          <div className="explore-property-grid">
            {filteredProperties.map((home) => {
              const isSaved = saved.includes(home.id);
              return (
                  <article key={home.id} className="property-card-item">
                    <div className="card-image-wrap">
                      <img
                          src={home.image}
                          alt={home.name}
                          className="card-img"
                          loading="lazy"
                      />
                      <span className="card-tag-badge">{home.tag}</span>
                      <span className="card-type-badge">{home.type}</span>
                    </div>

                    <div className="card-content">
                      <div className="card-price-row">
                        <div>
                          <span className="card-price">€{home.price}</span>
                          <span className="card-price-period">/ month</span>
                        </div>
                      </div>

                      <h3 className="card-title">{home.name}</h3>

                      <p className="card-location">
                    <span className="material-symbols-outlined" style={{ fontSize: '15px', color: '#F07828' }}>
                      location_on
                    </span>
                        {home.location}
                      </p>

                      <p className="card-desc">{home.description}</p>

                      <div className="card-specs-row">
                        <span>📐 {home.size}</span>
                        <span>🚇 {home.distance}</span>
                      </div>

                      <p className="card-amenities">
                        {home.amenities.join(" • ")}
                      </p>

                      <button
                          type="button"
                          onClick={() => toggleSave(home.id)}
                          className={`card-save-btn ${isSaved ? "is-saved" : ""}`}
                          aria-label={isSaved ? "Saved flat" : "Save flat"}
                      >
                    <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>
                      {isSaved ? "favorite" : "favorite_border"}
                    </span>
                        {isSaved ? "Saved" : "Save Flat"}
                      </button>
                    </div>
                  </article>
              );
            })}
          </div>

        </div>
      </div>
  );
}


