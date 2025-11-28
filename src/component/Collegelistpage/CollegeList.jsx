import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FaUniversity,
  FaStethoscope,
  FaBriefcase,
  FaList,
  FaThLarge,
  FaBookmark,
  FaArrowLeft,
} from "react-icons/fa";
import { GiBookshelf, GiGymBag } from "react-icons/gi";
import { MdLocalHospital } from "react-icons/md";
import "./CollegeList.css";
import { useState, useEffect } from "react";

export default function CollegeList() {
  const navigate = useNavigate();

  const colleges = [
    // ⭐ ENGINEERING
    { name: "IIT Madras", category: "Engineering", rank: 1 },
    { name: "NIT Trichy", category: "Engineering", rank: 8 },
    { name: "CEG – Anna University", category: "Engineering", rank: 13 },
    { name: "MIT Chromepet", category: "Engineering", rank: 20 },
    { name: "PSG College of Technology", category: "Engineering", rank: 32 },
    { name: "Sri Krishna College of Engineering and Technology", category: "Engineering", rank: 45 },
    { name: "Kumaraguru College of Technology", category: "Engineering", rank: 55 },
    { name: "SSN College of Engineering", category: "Engineering", rank: 56 },
    { name: "Velammal Engineering College", category: "Engineering", rank: 90 },
    { name: "Hindustan Institute of Technology & Science", category: "Engineering", rank: 102 },

    // ⭐ MBBS / MEDICAL
    { name: "Madras Medical College", category: "MBBS / Medical", rank: 5 },
    { name: "Stanley Medical College", category: "MBBS / Medical", rank: 12 },
    { name: "PSG Institute of Medical Sciences", category: "MBBS / Medical", rank: 20 },
    { name: "SRM Medical College", category: "MBBS / Medical", rank: 33 },
    { name: "Saveetha Medical College", category: "MBBS / Medical", rank: 41 },
    { name: "SIMATS Medical College", category: "MBBS / Medical", rank: 58 },
    { name: "Christian Medical College (CMC) Vellore", category: "MBBS / Medical", rank: 3 },
    { name: "Government Villupuram Medical College", category: "MBBS / Medical", rank: 72 },

    // ⭐ ARTS & SCIENCE
    { name: "Loyola College", category: "Arts & Science", rank: 2 },
    { name: "American College", category: "Arts & Science", rank: 25 },
    { name: "PSG College of Arts & Science", category: "Arts & Science", rank: 17 },
    { name: "Madras Christian College (MCC)", category: "Arts & Science", rank: 7 },
    { name: "Women’s Christian College", category: "Arts & Science", rank: 15 },
    { name: "St. Joseph’s College (Trichy)", category: "Arts & Science", rank: 12 },
    { name: "Bishop Heber College", category: "Arts & Science", rank: 18 },
    { name: "Hindusthan College of Arts & Science", category: "Arts & Science", rank: 28 },

    // ⭐ PHYSICAL EDUCATION
    { name: "YMCA College of Physical Education", category: "Physical Education", rank: 1 },
    { name: "Tamil Nadu Physical Education & Sports University", category: "Physical Education", rank: 3 },
    { name: "Alagappa University – Physical Education", category: "Physical Education", rank: 4 },
    { name: "Lakshmi Bai National College of Physical Education (TN Wing)", category: "Physical Education", rank: 7 },

    // ⭐ MANAGEMENT
    { name: "IIM Trichy", category: "Management", rank: 6 },
    { name: "Great Lakes Institute of Management", category: "Management", rank: 20 },
    { name: "SRM School of Management", category: "Management", rank: 36 },
    { name: "PSG Institute of Management", category: "Management", rank: 18 },
    { name: "Loyola Institute of Business Administration (LIBA)", category: "Management", rank: 9 },
    { name: "Anna University DOMS", category: "Management", rank: 23 },
  ];

  const categoryIcons = {
    Engineering: <FaUniversity />,
    "MBBS / Medical": <FaStethoscope />,
    "Arts & Science": <GiBookshelf />,
    "Physical Education": <GiGymBag />,
    Management: <FaBriefcase />,
    "Nursing & Paramedical": <MdLocalHospital />,
  };

  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const urlCategory = params.get("category");

  const [filter, setFilter] = useState(urlCategory || "All");
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔥 NEW: List View
  const [listView, setListView] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1400);
  }, []);

  const filteredColleges = colleges.filter((c) => {
    const matchesCategory = filter === "All" || c.category === filter;
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleFavorite = (name) => {
    setFavorites((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]
    );
  };

  return (
    <div className="college-page">
      {/* 🔙 Back Button */}
      <button className="back-btn" onClick={() => navigate("/")}>
        <FaArrowLeft /> Back
      </button>

      <h2 className="title">Find Your Dream College</h2>

      {/* 🔍 Search */}
      <input
        type="text"
        className="search-box"
        placeholder="Search college..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* ⭐ Category Filter Pill Tabs */}
      <div className="category-tabs">
        {["All", "Engineering", "MBBS / Medical", "Arts & Science", "Physical Education", "Management"].map(
          (cat) => (
            <button
              key={cat}
              className={`tab ${filter === cat ? "active" : ""}`}
              onClick={() => setFilter(cat)}
            >
              {categoryIcons[cat] || "🏷️"} {cat}
            </button>
          )
        )}
      </div>

      {/* 🟦 List / Grid Toggle */}
      <button className="view-toggle" onClick={() => setListView(!listView)}>
        {listView ? <FaThLarge /> : <FaList />}
      </button>

      {/* ⏳ Shimmer */}
      {loading ? (
        <div className="shimmer-wrapper">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="shimmer-card"></div>
          ))}
        </div>
      ) : (
        <div className={listView ? "list-view" : "college-grid"}>
          {filteredColleges.map((c, i) => (
            <div
              key={i}
              className={`college-card theme-${c.category.replace(/[^A-Za-z]/g, "")}`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="rank-badge">#{c.rank}</div>

              <div className="card-header">
                <FaUniversity className="college-icon" />
                <button
                  className={`bookmark-btn ${favorites.includes(c.name) ? "saved" : ""}`}
                  onClick={() => toggleFavorite(c.name)}
                >
                  <FaBookmark />
                </button>
              </div>

              <h3>{c.name}</h3>
              <p className="cat-line">
                {categoryIcons[c.category]} {c.category}
              </p>

              <Link className="apply-btn" to={`/apply/${encodeURIComponent(c.name)}`}>
                Apply Now →
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
