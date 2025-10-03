export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="about-me">
        <h2>Let’s Talk</h2>
        <p>
          Every project starts with a chat. I’d be happy to discuss your project
          and bring in the right people when needed.
        </p>
        <button className="tellme-btn">Tell me about your project</button>
      </div>

      <div className="contact-me">
        <div className="contact-item">
          <h3>Gmail</h3>
          <a href="mailto:giorgi@example.com">giorgi@example.com</a>
        </div>
        <div className="contact-item">
          <h3>Phone</h3>
          <a href="tel:+995544445990">(+995) 544 44 59 90</a>
        </div>

        <div className="social-links">
          <a href="#">
            <i className="fab fa-twitter"></i>
          </a>
          <a href="#">
            <i className="fab fa-facebook"></i>
          </a>
          <a href="#">
            <i className="fab fa-instagram"></i>
          </a>
          <a href="#">
            <i className="fab fa-linkedin"></i>
          </a>
        </div>
      </div>
    </footer>
  );
}
