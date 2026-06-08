import React, { useState, useMemo } from 'react';
import PropTypes from 'prop-types';
import image from '../image/image.png'; 

const About = ({ contactId = 'contact' }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  
  const skills = useMemo(() => [
    { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
    { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
    { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
    { name: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
    { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
    { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
    { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
    { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
    { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
    { name: 'AWS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg' },
    { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
    { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' }
  ], []);
  
  const personalInfo = useMemo(() => [
    {
      icon: (
        <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
      title: 'Name',
      value: 'Mao Sokchea'
    },
    {
      icon: (
        <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      title: 'Email',
      value: 'Mao_sokchea@pp.bbu.edu.kh',
      isEmail: true
    },
    {
      icon: (
        <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      title: 'Experience',
      value: '1+ Years'
    },
    {
      icon: (
        <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      title: 'Location',
      value: 'Phnom Penh, Cambodia'
    }
  ], []);

  return (
    <section id="about" className="relative bg-white py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-slate-50 z-0" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-500/5 rounded-full blur-[100px] z-0" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-orange-200/30 rounded-full blur-[80px] z-0" />
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-100/30 rounded-full blur-3xl opacity-40 z-0" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-50 rounded-full text-orange-600 text-sm font-medium border border-orange-100 mb-4">
            <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
            Get to know me
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-800 mb-4">
            About <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full mx-auto" />
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="flex-1 flex justify-center group">
            <div className="relative w-80 md:w-96">
              <div className="absolute -inset-2 bg-gradient-to-r from-orange-400 to-orange-600 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500" />
              
              <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200 border border-orange-100 aspect-[3/4] shadow-xl">
                <img 
                  src={image} 
                  alt="Mao Sokchea - Software Developer portrait"
                  className={`w-full h-full object-cover object-top transition-all duration-500 group-hover:scale-105 ${
                    imageLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                  onLoad={() => setImageLoaded(true)}
                  loading="lazy"
                />
                {!imageLoaded && (
                  <div className="absolute inset-0 bg-gradient-to-br from-slate-200 to-slate-300 animate-pulse" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-orange-500/20 via-transparent to-transparent" />
              </div>

              <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-4 shadow-2xl transform transition-transform duration-300 hover:scale-105">
                <div className="text-white text-center">
                  <div className="text-2xl font-bold">1+</div>
                  <div className="text-xs opacity-90">Years Exp</div>
                </div>
              </div>

              <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-orange-400/40 rounded-tl-2xl" />
              <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-orange-400/40 rounded-br-2xl" />
            </div>
          </div>

          <div className="flex-1 space-y-6">
            <h3 className="text-3xl font-bold text-slate-800">Who am I?</h3>
            <p className="text-slate-600 leading-relaxed">
              I'm <span className="text-orange-500 font-semibold">Mao Sokchea</span>, a passionate Software Developer 
              with experience in building high-quality web applications, creating scalable backend systems, and engaging users.
            </p>
            <p className="text-slate-500 leading-relaxed">
              My journey in software development started with curiosity that has evolved into a career solving problems through code. 
              I believe in writing maintainable code and continuously learning new technologies to stay at the forefront of development.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {personalInfo.map((info, index) => (
                <div key={index} className="flex items-start gap-3 group hover:bg-orange-50 p-2 rounded-lg transition-all duration-300 cursor-pointer">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-orange-200 transition-all duration-300">
                    {info.icon}
                  </div>
                  <div>
                    <h4 className="text-slate-800 font-semibold">{info.title}</h4>
                    {info.isEmail ? (
                      <a href={`mailto:${info.value}`} className="text-slate-500 text-sm hover:text-orange-500 transition-colors duration-300">
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-slate-500 text-sm">{info.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-6 flex flex-wrap gap-4">
              <a href={`#${contactId}`} className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 shadow-lg shadow-orange-500/25 hover:shadow-xl hover:-translate-y-0.5 active:scale-95">
                Let's work together
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
              
              <a href="/resume.pdf" download className="inline-flex items-center gap-2 bg-white border-2 border-orange-500 text-orange-600 hover:bg-orange-50 font-semibold px-6 py-3 rounded-lg transition-all duration-300 hover:-translate-y-0.5 active:scale-95">
                Download Resume
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* 🛠️ បានកែសម្រួលដោះស្រាយ Error នៅត្រង់ផ្នែក Marquee Slider នេះ */}
        <div className="mt-20">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-slate-800 mb-2">Technologies I Work With</h3>
            <p className="text-slate-500">Tools and technologies I've mastered over the years</p>
          </div>
          
          <div className="relative w-full overflow-hidden before:absolute before:left-0 before:top-0 before:z-10 before:h-full before:w-20 before:bg-gradient-to-r before:from-white before:to-transparent after:absolute after:right-0 after:top-0 after:z-10 after:h-full after:w-20 after:bg-gradient-to-l after:from-white after:to-transparent">
            
            <div className="flex gap-4 w-max animate-marquee whitespace-nowrap py-4">
              {/* ជុំទី ១ - បង្ហាញទាំងរូបភាព និងអក្សរ */}
              {skills.map((tech, index) => (
                <span key={`round1-${index}`} className="inline-flex items-center gap-2 px-5 py-2.5 bg-orange-50 border border-orange-100 rounded-xl text-slate-600 text-sm font-medium shadow-sm transition-all duration-300 hover:text-orange-600 hover:border-orange-300 hover:scale-110 cursor-pointer">
                  <img src={tech.icon} alt={tech.name} className="w-5 h-5 object-contain" />
                  {tech.name}
                </span>
              ))}
              {/* ជុំទី ២ */}
              {skills.map((tech, index) => (
                <span key={`round2-${index}`} className="inline-flex items-center gap-2 px-5 py-2.5 bg-orange-50 border border-orange-100 rounded-xl text-slate-600 text-sm font-medium shadow-sm transition-all duration-300 hover:text-orange-600 hover:border-orange-300 hover:scale-110 cursor-pointer">
                  <img src={tech.icon} alt={tech.name} className="w-5 h-5 object-contain" />
                  {tech.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

About.propTypes = {
  contactId: PropTypes.string,
};

About.defaultProps = {
  contactId: 'contact',
};

export default About;