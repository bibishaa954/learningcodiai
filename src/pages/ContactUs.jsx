import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const ContactUs = () => {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="hero">
        <h2 className="welcome-text">We’d Love to Hear From You 💬</h2>
        <h1>Contact Us</h1>
        <p>
          Have questions, feedback, or need help getting started? Reach out and
          our team will be happy to support you on your coding journey.
        </p>
      </section>

      {/* Contact Info */}
      <section className="intro">
        <h2>Get In Touch</h2>
        <p>Email us anytime and we’ll respond as soon as possible.</p>
        <p>
          <strong>Email:</strong> support@codeworld.com
        </p>
        <p>
          <strong>Location:</strong> Online — Serving learners worldwide 🌍
        </p>
      </section>

      {/* Contact Form */}
      <section className="languages">
        <h2>Send Us a Message</h2>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="5" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </section>

      {/* FAQ or Help */}
      <section className="why-learn">
        <h2>Need Quick Help?</h2>
        <ul>
          <li>Check our beginner guides for step-by-step help</li>
          <li>Explore learning paths to choose your direction</li>
          <li>Join the community to ask questions and share progress</li>
        </ul>
      </section>

     

      <Footer />
    </>
  );
};

export default ContactUs;
