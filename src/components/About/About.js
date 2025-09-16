import React from 'react';
import './About.css';
import aboutPic from '../../assets/about.jpg';

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about__content">
        <h2 className="section-title">About Me</h2>
        <img src={aboutPic} alt="About Me" className="about__photo" />
        <div className="about__info">
          <p>
            My name is Nabin Maharjan. I'm a Devops and Secops Engineer based Kathmandu, Nepal, and I'm very passionate and dedicated to my work. With 3 years experience as a professional Devops Engineer, I have acquired the skills necessary to automate and deploy apps and website.
          </p>
          <div className="about__details">
            <div><strong>Name:</strong> Nabin Maharjan</div>
            <div><strong>Phone:</strong> +977-9841599354</div>
            <div><strong>Experience:</strong> 3 Years</div>
            <div><strong>Age:</strong> 27</div>
            <div><strong>Address:</strong> kathmandu, Nepal</div>
            <div><strong>Freelance:</strong> Available</div>
          </div>
          <a href="/cv.pdf" download className="btn-download">Download CV</a>
        </div>
      </div>
    </section>
  );
};

export default About;
