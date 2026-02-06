import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Home = () => {
  // Example: get user name (you can replace this with auth data later)
  const userName = localStorage.getItem("userName") || "Coder";

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="hero">
        <h2 className="welcome-text">Welcome back, {userName} 👋</h2>
        <h1>Explore the World of Technology</h1>
        <p>
          From building interactive user interfaces to training intelligent
          algorithms — master the tools that power the digital age.
        </p>
        <div className="hero-buttons">
          <button>Start Learning</button>
          <button>Explore Subjects</button>
        </div>
      </section>

      {/* Intro Section */}
      <section className="intro">
        <h2>Master Modern Skills</h2>
        <p>
          Our curriculum focuses on the most in-demand technologies in the
          industry. Whether you want to build the front-end of a website or dive
          into complex data patterns, we have you covered.
        </p>
      </section>

      {/* Popular Subjects from Image */}
      <section className="languages">
        <h2>Available Subjects</h2>
        <div className="language-grid">
          <div className="card">
            <h3>JavaScript</h3>
            <p>
              Master the logic of the web and build dynamic, interactive
              experiences.
            </p>
          </div>

          <div className="card">
            <h3>React</h3>
            <p>
              Learn the most popular library for building modern,
              component-based user interfaces.
            </p>
          </div>

          <div className="card">
            <h3>Python</h3>
            <p>
              A versatile language used for automation, backend development, and
              data science.
            </p>
          </div>

          <div className="card">
            <h3>HTML/CSS</h3>
            <p>
              The essential building blocks for structuring and styling every
              website on the internet.
            </p>
          </div>

          <div className="card">
            <h3>Machine Learning</h3>
            <p>
              Dive into AI by teaching computers to learn from data and make
              predictions.
            </p>
          </div>
        </div>
      </section>

      {/* Why Learn */}
      <section className="why-learn">
        <h2>Why Study These Fields?</h2>
        <ul>
          <li>Build responsive and modern web applications</li>
          <li>Automate repetitive tasks with powerful scripts</li>
          <li>Design intelligent systems with Machine Learning</li>
          <li>Join a massive global community of developers</li>
          <li>Develop a high-value, future-proof skillset</li>
        </ul>
      </section>

     

 

      <Footer />
    </>
  );
};

export default Home;
