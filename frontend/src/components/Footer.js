import React from 'react';
import '../styles/Footer.css';
import mailIcon from '../assests/icons/email.png';
import phoneIcon from '../assests/icons/telephone.png';
import locationIcon from '../assests/icons/location.png';
import linkedInIcon from '../assests/icons/linkedin.png';
import githubIcon from '../assests/icons/github.png';
import instagramIcon from '../assests/icons/instagram.png';


const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                {/* About Section */}
                <div className="footer-section">
                    <h3>About Me</h3>
                    <p>
                        Full Stack Developer with a passion for clean code, modern UI/UX, and scalable web applications.
                        I enjoy turning ideas into functional, visually appealing digital experiences.
                    </p>
                    <a href="#contact" className="cta-link">Let’s work together →</a>
                </div>

                {/* Contact Section */}
                <div className="footer-section">
                    <h3>Contact</h3>
                    <ul className="contact-list">
                        <li>
                            <img src={mailIcon} alt="Email" className="contact-icon"/>
                            zunairprof@gmail.com
                        </li>
                        <li>
                            <img src={phoneIcon} alt="Phone" className="contact-icon"/>
                            +92 324 4165 642
                        </li>
                        <li>
                            <img src={locationIcon} alt="Location" className="contact-icon"/>
                            Lahore, Pakistan
                        </li>
                    </ul>
                </div>

                {/* Social Links Section */}
                <div className="footer-section">
                    <h3>Follow Me</h3>
                    <div className="social-links">
                        <a href="https://www.linkedin.com/in/zunair-sarwar-401323221/" target="_blank"
                           rel="noopener noreferrer">
                            <img src={linkedInIcon} alt="LinkedIn" className="contact-icon"/> LinkedIn
                        </a>
                        <a href="https://github.com/Zunairzz" target="_blank" rel="noopener noreferrer">
                            <img src={githubIcon} alt="Github" className="contact-icon"/> GitHub
                        </a>
                        <a href="https://www.instagram.com/zun_i333/" target="_blank" rel="noopener noreferrer">
                            <img src={instagramIcon} alt="Instagram" className="contact-icon"/> Instagram
                        </a>
                    </div>
                </div>
            </div>

            {/* Copyright */}
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Pixel Drift. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;