
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-about">
          <h2>HR<span>.</span></h2>
          <p>
            Creating beautiful and responsive
            websites with passion and creativity.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-social">
          <h3>Let's Connect</h3>
          <p>Feel free to connect with me!</p>
          <a href="#contact">Contact Me →</a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Humna Rizwan. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
