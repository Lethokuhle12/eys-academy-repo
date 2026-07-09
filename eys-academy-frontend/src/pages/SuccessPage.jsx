// SuccessPage.jsx
import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FaCheckCircle, 
  FaHome, 
  FaUserCheck, 
  FaEnvelope, 
  FaPhone, 
  FaCalendarAlt,
  FaArrowRight,
  FaGraduationCap,
  FaDownload,
  FaWhatsapp
} from 'react-icons/fa';
import { RiTeamFill } from 'react-icons/ri';

const SuccessPage = () => {
  const navigate = useNavigate();

  // Get registration data from localStorage or state management
  const registrationData = JSON.parse(localStorage.getItem('registrationData')) || {};

  useEffect(() => {
    // Add confetti effect on mount
    const confetti = () => {
      const confettiCount = 150;
      const confettiColors = ['#3B82F6', '#8B5CF6', '#10B981', '#F59E0B', '#EF4444'];
      
      for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.cssText = `
          position: fixed;
          width: ${Math.random() * 10 + 5}px;
          height: ${Math.random() * 10 + 5}px;
          background: ${confettiColors[Math.floor(Math.random() * confettiColors.length)]};
          top: -20px;
          left: ${Math.random() * 100}vw;
          border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
          animation: fall ${Math.random() * 3 + 2}s linear forwards;
          z-index: 9999;
        `;
        document.body.appendChild(confetti);
        
        // Remove confetti after animation
        setTimeout(() => confetti.remove(), 5000);
      }
    };

    confetti();

    // Clear localStorage after 30 seconds
    const timer = setTimeout(() => {
      localStorage.removeItem('registrationData');
    }, 30000);

    return () => clearTimeout(timer);
  }, []);

  const handleDownloadConfirmation = () => {
    // Create a confirmation document
    const content = `
      EXUBERANT YOUNG STARS ACADEMY
      ==============================
      
      REGISTRATION CONFIRMATION
      
      Dear ${registrationData.parentName || 'Parent/Guardian'},
      
      We are delighted to confirm that ${registrationData.studentName} ${registrationData.studentSurname}
      has been successfully registered with Exuberant Young Stars Academy.
      
      REGISTRATION DETAILS:
      ---------------------
      Student Name: ${registrationData.studentName} ${registrationData.studentSurname}
      Grade: ${registrationData.grade}
      Subjects: ${registrationData.subjects?.join(', ') || 'Not specified'}
      Registration Date: ${new Date().toLocaleDateString()}
      Reference ID: EYS-${Date.now().toString().slice(-8)}
      
      IMPORTANT INFORMATION:
      ---------------------
      1. Monthly Fee: R200 per month
      2. Banking Details available on homepage
      3. Classes start: Next Monday
      4. Bring required stationery on first day
      
      Contact us at: 065 607 8500
      Email: exuberantyoungstars@eyscom.com
      
      Thank you for choosing Exuberant Young Stars Academy!
      "Developing Future Pioneers"
    `;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `EYS-Registration-${registrationData.studentName}-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const steps = [
    { icon: <FaUserCheck />, title: 'Registration Complete', desc: 'Your details are saved in our system' },
    { icon: <FaEnvelope />, title: 'Confirmation Email', desc: 'Check your email for details (if provided)' },
    { icon: <FaCalendarAlt />, title: 'Orientation Day', desc: 'Join us next Monday at 08:00' },
    { icon: <FaGraduationCap />, title: 'Start Learning', desc: 'Begin your journey to excellence' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      {/* Background Pattern */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        <div className="absolute top-0 left-0 w-72 h-72 bg-green-300 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-300 rounded-full translate-x-1/3 translate-y-1/3"></div>
      </div>

      <div className="container mx-auto px-4 py-12 relative z-10">
        {/* Main Success Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-8 text-white">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                    className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center"
                  >
                    <FaCheckCircle className="text-4xl" />
                  </motion.div>
                  <div className="absolute inset-0 bg-white/30 rounded-full animate-ping"></div>
                </div>
                <div>
                  <h1 className="text-4xl font-bold">Registration Successful!</h1>
                  <p className="text-green-100 mt-2">Welcome to Exuberant Young Stars Academy</p>
                </div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4">
                <p className="font-mono text-lg">ID: EYS-{Date.now().toString().slice(-8)}</p>
                <p className="text-sm opacity-90">{new Date().toLocaleDateString('en-GB')}</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-8 md:p-12">
            {/* Student Welcome */}
            <div className="text-center mb-12">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-3xl font-bold text-gray-800 mb-4"
              >
                Welcome, <span className="text-green-600">{registrationData.studentName}!</span>
              </motion.h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                You're now part of our growing family of future pioneers. Get ready to embark on an exciting 
                academic journey towards excellence.
              </p>
            </div>

            {/* Registration Summary */}
            {registrationData.studentName && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mb-12"
              >
                <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                  <RiTeamFill className="text-green-600" />
                  Registration Summary
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-200">
                    <h4 className="font-bold text-gray-700 mb-4">Student Details</h4>
                    <div className="space-y-3">
                      <p className="flex justify-between">
                        <span className="text-gray-600">Name:</span>
                        <span className="font-semibold">{registrationData.studentName} {registrationData.studentSurname}</span>
                      </p>
                      <p className="flex justify-between">
                        <span className="text-gray-600">Grade:</span>
                        <span className="font-semibold">{registrationData.grade || 'Not specified'}</span>
                      </p>
                      <p className="flex justify-between">
                        <span className="text-gray-600">Age:</span>
                        <span className="font-semibold">{registrationData.age || 'N/A'}</span>
                      </p>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200">
                    <h4 className="font-bold text-gray-700 mb-4">Contact Information</h4>
                    <div className="space-y-3">
                      <p className="flex justify-between">
                        <span className="text-gray-600">Phone:</span>
                        <span className="font-semibold">{registrationData.phone || 'Not provided'}</span>
                      </p>
                      <p className="flex justify-between">
                        <span className="text-gray-600">Parent:</span>
                        <span className="font-semibold">{registrationData.parentName || 'Not provided'}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

       

            {/* Important Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="bg-gradient-to-r from-yellow-50 to-amber-50 border border-yellow-200 rounded-2xl p-6 mb-8"
            >
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <FaCalendarAlt className="text-amber-600" />
                Important Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Monthly fee: <strong>R200</strong> (Non-refundable)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>First class: <strong>Next Monday at 08:00</strong></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Bring required stationery on first day</span>
                  </li>
                </ul>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Location: Palmridge Ext6 Secondary</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Contact: <strong>065 607 8500</strong></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>WhatsApp updates available</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link
                to="/"
                className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-3 w-full sm:w-auto group"
              >
                <FaHome />
                Go to Home Page
                <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
              </Link>

              <a
                href="https://wa.me/27656078500?text=Hi%20EYS%20Academy,%20I%20just%20registered%20and%20have%20a%20question"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-green-500 to-teal-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-3 w-full sm:w-auto group"
              >
                <FaWhatsapp />
                Ask on WhatsApp
              </a>
            </motion.div>

           
          </div>

          {/* Footer Note */}
          <div className="bg-gray-50 p-6 border-t border-gray-200">
            <div className="text-center text-gray-600">
              <p className="mb-2">
                Need help? Call us at <strong>065 607 8500</strong> or email{' '}
                <a href="mailto:exuberantyoungstars@eyscom.com" className="text-green-600 hover:text-green-800">
                  exuberantyoungstars@eyscom.com
                </a>
              </p>
             
            </div>
          </div>
        </motion.div>

        {/* Celebration Message */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-green-100 to-emerald-100 px-6 py-3 rounded-full">
            <span className="text-2xl">🎉</span>
            <p className="text-green-800 font-medium">
              Congratulations on taking the first step towards academic excellence!
            </p>
            <span className="text-2xl">🎓</span>
          </div>
        </motion.div>
      </div>

      {/* Confetti Animation Styles */}
      <style jsx global>{`
        @keyframes fall {
          0% {
            transform: translateY(-20px) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }

        .confetti {
          animation: fall linear forwards;
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .float-animation {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default SuccessPage;