// src/components/CollegePremium.jsx
import React, { useEffect, useState, useRef } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Navbar,
  Nav,
} from "react-bootstrap";
import { Link as ScrollLink } from "react-scroll";
import Slider from "react-slick";

import InstagramIcon from "@mui/icons-material/Instagram";
import YouTubeIcon from "@mui/icons-material/YouTube";
import FacebookIcon from "@mui/icons-material/Facebook";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./college-premium.css";
import { Link } from "react-router-dom";
import {
  AiFillApi,
} from "react-icons/ai";
import { FaStethoscope, FaBriefcase } from "react-icons/fa";
import { GiBookshelf, GiGymBag } from "react-icons/gi";
import { MdLocalHospital } from "react-icons/md";

export default function CollegePremium() {
  // Admission form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    program: "",
    message: "",
  });
  const [status, setStatus] = useState({ color: "", text: "" });

  // Animated counters
  const [studentsCount, setStudentsCount] = useState(0);
  const [placementsCount, setPlacementsCount] = useState(0);
  const [programsCount, setProgramsCount] = useState(0);

  const heroRef = useRef(null);

  useEffect(() => {
    // initialize AOS
    AOS.init({ duration: 800, once: true, easing: "ease-out-cubic" });

    // counters animation
    animateValue(0, 12000, 1500, setStudentsCount); // students
    animateValue(0, 9800, 1500, setPlacementsCount); // placements/alumni
    animateValue(0, 45, 1200, setProgramsCount); // programs
  }, []);

  // parallax hero scroll effect
  useEffect(() => {
    function onScroll() {
      if (!heroRef.current) return;
      const sc = window.scrollY;
      heroRef.current.style.backgroundPosition = `center ${20 - sc * 0.08}%`;
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function animateValue(start, end, duration, setter) {
    const startTime = performance.now();
    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const value = Math.floor(start + (end - start) * progress);
      setter(value);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  // tilt handler for cards (simple)
  function handleTilt(e) {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const dx = (x - cx) / cx; // -1..1
    const dy = (y - cy) / cy;
    card.style.transform = `rotateX(${(-dy * 6).toFixed(2)}deg) rotateY(${(
      dx * 8
    ).toFixed(2)}deg) translateZ(6px)`;
    card.style.boxShadow = `${-dx * 12}px ${dy * 12}px 30px rgba(0,0,0,0.45)`;
  }
  function handleTiltReset(e) {
    const card = e.currentTarget;
    card.style.transform = `rotateX(0deg) rotateY(0deg) translateZ(0px)`;
    card.style.boxShadow = `0 12px 30px rgba(0,0,0,0.25)`;
  }

  // form handlers
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.id]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, program, message } = formData;
    if (!name || !email || !program || !message) {
      setStatus({ color: "danger", text: "Please fill all fields." });
      return;
    }
    setStatus({
      color: "success",
      text: "Submitted — our admissions team will contact you.",
    });
    setFormData({ name: "", email: "", program: "", message: "" });
  };

  // slider settings
  const heroSlider = {
    dots: false,
    infinite: true,
    speed: 900,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    fade: true,
    autoplaySpeed: 5000,
  };
  const recruiterSlider = {
    dots: false,
    infinite: true,
    speed: 2500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 0,
    cssEase: "linear",
    arrows: false,
  };

  return (
    <>
      {/* NAV */}
      <Navbar expand="lg" fixed="top" className="premium-navbar">
        <Container>
          <Navbar.Brand className="brand">Study India</Navbar.Brand>
          <Navbar.Toggle />
          <Navbar.Collapse className="justify-content-end">
            <Nav>
              {[
                "home",
                "programs",
                "about",
                "placements",
                "admission",
                "contact",
              ].map((id) => (
                <ScrollLink
                  key={id}
                  to={id}
                  smooth
                  offset={-72}
                  duration={600}
                  className="nav-link premium-link"
                  style={{color:"white"}}
                >
                  {id.charAt(0).toUpperCase() + id.slice(1)}
                </ScrollLink>
              ))}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* HERO with parallax + overlay + subtle particles via CSS */}
      <header
        ref={heroRef}
        className="premium-hero"
        id="home"
        style={{ backgroundImage: "url('/college.jpg')" }}
      >
        <div className="hero-overlay" />
        <Container className="hero-inner" data-aos="fade-up">
          <Row className="align-items-center">
            <Col md={7}>
              <h1 className="hero-title">
                Shaping Innovators — Leading Education & Research
              </h1>
              <p className="hero-sub">
                Cutting-edge curriculum, world-class faculty and strong industry
                partnerships.
              </p>
              <div className="hero-ctas">
                <ScrollLink
                  to="admission"
                  smooth
                  offset={-72}
                  className="btn btn-glow"
                  style={{color:"white"}}
                >
                   For Enquiry
                </ScrollLink>
                
              </div>

              <div
                className="hero-stats mt-4"
                data-aos="zoom-in"
                data-aos-delay="200"
              >
                <div className="stat">
                  <div className="stat-number">
                    {studentsCount.toLocaleString()}
                  </div>
                  <div className="stat-label">Alumni & Students</div>
                </div>
                <div className="stat">
                  <div className="stat-number">
                    {placementsCount.toLocaleString()}
                  </div>
                  <div className="stat-label">Placements & Internships</div>
                </div>
                <div className="stat">
                  <div className="stat-number">{programsCount}</div>
                  <div className="stat-label">Programs</div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </header>

      {/* Programs */}
<section id="programs" className="section section-dark">
  <Container>
    <div className="section-header" data-aos="fade-up">
      <h2>Top Courses</h2>
      <p>Select a major field to explore top colleges</p>
    </div>

    <Row>
      {[
        {
          title: "Engineering",
          desc: "B.E, B.Tech, Diploma Engineering Programs",
          icon: <AiFillApi size={40} />
        },
        {
          title: "MBBS / Medical",
          desc: "MBBS, BDS, Nursing, Paramedical & Allied Health",
          icon: <FaStethoscope size={40} />
        },
        {
          title: "Arts & Science",
          desc: "B.Sc, B.A, B.Com, BCA & more",
          icon: <GiBookshelf size={40} />
        },
        {
          title: "Physical Education",
          desc: "B.P.Ed, M.P.Ed, Fitness & Sports Sciences",
          icon: <GiGymBag size={40} />
        },
        {
          title: "Management",
          desc: "MBA, BBA, Executive Management Courses",
          icon: <FaBriefcase size={40} />
        },
        {
          title: "Nursing & Paramedical",
          desc: "B.Sc Nursing, Lab Technician, Physiotherapy",
          icon: <MdLocalHospital size={40} />
        }
      ].map((p, i) => (
        <Col
          md={4}
          key={i}
          className="mb-4"
          data-aos="fade-up"
          data-aos-delay={i * 80}
        >
          <div className="program-card">
            <div className="program-icon">{p.icon}</div>

            <div className="program-content">
              <h5>{p.title}</h5>
              <p>{p.desc}</p>

              <Link
                to={`/colleges?category=${encodeURIComponent(p.title)}`}
                className="link-cta"
              >
                Apply
              </Link>
            </div>
          </div>
        </Col>
      ))}
    </Row>
  </Container>
</section>

      {/* About */}
      <section id="about" className="section section-light">
        <Container>
          <Row>
            <Col md={6} data-aos="fade-right">
              <h3>About Study India</h3>
              <p>
                Study India is a trusted admission guidance platform helping
                students choose the right college based on their goals,
                interests, and career path. We connect students with top
                institutions across India through a transparent and hassle-free
                admission process.
              </p>

              <ul className="about-list">
                <li>Personalized college recommendations</li>
                <li>Direct admission support in top universities & colleges</li>
                <li>
                  Expert counseling for engineering, medical, arts & management
                </li>
              </ul>
            </Col>

            <Col md={6} data-aos="fade-left">
              <div
                className="about-image"
                style={{ backgroundImage: "url('/Study_india.png')" }}
              />
            </Col>
          </Row>
        </Container>
      </section>

      {/* Placements / Recruiters carousel */}
      <section id="placements" className="section section-dark">
        <Container>
          <div className="section-header" data-aos="fade-up">
            <h2>Admission Partner Colleges</h2>
            <p>Top institutions you can apply for through our service</p>
          </div>
          <div data-aos="fade-up" data-aos-delay="120">
            <Slider {...recruiterSlider} className="recruiter-slider">
              {[
                "/skcet-logo.png",
                "/srm_logo.png",
                "/saveetha_logo.png",
                "/Anna_logo.png",
                "/American_logo.png",
              ].map((logo, i) => (
                <div key={i} className="recruiter-item">
                  <img src={logo} alt="logo" />
                </div>
              ))}
            </Slider>
          </div>
        </Container>
      </section>

      {/* Admission / Contact */}
      <section id="admission" className="section section-light">
        <Container>
          <Row>
            <Col md={6} data-aos="fade-up">
              <h3>Start Your Enquiry</h3>
              <p>
                Fill the quick enquiry and our counselors will guide you through
                admission, scholarships and campus visits.
              </p>
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Name</Form.Label>
                  <Form.Control
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Program</Form.Label>
                  <Form.Select
                    id="program"
                    value={formData.program}
                    onChange={handleChange}
                  >
                    <option value="">Select Program</option>
                    <option>B.Tech</option>
                    <option>BBA</option>
                    <option>MBA</option>
                  </Form.Select>
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Message</Form.Label>
                  <Form.Control
                    id="message"
                    as="textarea"
                    rows={3}
                    value={formData.message}
                    onChange={handleChange}
                  />
                </Form.Group>

                <div className="d-flex gap-2">
                  <Button type="submit" className="btn-primary btn-fill">
                    Submit
                  </Button>
                  <Button
                    variant="outline-secondary"
                    onClick={() =>
                      setFormData({
                        name: "",
                        email: "",
                        program: "",
                        message: "",
                      })
                    }
                  >
                    Reset
                  </Button>
                </div>

                {status.text && (
                  <div className={`mt-3 alert alert-${status.color}`}>
                    {status.text}
                  </div>
                )}
              </Form>
            </Col>

            <Col md={6} data-aos="fade-up" data-aos-delay="120">
              <div className="contact-card" style={{ padding: 24 }}>
                <h5>Visit Us</h5>
                <p>Study India of Technology, Chennai</p>
                <p>
                  <strong>Email:</strong> admissions@studyindia.edu
                </p>
                <p>
                  <strong>Phone:</strong> +91 9080765375
                </p>

                <div className="social-row mt-3">
                  <a href="#">
                    <InstagramIcon />
                  </a>
                  <a href="#">
                    <FacebookIcon />
                  </a>
                  <a href="#">
                    <LinkedInIcon />
                  </a>
                  <a href="#">
                    <YouTubeIcon />
                  </a>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Footer */}
      <footer className="premium-footer">
        <Container className="d-flex justify-content-between align-items-center">
          <div>© {new Date().getFullYear()} Study India of Technology</div>
          <div className="footer-links">
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
            <a href="/contact">Contact</a>
          </div>
        </Container>
      </footer>
    </>
  );
}
