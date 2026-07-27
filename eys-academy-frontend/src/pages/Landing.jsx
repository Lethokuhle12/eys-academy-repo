// Landing.jsx
import React, { useState, useEffect, useRef } from 'react';
import { 
  FaBars, FaTimes, FaChalkboardTeacher, FaBriefcase, 
  FaHeartbeat, FaGift, FaCalculator, FaFlask, FaLeaf, 
  FaGlobe, FaChartLine, FaCoins, FaBook, FaPlane,
  FaInstagram, FaWhatsapp, FaFacebook, FaTiktok,
  FaUniversity, FaCreditCard, FaCogs, FaIdCard,
  FaPhone, FaEnvelope, FaMapMarkerAlt, FaHome,
  FaInfoCircle, FaConciergeBell, FaPhoneSquare, FaUserPlus,FaPlay
} from 'react-icons/fa';
import { RiAddFill } from 'react-icons/ri';

const Landing = ({ base, alt }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showMoreGallery, setShowMoreGallery] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState(null);
  const menuRef = useRef(null);
  const menuButtonRef = useRef(null);

  const services = [
    { icon: <FaCalculator />, title: 'Pure Mathematics', description: 'Comprehensive tutoring in Algebra, Geometry, Calculus, and more.' },
    { icon: <FaFlask />, title: 'Physical Science', description: 'Expert guidance in Physics and Chemistry.' },
    { icon: <FaLeaf />, title: 'Life Science', description: 'In-depth tutoring in Biology and related fields.' },
    { icon: <FaGlobe />, title: 'Geography', description: 'Detailed lessons in physical and human geography.' },
    { icon: <FaChartLine />, title: 'Accounting', description: 'Expert tutoring in financial and managerial accounting.' },
    { icon: <FaCoins />, title: 'Economics', description: 'Comprehensive lessons in microeconomics and macroeconomics.' },
    { icon: <FaBriefcase />, title: 'Business Studies', description: 'Comprehensive study of entrepreneurship, economics, and business management principles.' },
    { icon: <FaCalculator />, title: 'Maths Literacy', description: 'Guidance in practical applications of mathematics.' },
    { icon: <FaBook />, title: 'History', description: 'Lessons in world history and historical analysis.' },
    { icon: <FaPlane />, title: 'Tourism', description: 'Expert tutoring in tourism principles and practices.' },
  ];

  const panels = [
    { id: 'main-service', title: 'Main Service', icon: <FaChalkboardTeacher />, color: 'bg-[#3CAEFA]', description: 'Grade 8-12, features from more than 5 local and private schools within our organisation, contribute tuition fees of R200 per month covering 4 subjects' },
    { id: 'skills', title: 'Skills Development & Employment', icon: <FaBriefcase />, color: 'bg-[#E8F000]', description: 'We work with high-achieving youth, including university students, who volunteer their time to tutor learners. Our goal is to help students secure the marks needed for higher education' },
    { id: 'health', title: 'Mental Health Services', icon: <FaHeartbeat />, color: 'bg-[#F74040]', description: 'Create a supportive school culture where students feel safe, valued, and respected. Encourage open communication, empathy, and acceptance of mental health issues.' },
    { id: 'career-expo', title: 'Career Expo', icon: <FaBriefcase />, color: 'bg-[#72FF30]', description: 'We help learners explore positive career paths by introducing them to various higher education institutions. For Grade 12 students, we also assist with applications to universities and colleges.' },
    { id: 'donations', title: 'Donations', icon: <FaGift />, color: 'bg-[#FA3BE4]', description: 'We often have food and school wear drives to help the learners that come from disadvantaged families, most commonly we used to offer sandwiches and fruits every Saturday for lunch but unfortunately we had to stop because of lack of financial support.' },
  ];

  const announcements = [
    {
      image: 'images/Clock.jpg',
      title: 'Working Hours:',
      items: ['Mon-Fri: 15:00-17:30', 'Sat & Sun: 08:00-15:00']
    },
    {
      image: 'images/document.jpg',
      title: 'Documents & Registration info:',
      items: ['Report', 'Proof Of Payment', 'Registration', 'R300 Registration Fee', 'R200 Monthly Fee'],
      hasLink: true
    },
    {
      image: 'images/stationary.jpg',
      title: 'Stationery required:',
      items: [
        '1 Typek ream',
        '2x 3-quire books for phys,Acc,Maths & 1x 3-quire for other subjects',
        '4x portfolios:',
        'Blue for Accounting, Economics, and Business',
        'Yellow for Math and Maths Literacy',
        'Green for Physics and Natural Sciences',
        'Red for History',
        'Orange for Tourism',
        'Pink for English',
        'Black for Geography'
      ]
    }
  ];

  const accordionItems = [
    { title: 'One-on-One', content: 'Personalized tutoring sessions tailored to individual student needs.' },
    { title: 'Online Classes', content: 'Flexible virtual learning options for remote students.' },
    { title: 'Group Sessions', content: 'Collaborative learning environment with peer support.' },
    { title: 'Weekend Workshops', content: 'Intensive weekend programs for focused learning.' }
  ];
  const EXTENSIONS = ['jpg','jpeg','png','webp','gif']
  const VIDEO_EXTENSIONS=['mp4','webm','mov']

  const GalleryImage = ({ base, alt, className }) => {
  const [extIndex, setExtIndex] = useState(0);

 
  return (
    <img
      src={`${base}.${EXTENSIONS[extIndex]}`}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      onError={() => {
        setExtIndex((prev) => (prev < EXTENSIONS.length - 1 ? prev + 1 : prev));
      }}
    />
  );
};``
 

  const galleryImages = Array.from({ length: 32 }, (_, i) => ({
      base: `images/IMAGES${i + 1}`,
    }));
 
    
  const [extIndex, setExtIndex] =useState(0);
  

  const handleAccordionClick = (index) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  const scrollToSection = (sectionId) => {
    setIsMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        isMenuOpen &&
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        menuButtonRef.current &&
        !menuButtonRef.current.contains(event.target)
      ) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMenuOpen]);

  return (

    <div className="font-['Roboto',sans-serif] text-gray-800 bg-white">
      {/* Header */}
      <header className="bg-[#001f3f] text-white py-4 sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <img 
              src="images/ESt Logo white(1).PNG" 
              alt="Exuberant Young Stars Logo" 
              className="w-24 h-24 object-contain"
            />
            <h1 className="text-2xl md:text-3xl font-bold text-white">Exuberant Young Stars</h1>
          </div>

          {/* Mobile Menu Button */}
          <button
            ref={menuButtonRef}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-2xl focus:outline-none p-2"
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:block">
            <ul className="flex space-x-6 items-center">
              {['home', 'about-us', 'services', 'contact'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => scrollToSection(item)}
                    className="text-[#ffc107] hover:text-white font-semibold text-lg transition-all duration-300 hover:scale-105"
                  >
                    {item.charAt(0).toUpperCase() + item.slice(1).replace('-', ' ')}
                  </button>
                </li>
              ))}
              <li>
                <button 
                 
                  onClick={()=>window.location.href = '/registration'}
                  className="bg-[#ffc107] text-[#1a237e] px-6 py-2 rounded-lg font-bold hover:bg-[#ffca28] transition transform hover:scale-105 shadow-lg"
                >
                  Register
                </button>
              </li>
            </ul>
          </nav>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav ref={menuRef} className="md:hidden absolute top-full left-0 right-0 bg-[#013161] rounded-lg shadow-xl mt-2 mx-4">
            <ul className="py-4">
              {['home', 'about-us', 'services', 'contact'].map((item) => (
                <li key={item} className="text-center py-2">
                  <button
                    onClick={() => scrollToSection(item)}
                    className="text-white hover:text-[#ffc107] text-lg w-full py-2"
                  >
                    {item.charAt(0).toUpperCase() + item.slice(1).replace('-', ' ')}
                  </button>
                </li>
              ))}
              <li className="text-center py-2">
                <button className="bg-[#ffc107] text-[#1a237e] px-4 py-2 rounded-lg font-bold">
                  Register
                </button>
              </li>
            </ul>
          </nav>
        )}
      </header>

      {/* Hero Section - Enhanced */}
      <section id="home" className="relative min-h-[600px] flex items-center justify-center bg-cover bg-center" style={{ backgroundImage: "url('images/image (1).png')" }}>
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent"></div>
        <div className="relative z-10 text-center text-white px-4 container mx-auto">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 animate-fade-in leading-tight">
            Developing Future <span className="text-[#ffc107]">Pioneers</span>
          </h2>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
            Expert tutoring for grades 8-12 in all subjects
          </p>
          <button
            onClick={() => scrollToSection('about-us')}
            className="bg-gradient-to-r from-[#ffc107] to-[#ffd54f] text-[#1a237e] px-8 py-3 rounded-lg font-bold text-lg hover:bg-[#ffca28] transition transform hover:scale-105 shadow-xl"
          >
            Get Started
          </button>
        </div>
      </section>

      {/* About Us - Enhanced Slider */}
      <section id="about-us" className="py-16 bg-gradient-to-b from-white to-blue-50">
        <h2 className="text-4xl font-bold text-center mb-12">About Us</h2>
        <div className="relative overflow-hidden">
          <div className="flex animate-scroll hover:pause-animation">
            {[...panels, ...panels].map((panel, index) => (
              <div
                key={index}
                className={`${panel.color} text-white rounded-xl p-6 mx-4 min-w-[300px] max-w-[300px] h-[400px] flex flex-col justify-between shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2`}
              >
                <div className="text-4xl mb-4 transform hover:scale-110 transition-transform">
                  {panel.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{panel.title}</h3>
                <p className="flex-grow mb-6">{panel.description}</p>
                <div className="text-4xl text-center opacity-80">
                  {panel.icon}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision - Enhanced */}
      <section className="py-16 relative bg-cover bg-center" style={{ backgroundImage: "url('images/360129434_671475051673133_7791401167115135680_n.jpg')" }}>
        <div className="absolute inset-0 bg-gradient-to-r from-[#001f3f]/90 to-blue-900/90"></div>
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-4xl font-bold text-center mb-12 text-white">Our Mission & Vision</h2>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-white max-w-4xl mx-auto border border-white/20">
            <h3 className="text-3xl font-bold mb-4 text-[#ffc107]">Our Vision</h3>
            <p className="mb-6 text-lg">
              At Exuberant Young Stars Academy, our vision is to empower the youth through education,
              personal development, and community-building, inspired by the African spirit of <strong>Ubuntu</strong>.
            </p>
            
            <h3 className="text-3xl font-bold mb-4 mt-8 text-[#ffc107]">Our Mission</h3>
            <p className="mb-4 text-lg">
              Founded in 2016, Exuberant Young Stars Academy is committed to providing academic excellence,
              fostering skills development, and addressing the mental and emotional well-being of learners.
            </p>
            <p className="text-lg">
              Despite the challenges we face, we are dedicated to expanding our services and making a difference
              in the lives of the youth.
            </p>
          </div>
        </div>
      </section>

      {/* Services - Enhanced */}
      <section id="services" className="py-16 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 transform border border-gray-100 group"
              >
                <div className="text-4xl text-[#1a237e] mb-4 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-blue-600 transition-colors">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Offer - Enhanced */}
      <section id="what-we-offer" className="py-16 bg-[#001f3f]">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/2">
              <p className="text-lg uppercase font-semibold text-[#ffc107] mb-4">
                What We Offer
              </p>
              <h3 className="text-4xl lg:text-5xl font-bold text-white mb-8">
                Solution We<br />Provide
              </h3>
              <img
                src="images/1a651f84-fca9-4021-83b6-22394545b51d.png"
                alt="Solution Image"
                className="w-full max-w-md rounded-2xl shadow-2xl transform hover:scale-[1.02] transition-transform duration-300"
              />
            </div>
            
            <div className="lg:w-1/2">
              {accordionItems.map((item, index) => (
                <div key={index} className="mb-4">
                  <button
                    onClick={() => handleAccordionClick(index)}
                    className="w-full flex justify-between items-center p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-gray-600 hover:bg-white/15 transition-all duration-300 group"
                  >
                    <h4 className="text-2xl font-semibold text-white group-hover:text-[#ffc107] transition-colors">{item.title}</h4>
                    <RiAddFill className={`text-2xl text-white transition-all duration-300 ${activeAccordion === index ? 'rotate-45 scale-110' : 'group-hover:scale-110'}`} />
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ${activeAccordion === index ? 'max-h-96' : 'max-h-0'}`}>
                    <div className="p-6 bg-white/10 backdrop-blur-sm rounded-b-xl">
                      <p className="text-white mb-4">{item.content}</p>
                      <ul className="text-gray-300 space-y-2">
                        <li className="flex items-center gap-2">
                          <span className="text-[#ffc107]">✓</span> Personalized learning plans
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="text-[#ffc107]">✓</span> Expert tutors
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="text-[#ffc107]">✓</span> Progress tracking
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="text-[#ffc107]">✓</span> Flexible scheduling
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Announcements - Enhanced */}
      <section id="announcements" className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Announcements</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {announcements.map((announcement, index) => (
              <div key={index} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group">
                <div className="overflow-hidden">
                  <img
                    src={announcement.image}
                    alt={announcement.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-bold mb-4 group-hover:text-blue-600 transition-colors">{announcement.title}</h4>
                  <ul className="space-y-2">
                    {announcement.items.map((item, idx) => (
                      <li key={idx} className="text-gray-600 flex items-start gap-2">
                        <span className="text-blue-500 mt-1">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  {announcement.hasLink && (
                    <button
                      onClick={() => scrollToSection('footer')}
                      className="mt-4 text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-1"
                    >
                      Banking details →
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Button - Enhanced */}
      <section id="register"className="py-12 bg-gradient-to-r to-indigo-700">
        <div className="container mx-auto px-4 text-center">
          <button
            onClick={() => window.location.href = '/registration'}
            className="bg-gradient-to-r from-[#ffc107] to-[#ffd54f] text-[#1a237e] px-12 py-4 rounded-xl font-bold text-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 shadow-lg"
          >
            Register Now
          </button>
        </div>
      </section>

      {/* Gallery - Enhanced */}
      <section id="gallery" className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Our Gallery</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {galleryImages.slice(0, showMoreGallery ? galleryImages.length : 8).map((img, index) => (
              <div key={index} className="relative group overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300">
                <GalleryImage
                  base={img.base}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <button
              onClick={() => setShowMoreGallery(!showMoreGallery)}
              className="bg-[#1a237e] text-white px-8 py-3 rounded-lg font-bold hover:bg-[#3949ab] transition transform hover:scale-105"
            >
              {showMoreGallery ? 'Show Less' : 'Show More'}
            </button>
          </div>
        </div>
      </section>

      {/* Contact - Enhanced */}
      <section id="contact" className="py-16 bg-gradient-to-b from-gray-100 to-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Contact Us</h2>
          <p className="text-gray-600 mb-8">Click to view any of our pages</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="https://www.instagram.com/exuberantyoungstars/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-full hover:shadow-lg transition transform hover:scale-105 shadow-md">
              <FaInstagram /> Instagram
            </a>
            <a href="https://wa.me/27656078500" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-full hover:shadow-lg transition transform hover:scale-105 shadow-md">
              <FaWhatsapp /> WhatsApp
            </a>
            <a href="https://www.facebook.com/search/top?q=exuberant%20young%20stars" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-full hover:shadow-lg transition transform hover:scale-105 shadow-md">
              <FaFacebook /> Facebook
            </a>
            <a href="https://www.tiktok.com/@exuberantyoungstars?lang=en" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-gradient-to-r from-gray-800 to-black text-white px-6 py-3 rounded-full hover:shadow-lg transition transform hover:scale-105 shadow-md">
              <FaTiktok /> TikTok
            </a>
          </div>
        </div>
      </section>

      {/* Footer - Enhanced */}
      <footer id="footer" className="bg-gradient-to-br from-[#1a237e] to-blue-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="text-xl font-bold mb-4 flex items-center gap-2">
                <FaUniversity /> Banking Details
              </h4>
              <div className="space-y-2 bg-white/5 p-4 rounded-lg">
                <p className="flex items-center gap-2"><FaUniversity /> Bank Name: FIRST NATIONAL BANK</p>
                <p className="flex items-center gap-2"><FaCreditCard /> Account Number: 63132561879</p>
                <p className="flex items-center gap-2"><FaCogs /> Branch Code: 259155</p>
                <p className="flex items-center gap-2"><FaIdCard /> Reference: Learner's name, surname, and Grade (COMPULSORY)</p>
              </div>
            </div>
            
            <div>
              <h4 className="text-xl font-bold mb-4 flex items-center gap-2">
                <FaPhone /> Contact Info
              </h4>
              <div className="space-y-2 bg-white/5 p-4 rounded-lg">
                <p className="flex items-center gap-2"><FaPhone /> 065 607 8500</p>
                <p className="flex items-center gap-2"><FaEnvelope /> exuberantyoungstars@eyscom.com</p>
                <p className="flex items-center gap-2"><FaMapMarkerAlt /> Cnr Sefokabolea and Umnqandane street Palmridge Ext6 Secondary</p>
              </div>
            </div>
            
            <div>
              <h4 className="text-xl font-bold mb-4 flex items-center gap-2">
                <FaHome /> Quick Links
              </h4>
              <ul className="space-y-2 bg-white/5 p-4 rounded-lg">
                {['home', 'about-us', 'services', 'contact'].map((item) => (
                  <li key={item}>
                    <button
                      onClick={() => scrollToSection(item)}
                      className="flex items-center gap-2 hover:text-[#ffc107] transition-colors w-full text-left py-2 hover:translate-x-2 transition-transform"
                    >
                      {item === 'home' && <FaHome />}
                      {item === 'about-us' && <FaInfoCircle />}
                      {item === 'services' && <FaConciergeBell />}
                      {item === 'contact' && <FaPhoneSquare />}
                      {item.charAt(0).toUpperCase() + item.slice(1).replace('-', ' ')}
                    </button>
                  </li>
                ))}
                <li>
                  <button onClick={()=> window.location.href="/registration"}className="flex items-center gap-2 hover:text-[#ffc107] transition-colors w-full text-left py-2 hover:translate-x-2 transition-transform">
                    <FaUserPlus /> Register
                  </button>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="text-center pt-8 border-t border-white/20">
            <p>&copy; {new Date().getFullYear()} Exuberant Young Stars. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-scroll {
          animation: scroll 50s linear infinite;
        }
        
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
        
        .hover\:pause-animation:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

export default Landing;