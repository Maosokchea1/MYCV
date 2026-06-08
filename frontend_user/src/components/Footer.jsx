import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // 🇰🇭 រក្សាទុក Links/URLs ដើមរបស់ប្អូនទាំងអស់ ១០០% មិនមានការផ្លាស់ប្តូរឡើយ
  const cambodianUniversities = [
    { name: 'Royal University of Phnom Penh (RUPP)', logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcbJCESIFOwjza8H-ggeUAFofFxmKx7WJ7qKYCSj03XA&s=10ttps://upload.wikimedia.org/wikipedia/commons/e/ea/Royal_University_of_Phnom_Penh_Seal.png' },
    { name: 'Institute of Technology of Cambodia (ITC)', logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5_XUEbbK9G9kjDrm-KdkIZ6yQyoaItYNV0yqwRqYpmA&s=10' },
    { name: 'Royal University of Law and Economics (RULE)', logo: 'https://ddprule.org/wp-content/uploads/2024/08/416-4168713_logo-of-rule-cambodia-royal-university-of-law.png' },
    { name: 'American University of Phnom Penh (AUPP)', logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqdKcyuJw2JVvX1Jpyzw8kdMZlWdl94XKfcwOZpI4rEWvyqA73WFkbtWs&s=10' },
    { name: 'Paragon International University', logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpNUENCW_coXwLndk5dWtqp_tS6jaGvIwZ74LBFBuMlFCbS9-mFj3hYWk&s=10' },
    { name: 'National University of Management (NUM)', logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzEE_983V4sVbeD01klGdWvLG4jj_ft1Z1EuiWtRBv_QL1kSeAbvSM9POq&s=10' },
    { name: 'Royal University of Agriculture (RUA)', logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDj1k285mtMSQ7aBfMcmC-JeTt0VGQBVSVDsTD0RfFBQ&s=10' },
    { name: 'Kirirom Institute of Technology (KIT)', logo: 'https://academics-bucket-sj19asxm-prod.s3.ap-southeast-1.amazonaws.com/6b5ccec8-4626-4f4f-aefb-50d273458507/feature-image.jpg' },
    { name: 'Build Bright University (BBU)', logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCQSBv-uzxx-zCnhzLjlZUAiV4l-Cn1XOPaVUf2F5IgQ&s=10' },
    { name: 'Panasastra University of Cambodia (PUC)', logo: 'https://upload.wikimedia.org/wikipedia/en/e/ed/PUC_Logo.png' },
    { name: 'Norton University', logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzEE_983V4sVbeD01klGdWvLG4jj_ft1Z1EuiWtRBv_QL1kSeAbvSM9POq&s=10' },
  ];

  return (
    <footer className="relative bg-white text-slate-800 border-t border-slate-200">
      {/* Gradient Line at top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent" />
      
      {/* 🏫 ផ្នែក Cambodia Universities Slider */}
      <div className="w-full border-b border-slate-100 bg-slate-50/50 py-4">
        <div className="relative w-full overflow-hidden before:absolute before:left-0 before:top-0 before:z-10 before:h-full before:w-24 before:bg-gradient-to-r before:from-white before:to-transparent after:absolute after:right-0 after:top-0 after:z-10 after:h-full after:w-24 after:bg-gradient-to-l after:from-white after:to-transparent">
          <div className="flex gap-10 w-max animate-marquee whitespace-nowrap py-1">
            {/* ជុំទី ១ */}
            {cambodianUniversities.map((uni, index) => (
              <span key={`uni1-${index}`} className="inline-flex items-center gap-4 text-slate-600 hover:text-orange-500 text-sm font-medium transition-colors duration-300 cursor-pointer group">
                {/* 🎨 ប្រអប់រង្វង់មូលជំនួយទម្រង់ Logo ឱ្យមានរាងស្អាត ស៊ីមេទ្រី និងមិនរមួលរូប */}
                <div className="w-12 h-12 rounded-full bg-white p-1.5 shadow-sm border border-slate-200/80 flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-105">
                  <img 
                    src={uni.logo} 
                    alt={`${uni.name} logo`} 
                    className="w-full h-full aspect-square object-contain rounded-full" 
                    onError={(e) => {
                      // ការពារករណី Link ណាដំណើរការមិនរួច វានឹងបង្ហាញទង់ជាតិការពារខូច UI
                      e.target.src = 'https://flagcdn.com/kh.svg';
                      e.target.className = "w-8 h-5 object-cover rounded-sm shadow-xs";
                    }}
                  />
                </div>
                <span>{uni.name}</span>
              </span>
            ))}
            {/* ជុំទី ២ */}
            {cambodianUniversities.map((uni, index) => (
              <span key={`uni2-${index}`} className="inline-flex items-center gap-4 text-slate-600 hover:text-orange-500 text-sm font-medium transition-colors duration-300 cursor-pointer group">
                <div className="w-12 h-12 rounded-full bg-white p-1.5 shadow-sm border border-slate-200/80 flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-105">
                  <img 
                    src={uni.logo} 
                    alt={`${uni.name} logo`} 
                    className="w-full h-full aspect-square object-contain rounded-full" 
                    onError={(e) => {
                      e.target.src = 'https://flagcdn.com/kh.svg';
                      e.target.className = "w-8 h-5 object-cover rounded-sm shadow-xs";
                    }}
                  />
                </div>
                <span>{uni.name}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Column 1 - Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
              MyPortfolio
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Building high-performance backend systems and interactive user experiences.
            </p>
            {/* Social Links */}
            <div className="flex gap-3 pt-2">
              <a href="#" className="text-slate-404 hover:text-orange-500 transition-all duration-300 hover:-translate-y-1">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/>
                </svg>
              </a>
              <a href="#" className="text-slate-400 hover:text-orange-500 transition-all duration-300 hover:-translate-y-1">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
                </svg>
              </a>
              <a href="#" className="text-slate-400 hover:text-orange-500 transition-all duration-300 hover:-translate-y-1">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
                </svg>
              </a>
              <a href="#" className="text-slate-400 hover:text-orange-500 transition-all duration-300 hover:-translate-y-1">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
                  <circle cx="4" cy="4" r="2" stroke="currentColor" fill="none"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div className="space-y-4">
            <h4 className="text-slate-800 font-semibold text-lg">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-slate-500 hover:text-orange-500 transition-colors duration-300 text-sm">Home</a></li>
              <li><a href="#about" className="text-slate-500 hover:text-orange-500 transition-colors duration-300 text-sm">About</a></li>
              <li><a href="#skills" className="text-slate-500 hover:text-orange-500 transition-colors duration-300 text-sm">Skills</a></li>
              <li><a href="#projects" className="text-slate-500 hover:text-orange-500 transition-colors duration-300 text-sm">Projects</a></li>
              <li><a href="https://t.me/sokcheamoa" className="text-slate-500 hover:text-orange-500 transition-colors duration-300 text-sm">Contact</a></li>
            </ul>
          </div>

          {/* Column 3 - Services */}
          <div className="space-y-4">
            <h4 className="text-slate-800 font-semibold text-lg">Services</h4>
            <ul className="space-y-2">
              <li className="text-slate-500 text-sm">Web Development</li>
              <li className="text-slate-500 text-sm">Backend Systems</li>
              <li className="text-slate-500 text-sm">API Development</li>
              <li className="text-slate-500 text-sm">Database Design</li>
              <li className="text-slate-500 text-sm">Cloud Solutions</li>
            </ul>
          </div>

          {/* Column 4 - Contact Info */}
          <div className="space-y-4">
            <h4 className="text-slate-800 font-semibold text-lg">Get in Touch</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-slate-500 text-sm">
                <svg className="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>mao_sokchea@pp.bbu.edu.kh</span>
              </li>
              <li className="flex items-center gap-3 text-slate-500 text-sm">
                <svg className="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Phnom Penh, Cambodia</span>
              </li>
              <li className="flex items-center gap-3 text-slate-500 text-sm">
                <svg className="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18v.01M12 12v.01M12 6v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>+855 090 47 48 32</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-200 text-center">
          <p className="text-slate-500 text-sm">
            © {currentYear} MyPortfolio. All rights reserved.
          </p>
          <p className="text-slate-400 text-xs mt-2">
            Built with React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;