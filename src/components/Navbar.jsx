import React from 'react'

const Navbar = () => {
  return (
    <nav className="navbar glass">
      <div className="nav-container">
        <div className="logo">
          <span className="logo-text">Mohammad Arsh</span>
        </div>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#projects">Projects</a>
          <a href="#contact" className="contact-btn">Contact</a>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{
        __html: `
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 70px;
          z-index: 1000;
          display: flex;
          align-items: center;
          padding: 0 40px;
        }
        .nav-container {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logo-text {
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 1.25rem;
          color: var(--text-primary);
          letter-spacing: -0.01em;
        }
        .nav-links {
          display: flex;
          gap: 32px;
          align-items: center;
        }
        .nav-links a {
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--text-secondary);
        }
        .nav-links a:hover {
          color: var(--text-primary);
        }
        .contact-btn {
          padding: 8px 16px;
          border-radius: 6px;
          border: 1px solid var(--accent-blue);
          color: var(--accent-blue) !important;
        }
        .contact-btn:hover {
          background: rgba(88, 166, 255, 0.1);
        }
        @media (max-width: 768px) {
          .nav-links { gap: 16px; }
          .nav-links a:not(.contact-btn) { display: none; }
          .navbar { padding: 0 20px; }
        }
      `}} />
    </nav>
  )
}

export default Navbar
