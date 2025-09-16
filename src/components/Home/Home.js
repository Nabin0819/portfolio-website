import React from 'react';
import './Home.css';
import profilePic from '../../assets/profile.jpg'; // your profile image

const Home = () => {
  return (
    <section id="home" className="home">
      <div className="home__profile">
        <img src={profilePic} alt="Profile" />
      </div>
      <h1 className="home__name">Nabin Maharjan</h1>
      <p className="home__tagline">A Creative Freelancer & Full Stack Developer</p>
      <div className="home__scroll">Scroll Down</div>
    </section>
  );
};

export default Home;
