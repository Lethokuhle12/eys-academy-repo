// Registration.jsx
import React, { useState, useEffect } from 'react';
import { 
  FaUser, FaBirthdayCake, FaVenusMars, FaUserTie, 
  FaSchool, FaPhone, FaHome, FaMailBulk, FaGraduationCap,
  FaBook, FaWheelchair, FaFileSignature, FaCheckCircle,
  FaArrowRight, FaLock, FaShieldAlt, FaPaperPlane
} from 'react-icons/fa';
import { motion } from 'framer-motion';
import termsPdf from '../assets/TERMS_AND_CONDITIONS_OF_EXCRUCIATING_YOUNG_STARS[1][1] CORRECTION.pdf';
import concentPdf from '../assets/EYS CONCCENT FORM.pdf';


const Registration = () => {
  const [formData, setFormData] = useState({
  studentName: '',
  studentSurname: '',
  dob: '',
  age: '',
  gender: '',
  parentName: '',
  schoolName: '',
  phone: '',
  altPhone: '',
  homeAddress: '',
  postalAddress: '',
  grade: '',
  disability: '',
  disabilityInfo: '',
  subjects: [],
  termsCheckbox: false,
  consentCheckbox: false,
  declarationCheckbox: false
});


  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const subjectsForGrades = {
    "Grade 8": ["English", "Natural Science", "Economics & Management Science", "Maths"],
    "Grade 9": ["English", "Natural Science", "Economics And Management Science", "Maths"],
    "default": ["Physical Science", "Pure Mathematics", "Maths Literacy", "Geography", 
                "Life Science", "History", "Tourism", "Accounting", "Economics", "Business"]
  };

  const currentSubjects = subjectsForGrades[formData.grade] || subjectsForGrades.default;

  useEffect(() => {
    // Set current date
    const currentDate = new Date().toISOString().split('T')[0];
    // This would typically be sent as a hidden field in the form submission
  }, []);

  useEffect(() => {
    if (formData.dob) {
      updateAge();
    }
  }, [formData.dob]);

  useEffect(() => {
    if (formData.grade) {
      // If grade is 8 or 9, auto-select default subjects
      if (formData.grade === "Grade 8" || formData.grade === "Grade 9") {
        const defaultSubjects = subjectsForGrades[formData.grade];
        setFormData(prev => ({ ...prev, subjects: defaultSubjects }));
      } else {
        setFormData(prev => ({ ...prev, subjects: [] }));
      }
    }
  }, [formData.grade]);

  const updateAge = () => {
    const dob = new Date(formData.dob);
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const monthDiff = today.getMonth() - dob.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
      age--;
    }
    
    setFormData(prev => ({ ...prev, age: age < 12 ? '' : age.toString() }));
    
    if (age < 12) {
      setErrors(prev => ({ ...prev, age: 'Age must be 12 or older' }));
    } else {
      setErrors(prev => ({ ...prev, age: '' }));
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name === 'phone' || name === 'altPhone') {
      // Phone validation
      const phonePattern = /^(?:\+27|0)[6-8][0-9]{8}$/;
      if (value && !phonePattern.test(value)) {
        setErrors(prev => ({ ...prev, [name]: 'Invalid South African phone number' }));
      } else {
        setErrors(prev => ({ ...prev, [name]: '' }));
      }
    }

    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubjectToggle = (subject) => {
    const maxSelection = 4;
    let newSubjects;
    
    if (formData.subjects.includes(subject)) {
      newSubjects = formData.subjects.filter(s => s !== subject);
    } else {
      if (formData.subjects.length >= maxSelection) {
        alert(`You can only select up to ${maxSelection} subjects.`);
        return;
      }
      newSubjects = [...formData.subjects, subject];
    }
    
    setFormData(prev => ({ ...prev, subjects: newSubjects }));
  };

  const handleSameAddressToggle = () => {
    if (!formData.postalAddress) {
      setFormData(prev => ({ ...prev, postalAddress: formData.homeAddress }));
    } else if (formData.postalAddress === formData.homeAddress) {
      setFormData(prev => ({ ...prev, postalAddress: '' }));
    } else {
      setFormData(prev => ({ ...prev, postalAddress: formData.homeAddress }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.studentName) newErrors.studentName = 'Student name is required';
    if (!formData.studentSurname) newErrors.studentSurname = 'Surname is required';
    if (!formData.dob) newErrors.dob = 'Date of birth is required';
    if (formData.age && parseInt(formData.age) < 12) newErrors.age = 'Age must be 12 or older';
    if (!formData.gender) newErrors.gender = 'Gender is required';
    if (!formData.parentName) newErrors.parentName = "Parent's name is required";
    if (!formData.schoolName) newErrors.schoolName = 'School name is required';
    if (!formData.phone) newErrors.phone = 'Phone number is required';
    if (!formData.homeAddress) newErrors.homeAddress = 'Home address is required';
    if (!formData.grade) newErrors.grade = 'Grade is required';
    if (formData.subjects.length === 0) newErrors.subjects = 'Select at least one subject';
    if (!formData.disability) newErrors.disability = 'Please specify disability status';
    if (!formData.termsCheckbox) newErrors.termsCheckbox = 'You must accept the terms and conditions';
    if (!formData.concentCheckbox) newErrors.concentCheckbox = 'You must accept the concert form';
    if (!formData.declarationCheckbox) newErrors.declarationCheckbox = 'You must accept the declaration';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  
  if (!validateForm()) {
    alert('Please fix the errors in the form.');
    return;
  }

  setIsSubmitting(true);
  
  try {
    // Prepare data for Google Apps Script (using URLSearchParams instead of FormData)
    const formDataForSubmit = new URLSearchParams();
    Object.entries(formData).forEach(([key, value]) => {
      if (key === 'subjects') {
        formDataForSubmit.append('subjectsString', value.join(', '));
      } else if (key === 'termsCheckbox' || key === 'concertCheckbox' || key === 'declarationCheckbox') {
        formDataForSubmit.append(key, value ? 'true' : 'false');
      } else {
        formDataForSubmit.append(key, value || '');
      }
    });
    
    // Add current date as hidden field
    const currentDate = new Date().toISOString().split('T')[0];
    formDataForSubmit.append('current_date', currentDate);
    
    const response = await fetch('https://script.google.com/macros/s/AKfycbyCHCQ72QwRbh_P4zTSzDysjgJ-8jBOqw20Wu3D_QYZ2gMO1jY-j2EWcukEbYxwwYvw/exec', {
      method: 'POST',
      mode: 'no-cors', // Add this to prevent CORS errors
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formDataForSubmit.toString()
    });
    
    // With no-cors mode, we can't read the response, but the request goes through
    // Save data for success page and redirect
    localStorage.setItem('registrationData', JSON.stringify(formData));
    window.location.href = '/success';
    
  } catch (error) {
    console.error('Submission error:', error);
    alert('There was an error submitting the form. Please try again.');
  } finally {
    setIsSubmitting(false);
  }
};
  return (
    
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Success Message */}
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 bg-gradient-to-r from-green-500 to-emerald-600 text-white p-6 rounded-2xl shadow-2xl"
          >
            <div className="flex items-center gap-4">
              <FaCheckCircle className="text-3xl" />
              <div>
                <h3 className="text-xl font-bold">Registration Successful!</h3>
                <p className="opacity-90">We've received your registration. We'll contact you soon.</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full mb-4">
            <FaUser className="text-lg" />
            <span className="font-bold">Student Registration</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Join Exuberant Young Stars
          </h1>
          <p className="text-gray-600 text-lg">Complete the form below to start your academic journey</p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-2xl overflow-hidden"
        >
          <form onSubmit={handleSubmit} className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Student Information */}
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                  <FaUser className="text-blue-600" />
                  Student Information
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      First Name *
                    </label>
                    <input
                      type="text"
                      name="studentName"
                      value={formData.studentName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                      placeholder="Enter first name"
                    />
                    {errors.studentName && (
                      <p className="text-red-500 text-sm mt-1">{errors.studentName}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Surname *
                    </label>
                    <input
                      type="text"
                      name="studentSurname"
                      value={formData.studentSurname}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                      placeholder="Enter surname"
                    />
                    {errors.studentSurname && (
                      <p className="text-red-500 text-sm mt-1">{errors.studentSurname}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                      <FaBirthdayCake /> Date of Birth *
                    </label>
                    <input
                      type="date"
                      name="dob"
                      value={formData.dob}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                    />
                    {errors.dob && (
                      <p className="text-red-500 text-sm mt-1">{errors.dob}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Age
                    </label>
                    <input
                      type="text"
                      name="age"
                      value={formData.age}
                      readOnly
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-gray-50"
                      placeholder="Auto-calculated"
                    />
                    {errors.age && (
                      <p className="text-red-500 text-sm mt-1">{errors.age}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                      <FaVenusMars /> Gender *
                    </label>
                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                    {errors.gender && (
                      <p className="text-red-500 text-sm mt-1">{errors.gender}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Parent & Contact Information */}
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                  <FaUserTie className="text-purple-600" />
                  Parent & Contact Information
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Parent's Full Name *
                    </label>
                    <input
                      type="text"
                      name="parentName"
                      value={formData.parentName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                      placeholder="Enter parent's full name"
                    />
                    {errors.parentName && (
                      <p className="text-red-500 text-sm mt-1">{errors.parentName}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                      <FaSchool /> School Name *
                    </label>
                    <input
                      type="text"
                      name="schoolName"
                      value={formData.schoolName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                      placeholder="Enter school name"
                    />
                    {errors.schoolName && (
                      <p className="text-red-500 text-sm mt-1">{errors.schoolName}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                      <FaPhone /> Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                      placeholder="+27 83 123 4567"
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Alternative Phone Number
                    </label>
                    <input
                      type="tel"
                      name="altPhone"
                      value={formData.altPhone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                      placeholder="+27 83 123 4567"
                    />
                    {errors.altPhone && (
                      <p className="text-red-500 text-sm mt-1">{errors.altPhone}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Address Information */}
              <div className="space-y-6 md:col-span-2">
                <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                  <FaHome className="text-green-600" />
                  Address Information
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Home Address *
                    </label>
                    <textarea
                      name="homeAddress"
                      value={formData.homeAddress}
                      onChange={handleInputChange}
                      rows="4"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                      placeholder="Enter complete home address"
                    />
                    {errors.homeAddress && (
                      <p className="text-red-500 text-sm mt-1">{errors.homeAddress}</p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-sm font-medium text-gray-700 flex items-center gap-2">
                        <FaMailBulk /> Postal Address
                      </label>
                      <button
                        type="button"
                        onClick={handleSameAddressToggle}
                        className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                      >
                        {formData.postalAddress === formData.homeAddress ? 'Clear' : 'Same as Home'}
                      </button>
                    </div>
                    <textarea
                      name="postalAddress"
                      value={formData.postalAddress}
                      onChange={handleInputChange}
                      rows="4"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                      placeholder="Enter postal address (if different)"
                    />
                  </div>
                </div>
              </div>

              {/* Academic Information */}
              <div className="space-y-6 md:col-span-2">
                <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                  <FaGraduationCap className="text-yellow-600" />
                  Academic Information
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Grade *
                    </label>
                    <select
                      name="grade"
                      value={formData.grade}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                    >
                      <option value="">Select Grade</option>
                      <option value="Grade 8">Grade 8</option>
                      <option value="Grade 9">Grade 9</option>
                      <option value="Grade 10">Grade 10</option>
                      <option value="Grade 11">Grade 11</option>
                      <option value="Grade 12">Grade 12</option>
                    </select>
                    {errors.grade && (
                      <p className="text-red-500 text-sm mt-1">{errors.grade}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                      <FaLock /> Maximum 4 subjects
                    </label>
                    <div className="text-sm text-gray-500 mb-2">
                      Selected: {formData.subjects.length}/4
                    </div>
                  </div>
                </div>

                {/* Subjects Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
                  {currentSubjects.map((subject, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => handleSubjectToggle(subject)}
                      className={`p-3 rounded-xl border-2 transition-all flex items-center justify-center gap-2 ${
                        formData.subjects.includes(subject)
                          ? 'bg-blue-600 text-white border-blue-600 shadow-lg'
                          : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50'
                      }`}
                    >
                      <FaBook className="text-sm" />
                      <span className="text-sm font-medium">{subject}</span>
                    </button>
                  ))}
                </div>
                {errors.subjects && (
                  <p className="text-red-500 text-sm mt-1">{errors.subjects}</p>
                )}
              </div>

              {/* Disability Information */}
              <div className="space-y-6 md:col-span-2">
                <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                  <FaWheelchair className="text-red-600" />
                  Disability Information
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Does the learner have any disability? *
                    </label>
                    <div className="flex gap-6">
                      {['Yes', 'No'].map((option) => (
                        <label key={option} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="disability"
                            value={option}
                            checked={formData.disability === option}
                            onChange={handleInputChange}
                            className="w-5 h-5 text-blue-600"
                          />
                          <span className="text-gray-700">{option}</span>
                        </label>
                      ))}
                    </div>
                    {errors.disability && (
                      <p className="text-red-500 text-sm mt-1">{errors.disability}</p>
                    )}
                  </div>

                  {formData.disability === 'Yes' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Please provide details:
                      </label>
                      <textarea
                        name="disabilityInfo"
                        value={formData.disabilityInfo}
                        onChange={handleInputChange}
                        rows="3"
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                        placeholder="Enter disability details (if any)"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Terms and Agreements */}
              <div className="space-y-6 md:col-span-2">
                <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                  <FaShieldAlt className="text-indigo-600" />
                  Terms & Agreements
                </h3>

                <div className="space-y-4 bg-gray-50 p-6 rounded-2xl">
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="termsCheckbox"
                      name="termsCheckbox"
                      checked={formData.termsCheckbox}
                      onChange={handleInputChange}
                      className="mt-1 w-5 h-5 text-blue-600 rounded"
                    />
                    <div>
                      <label htmlFor="termsCheckbox" className="text-gray-700 cursor-pointer">
                        I accept the{' '}
                        <a 
                          href={termsPdf}
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-800 font-medium"
                        >
                          Terms and Conditions
                        </a>
                      </label>
                      {errors.termsCheckbox && (
                        <p className="text-red-500 text-sm mt-1">{errors.termsCheckbox}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="concentCheckbox"
                      name="concentCheckbox"
                      checked={formData.concentCheckbox}
                      onChange={handleInputChange}
                      className="mt-1 w-5 h-5 text-blue-600 rounded"
                    />
                    <div>
                      <label htmlFor="concentCheckbox" className="text-gray-700 cursor-pointer">
                        I accept the{' '}
                        <a 
                          href={concentPdf} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-800 font-medium"
                        >
                          EYS Consent Form
                        </a>
                      </label>
                      {errors.concentCheckbox && (
                        <p className="text-red-500 text-sm mt-1">{errors.concentCheckbox}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Declaration */}
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-200">
                  <h4 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <FaFileSignature className="text-blue-600" />
                    Declaration
                  </h4>
                  <div className="space-y-4 text-gray-600">
                    <p>
                      I, <span className="font-bold">{formData.parentName || '(Parent(s)/Guardian(s))'}</span>, hereby certify to the best of my knowledge that 
                      the above information is true and accurate. I understand that if any information is found to be false or misleading, the 
                      applicant (learner) can be expelled or disqualified, and all fees forfeited at The Exuberant Young Star.
                    </p>
                    <p>
                      I understand that fees (Non-Refundable) must be paid in full prior to my child attending the academy and that 
                      payment of fees confirms my registration and acknowledgment that I have read, understood, and agreed to The 
                      Exuberant Young Stars Academies Terms and Conditions.
                    </p>
                  </div>

                  <div className="mt-6 flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="declarationCheckbox"
                      name="declarationCheckbox"
                      checked={formData.declarationCheckbox}
                      onChange={handleInputChange}
                      className="mt-1 w-5 h-5 text-blue-600 rounded"
                    />
                    <div>
                      <label htmlFor="declarationCheckbox" className="text-gray-700 cursor-pointer font-medium">
                        I acknowledge and agree to the declaration above *
                      </label>
                      {errors.declarationCheckbox && (
                        <p className="text-red-500 text-sm mt-1">{errors.declarationCheckbox}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Banking Note */}
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl border border-green-200">
                  <p className="text-green-700 font-medium flex items-center gap-2">
                    <FaCheckCircle />
                    Please find our banking details at the bottom of our home page
                  </p>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="mt-12 text-center">
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-12 py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-3 mx-auto disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Processing...
                  </>
                ) : (
                  <>
                    Complete Registration
                    <FaPaperPlane />
                  </>
                )}
              </motion.button>
              
              <p className="text-gray-500 text-sm mt-4">
                All fields marked with * are required
              </p>
            </div>
          </form>
        </motion.div>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-12 text-center text-gray-600"
        >
          <p className="mb-4">Need help? Contact us at <span className="font-bold">065 607 8500</span></p>
          <p className="text-sm">© {new Date().getFullYear()} Exuberant Young Stars Academy. All rights reserved.</p>
        </motion.div>
      </div>

      <style jsx global>{`
        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #4f46e5, #7c3aed);
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #4338ca, #6d28d9);
        }
        
        /* Smooth transitions */
        * {
          transition: background-color 0.3s ease, border-color 0.3s ease;
        }
      `}</style>
    </div>
  );
};

export default Registration;