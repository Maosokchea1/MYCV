import React, { useRef } from 'react';

const Skills = () => {
  const scrollRef = useRef(null);

  // 🛠️ បានកែប្រែ Icon ត្រង់ Category នីមួយៗទៅជា URL SVG ពី Devicon
  const skills = {
    frontend: {
      title: "Frontend Development",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
      skills: [
        { name: "React", level: 90 },
        { name: "Next.js", level: 85 },
        { name: "Tailwind CSS", level: 88 },
        { name: "TypeScript", level: 82 },
        { name: "HTML/CSS", level: 92 }
      ]
    },
    backend: {
      title: "Backend Development",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      skills: [
        { name: "Node.js", level: 87 },
        { name: "Python", level: 85 },
        { name: "Java", level: 80 },
        { name: "PHP", level: 78 }
      ]
    },
    database: {
      title: "Database & Cloud",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
      skills: [
        { name: "MongoDB", level: 85 },
        { name: "PostgreSQL", level: 82 },
        { name: "Docker", level: 75 },
        { name: "AWS", level: 70 }
      ]
    },
    tools: {
      title: "Tools & Others",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      skills: [
        { name: "Git", level: 88 },
        { name: "Figma", level: 75 },
        { name: "Postman", level: 85 },
        { name: "Jest", level: 70 }
      ]
    }
  };

  const techTools = [
    { name: "HTML", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
    { name: "CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
     { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
    { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
    { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
    { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
    { name: "Tailwind", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
    { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
    { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
    { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
    { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
    { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
    { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
    { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" }
  ];

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' 
        ? scrollLeft - clientWidth / 2 
        : scrollLeft + clientWidth / 2;
      
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section id="skills" className="relative bg-white py-20 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-slate-50 z-0" />
      
      {/* Decorative Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-500/5 rounded-full blur-[120px] z-0" />
      <div className="absolute top-20 left-10 w-64 h-64 bg-orange-200/30 rounded-full blur-[80px] z-0" />
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-blue-100/30 rounded-full blur-[100px] z-0" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-50 rounded-full text-orange-600 text-sm font-medium border border-orange-100 mb-4">
            <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
            My Expertise
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-800 mb-4">
            Technical <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">Skills</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Here are some of the technologies and tools I work with
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full mx-auto mt-4" />
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {Object.values(skills).map((category, idx) => (
            <div 
              key={idx}
              className="group bg-white rounded-2xl p-6 border border-slate-200 hover:border-orange-300 transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/5"
            >
              {/* Category Header (កែប្រែត្រង់នេះដោយប្រើ <img> ជំនួសឱ្យអក្សរធម្មតា) */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 p-2 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-center group-hover:bg-orange-50 group-hover:border-orange-100 transition-colors duration-300">
                  <img 
                    src={category.icon} 
                    alt={`${category.title} icon`} 
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-xl font-bold text-slate-800">{category.title}</h3>
              </div>

              {/* Skills List */}
              <div className="space-y-5">
                {category.skills.map((skill, index) => (
                  <div key={index} className="group/skill">
                    <div className="flex justify-between mb-2">
                      <span className="text-slate-700 font-medium text-sm">{skill.name}</span>
                      <span className="text-orange-500 text-sm font-semibold">{skill.level}%</span>
                    </div>
                    <div className="relative h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className="absolute left-0 top-0 h-full bg-gradient-to-r from-orange-400 to-orange-600 rounded-full transition-all duration-1000 ease-out group-hover/skill:shadow-lg group-hover/skill:shadow-orange-500/30"
                        style={{ width: `${skill.level}%` }}
                      >
                        <div className="absolute inset-0 bg-white/20 animate-pulse" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* 🛠️ ផ្នែកស្លាយគ្រាប់បច្ចេកវិទ្យាជាមួយរូបភាព URL */}
        <div className="mt-20 relative group/slider">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-slate-800 mb-2">
              Technologies & Tools
            </h3>
            <p className="text-slate-500">
              Familiar with these modern technologies (Swipe to view more)
            </p>
          </div>

          {/* ប៊ូតុងបញ្ជាឆ្វេងស្តាំ */}
          <div className="absolute left-0 top-[60%] -translate-y-1/2 z-20 opacity-0 group-hover/slider:opacity-100 transition-opacity hidden md:block">
            <button onClick={() => scroll('left')} className="w-10 h-10 rounded-full bg-white border border-slate-200 text-slate-600 flex items-center justify-center shadow-md hover:bg-orange-50 hover:text-orange-500 transition-all active:scale-90">
              ‹
            </button>
          </div>
          <div className="absolute right-0 top-[60%] -translate-y-1/2 z-20 opacity-0 group-hover/slider:opacity-100 transition-opacity hidden md:block">
            <button onClick={() => scroll('right')} className="w-10 h-10 rounded-full bg-white border border-slate-200 text-slate-600 flex items-center justify-center shadow-md hover:bg-orange-50 hover:text-orange-500 transition-all active:scale-90">
              ›
            </button>
          </div>

          {/* Container ស្លាយ */}
          <div 
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto scrollbar-hide snap-x snap-mandatory py-4 px-2"
            style={{ scrollBehavior: 'smooth', WebkitOverflowScrolling: 'touch' }}
          >
            {techTools.map((tech, index) => (
              <div 
                key={index} 
                className="snap-center flex-shrink-0 w-[45%] sm:w-[30%] md:w-[22%] lg:w-[15%] flex justify-center"
              >
                <div className="w-full group flex flex-col items-center justify-center gap-3 p-5 bg-white border border-slate-200 rounded-2xl hover:border-orange-400 hover:shadow-lg transition-all duration-300 cursor-pointer text-center">
                  <div className="w-16 h-16 p-3 bg-orange-50/50 rounded-xl group-hover:bg-orange-100/50 flex items-center justify-center transition-colors group-hover:scale-110 duration-300">
                    <img 
                      src={tech.icon} 
                      alt={`${tech.name} icon`} 
                      className="w-10 h-10 object-contain" 
                      loading="lazy"
                    />
                  </div>
                  <span className="text-slate-700 font-semibold text-sm group-hover:text-orange-600 transition-colors">
                    {tech.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Summary */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center group p-4 rounded-xl bg-orange-50 border border-orange-100 hover:shadow-lg transition-all duration-300">
            <div className="text-3xl font-bold text-orange-500 mb-2 group-hover:scale-110 transition-transform">1+</div>
            <div className="text-slate-600 text-sm">Years Experience</div>
          </div>
          <div className="text-center group p-4 rounded-xl bg-orange-50 border border-orange-100 hover:shadow-lg transition-all duration-300">
            <div className="text-3xl font-bold text-orange-500 mb-2 group-hover:scale-110 transition-transform">10+</div>
            <div className="text-slate-600 text-sm">Projects Completed</div>
          </div>
          <div className="text-center group p-4 rounded-xl bg-orange-50 border border-orange-100 hover:shadow-lg transition-all duration-300">
            <div className="text-3xl font-bold text-orange-500 mb-2 group-hover:scale-110 transition-transform">20+</div>
            <div className="text-slate-600 text-sm">Technologies</div>
          </div>
          <div className="text-center group p-4 rounded-xl bg-orange-50 border border-orange-100 hover:shadow-lg transition-all duration-300">
            <div className="text-3xl font-bold text-orange-500 mb-2 group-hover:scale-110 transition-transform">5+</div>
            <div className="text-slate-600 text-sm">Happy Clients</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;