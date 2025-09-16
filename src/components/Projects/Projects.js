import { motion } from 'framer-motion';
import './Projects.css';

const projects = [
  {
    id: 1,
    title: "Project 1",
    description: "A brief description of what this project is about and what technologies were used.",
    technologies: ["React", "Node.js", "MongoDB"],
    image: "project1.jpg",
    link: "#",
    github: "#"
  },
  {
    id: 2,
    title: "Project 2",
    description: "A brief description of what this project is about and what technologies were used.",
    technologies: ["JavaScript", "CSS", "HTML"],
    image: "project2.jpg",
    link: "#",
    github: "#"
  },
  {
    id: 3,
    title: "Project 3",
    description: "A brief description of what this project is about and what technologies were used.",
    technologies: ["Python", "Django", "PostgreSQL"],
    image: "project3.jpg",
    link: "#",
    github: "#"
  }
];

const Projects = () => {
  return (
    <motion.section 
      id="projects"
      className="projects-section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="projects__container">
        <h2 className="projects__title">My Projects</h2>
        <div className="projects__grid">
          {projects.map((project) => (
            <motion.div 
              key={project.id}
              className="projects__card"
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="projects__image-container">
                <img 
                  src={`/images/${project.image}`} 
                  alt={project.title} 
                  className="projects__image"
                />
              </div>
              <div className="projects__content">
                <h3 className="projects__card-title">{project.title}</h3>
                <p className="projects__description">{project.description}</p>
                <div className="projects__technologies">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="projects__tech">{tech}</span>
                  ))}
                </div>
                <div className="projects__links">
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="projects__link">
                    Live Demo
                  </a>
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="projects__link">
                    GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Projects;
