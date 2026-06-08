import React, { useState } from 'react';

const Project = () => {
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      category: "fullstack",
      tech: ["React", "Node.js", "MongoDB", "Tailwind"],
      image: "/image/project1.jpg",
      description: "Full-stack e-commerce platform with payment integration, user authentication, and admin dashboard.",
      features: ["User Auth", "Payment Gateway", "Admin Panel", "Product Management"],
      link: "#",
      github: "#"
    },
    {
      id: 2,
      title: "Task Management App",
      category: "frontend",
      tech: ["React", "TypeScript", "Tailwind", "Redux"],
      image: "/image/project2.jpg",
      description: "Collaborative task management application with real-time updates and team features.",
      features: ["Real-time Updates", "Drag & Drop", "Team Collaboration", "Task Analytics"],
      link: "#",
      github: "#"
    },
    {
      id: 3,
      title: "Weather Dashboard",
      category: "frontend",
      tech: ["React", "API", "Chart.js", "CSS"],
      image: "/image/project3.jpg",
      description: "Real-time weather dashboard with interactive maps and weather forecasts.",
      features: ["Live Weather", "7-day Forecast", "Interactive Maps", "Weather Alerts"],
      link: "#",
      github: "#"
    },
    {
      id: 4,
      title: "Social Media API",
      category: "backend",
      tech: ["Node.js", "Express", "MongoDB", "JWT"],
      image: "/image/project4.jpg",
      description: "RESTful API for social media platform with authentication and real-time messaging.",
      features: ["JWT Auth", "Real-time Chat", "Post Management", "User Profiles"],
      link: "#",
      github: "#"
    },
    {
      id: 5,
      title: "Portfolio Website",
      category: "frontend",
      tech: ["React", "Tailwind", "Framer Motion"],
      image: "/image/project5.jpg",
      description: "Modern portfolio website with smooth animations and responsive design.",
      features: ["Smooth Animations", "Responsive", "Dark Mode", "SEO Optimized"],
      link: "#",
      github: "#"
    },
    {
      id: 6,
      title: "Analytics Dashboard",
      category: "fullstack",
      tech: ["Next.js", "PostgreSQL", "Chart.js", "Prisma"],
      image: "/image/project6.jpg",
      description: "Business analytics dashboard with data visualization and reporting.",
      features: ["Data Visualization", "Custom Reports", "Export Data", "Real-time Analytics"],
      link: "#",
      github: "#"
    }
  ];

  const categories = [
    { id: "all", name: "All Projects" },
    { id: "frontend", name: "Frontend" },
    { id: "backend", name: "Backend" },
    { id: "fullstack", name: "Full Stack" }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <section id="projects" className="relative bg-white py-20 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-slate-50 z-0" />
      
      {/* Decorative Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-500/5 rounded-full blur-[120px] z-0" />
      <div className="absolute top-40 right-10 w-72 h-72 bg-orange-200/30 rounded-full blur-[100px] z-0" />
      <div className="absolute bottom-20 left-10 w-80 h-80 bg-blue-100/30 rounded-full blur-[100px] z-0" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-50 rounded-full text-orange-600 text-sm font-medium border border-orange-100 mb-4">
            <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
            My Portfolio
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-800 mb-4">
            Featured <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills and expertise
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full mx-auto mt-4" />
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 ${
                filter === cat.id
                  ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/25'
                  : 'bg-orange-50 text-slate-600 hover:bg-orange-100 border border-orange-100'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-orange-300 transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/10 hover:-translate-y-2"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden h-48 bg-gradient-to-br from-slate-100 to-slate-200">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    e.target.src = `https://via.placeholder.com/400x300/fef3c7/ea580c?text=${project.title}`;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-orange-500/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-orange-500 transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-slate-500 text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-orange-50 border border-orange-100 rounded-md text-orange-600 text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Features List */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.features.slice(0, 2).map((feature, idx) => (
                    <span key={idx} className="text-slate-500 text-xs flex items-center gap-1">
                      <span className="w-1 h-1 bg-orange-500 rounded-full" />
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-2">
                  <a
                    href={project.link}
                    className="flex-1 text-center bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-medium px-4 py-2 rounded-lg transition-all duration-300 text-sm"
                  >
                    Live Demo
                  </a>
                  <a
                    href={project.github}
                    className="flex-1 text-center bg-orange-50 hover:bg-orange-100 text-slate-600 font-medium px-4 py-2 rounded-lg transition-all duration-300 border border-orange-100 text-sm"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <a
            href="#"
            className="inline-flex items-center gap-2 px-8 py-3 bg-orange-50 hover:bg-orange-100 text-slate-600 rounded-lg transition-all duration-300 border border-orange-100 hover:border-orange-300 group"
          >
            <span>View More Projects</span>
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Project;