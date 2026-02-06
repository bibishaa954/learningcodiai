import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const AboutUs = () => {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="hero">
        <h2 className="welcome-text">About Our Mission 🚀</h2>
        <h1>Empowering the Next Generation of Coders</h1>
        <p>
          We believe coding is a superpower. Our goal is to make programming
          simple, accessible, and exciting for everyone — from beginners to
          future tech leaders.
        </p>
      </section>

      {/* Who We Are */}
      <section className="intro">
        <h2>Who We Are</h2>
        <p>
          We are a community-driven platform passionate about technology and
          education. Our team is made up of developers, designers, and mentors
          who love helping people turn curiosity into real-world skills.
        </p>
        <p>
          Whether you want to build websites, create games, dive into AI, or
          explore cybersecurity, we provide the learning path to get you there.
        </p>
      </section>

      {/* What We Offer */}
      <section className="languages">
        <h2>What We Offer</h2>
        <div className="language-grid">
          <div className="card">
            <h3>Beginner-Friendly Guides</h3>
            <p>Step-by-step tutorials designed for absolute beginners.</p>
          </div>

          <div className="card">
            <h3>Hands-on Projects</h3>
            <p>Practice by building real apps, websites, and tools.</p>
          </div>

          <div className="card">
            <h3>Career Paths</h3>
            <p>Structured roadmaps for web dev, AI, data science, and more.</p>
          </div>

          <div className="card">
            <h3>Community Support</h3>
            <p>Learn together, ask questions, and grow with other coders.</p>
          </div>
        </div>
      </section>

      {/* Our Vision */}
      <section className="why-learn">
        <h2>Our Vision</h2>
        <ul>
          <li>Make tech education accessible to everyone</li>
          <li>Bridge the gap between theory and real-world skills</li>
          <li>Help learners build confidence through practice</li>
          <li>Create a supportive global coding community</li>
        </ul>
      </section>

   

      <Footer />
    </>
  );
};

export default AboutUs;
