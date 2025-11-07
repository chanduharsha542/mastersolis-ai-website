import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Briefcase, MapPin, Clock, DollarSign, Upload, FileText, 
  CheckCircle, TrendingUp, Award, Users, Sparkles, X
} from 'lucide-react';
import { analyzeResume } from '../utils/api';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const Careers = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState(null);
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });
  const [resumeFile, setResumeFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_URL}/api/jobs`);
      if (response.data.success) {
        setJobs(response.data.jobs);
      }
    } catch (error) {
      console.error('Failed to load jobs:', error);
      // Use sample jobs if API fails
      const sampleJobs = [
    {
      id: 1,
      title: 'Senior Full Stack Developer',
      department: 'Engineering',
      location: 'Remote / San Francisco, CA',
      type: 'Full-time',
      salary: '$120k - $180k',
      description: 'We\'re looking for an experienced full stack developer to join our engineering team.',
      requirements: [
        '5+ years of experience with React and Node.js',
        'Strong understanding of system design',
        'Experience with cloud platforms (AWS/Azure)',
        'Excellent problem-solving skills',
      ],
      benefits: ['Health Insurance', 'Remote Work', '401(k)', 'Unlimited PTO'],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      id: 2,
      title: 'AI/ML Engineer',
      department: 'AI Research',
      location: 'Hybrid / New York, NY',
      type: 'Full-time',
      salary: '$140k - $200k',
      description: 'Join our AI team to build cutting-edge machine learning solutions.',
      requirements: [
        'MS/PhD in Computer Science or related field',
        'Experience with TensorFlow or PyTorch',
        'Strong Python programming skills',
        'Published research is a plus',
      ],
      benefits: ['Health Insurance', 'Stock Options', 'Learning Budget', 'Gym Membership'],
      color: 'from-purple-500 to-pink-500',
    },
    {
      id: 3,
      title: 'UI/UX Designer',
      department: 'Design',
      location: 'Remote',
      type: 'Full-time',
      salary: '$90k - $130k',
      description: 'Create beautiful and intuitive user experiences for our products.',
      requirements: [
        '3+ years of UI/UX design experience',
        'Proficiency in Figma and Adobe Creative Suite',
        'Strong portfolio demonstrating design skills',
        'Understanding of user-centered design principles',
      ],
      benefits: ['Health Insurance', 'Remote Work', 'Design Tools Budget', 'Flexible Hours'],
      color: 'from-pink-500 to-rose-500',
    },
    {
      id: 4,
      title: 'DevOps Engineer',
      department: 'Infrastructure',
      location: 'Austin, TX',
      type: 'Full-time',
      salary: '$110k - $160k',
      description: 'Build and maintain our cloud infrastructure and CI/CD pipelines.',
      requirements: [
        '4+ years of DevOps experience',
        'Expertise in Kubernetes and Docker',
        'Experience with Infrastructure as Code',
        'Strong scripting skills (Python, Bash)',
      ],
      benefits: ['Health Insurance', 'Relocation Assistance', '401(k)', 'Tech Stipend'],
      color: 'from-green-500 to-emerald-500',
    },
    {
      id: 5,
      title: 'Product Manager',
      department: 'Product',
      location: 'San Francisco, CA',
      type: 'Full-time',
      salary: '$130k - $170k',
      description: 'Lead product strategy and execution for our flagship products.',
      requirements: [
        '5+ years of product management experience',
        'Strong analytical and communication skills',
        'Experience with agile methodologies',
        'Technical background preferred',
      ],
      benefits: ['Health Insurance', 'Stock Options', 'Commuter Benefits', 'Team Events'],
      color: 'from-orange-500 to-red-500',
    },
    {
      id: 6,
      title: 'Data Scientist',
      department: 'Analytics',
      location: 'Remote / Boston, MA',
      type: 'Full-time',
      salary: '$115k - $165k',
      description: 'Analyze data and build models to drive business insights.',
      requirements: [
        'MS in Statistics, Mathematics, or related field',
        'Strong SQL and Python skills',
        'Experience with data visualization tools',
        'Business acumen and communication skills',
      ],
      benefits: ['Health Insurance', 'Remote Work', 'Learning Budget', 'Conference Attendance'],
      color: 'from-indigo-500 to-purple-500',
    },
  ];
      setJobs(sampleJobs);
    } finally {
      setLoading(false);
    }
  };

  const perks = [
    { icon: Users, title: 'Great Team', desc: 'Work with talented people' },
    { icon: TrendingUp, title: 'Growth', desc: 'Career development opportunities' },
    { icon: Award, title: 'Recognition', desc: 'Your work matters' },
    { icon: Briefcase, title: 'Work-Life Balance', desc: 'Flexible schedules' },
  ];

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'application/pdf') {
      setResumeFile(file);
    } else {
      alert('Please upload a PDF file');
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!resumeFile) {
      alert('Please upload your resume');
      return;
    }

    setIsAnalyzing(true);
    setAnalysisResult(null);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append('resume', resumeFile);
      formDataToSend.append('name', formData.name);
      formDataToSend.append('email', formData.email);
      formDataToSend.append('phone', formData.phone);
      formDataToSend.append('job_id', selectedJob.id);
      formDataToSend.append('job_title', selectedJob.title);

      const response = await analyzeResume(formDataToSend);
      
      if (response.success) {
        setAnalysisResult(response.analysis);
      }
    } catch (error) {
      console.error('Resume analysis failed:', error);
      alert('Failed to analyze resume. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const openApplicationForm = (job) => {
    setSelectedJob(job);
    setShowApplicationForm(true);
    setAnalysisResult(null);
    setResumeFile(null);
    setFormData({ name: '', email: '', phone: '' });
  };

  const closeApplicationForm = () => {
    setShowApplicationForm(false);
    setSelectedJob(null);
    setAnalysisResult(null);
    setResumeFile(null);
  };

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Join Our <span className="gradient-text">Team</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Be part of something extraordinary. We're building the future of technology,
            and we want you to be part of it.
          </p>
        </motion.div>

        {/* Perks */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {perks.map((perk, index) => (
            <motion.div
              key={perk.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="card text-center"
            >
              <perk.icon className="w-10 h-10 mx-auto mb-3 text-blue-500" />
              <h3 className="font-semibold mb-1">{perk.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{perk.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Job Listings */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl font-bold text-center mb-12">
            Open <span className="gradient-text">Positions</span>
          </h2>

          <div className="space-y-6">
            {jobs.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card hover:shadow-2xl transition-shadow cursor-pointer"
                onClick={() => openApplicationForm(job)}
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div className="flex-1">
                    <div className="flex items-start space-x-4 mb-4">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${job.color} flex items-center justify-center flex-shrink-0`}>
                        <Briefcase className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold mb-1">{job.title}</h3>
                        <p className="text-gray-600 dark:text-gray-400">{job.department}</p>
                      </div>
                    </div>

                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                      {job.description}
                    </p>

                    <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4" />
                        <span>{job.location}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4" />
                        <span>{job.type}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <DollarSign className="w-4 h-4" />
                        <span>{job.salary}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      openApplicationForm(job);
                    }}
                    className="mt-4 md:mt-0 md:ml-6 btn-primary"
                  >
                    Apply Now
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Why Join Us */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card bg-gradient-to-r from-blue-500/10 to-purple-500/10 text-center"
        >
          <h2 className="text-3xl font-bold mb-4">
            Why Work With Us?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-6">
            We offer competitive salaries, comprehensive benefits, and a culture that values
            innovation, collaboration, and personal growth. Join us and make an impact.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {['Competitive Pay', 'Health Benefits', 'Remote Work', 'Learning Budget', 'Stock Options', 'Flexible Hours'].map((benefit) => (
              <span
                key={benefit}
                className="px-4 py-2 glass-effect rounded-full text-sm font-medium"
              >
                {benefit}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Application Modal */}
      <AnimatePresence>
        {showApplicationForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={closeApplicationForm}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="card max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-3xl font-bold mb-2">Apply for Position</h2>
                  <p className="text-xl text-blue-500">{selectedJob?.title}</p>
                </div>
                <button
                  onClick={closeApplicationForm}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {!analysisResult ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Personal Info */}
                  <div>
                    <label className="block text-sm font-medium mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="input-field"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="input-field"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="input-field"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>

                  {/* Resume Upload */}
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Upload Resume (PDF) *
                    </label>
                    <div className="relative">
                      <input
                        type="file"
                        accept=".pdf"
                        onChange={handleFileChange}
                        className="hidden"
                        id="resume-upload"
                        required
                      />
                      <label
                        htmlFor="resume-upload"
                        className="flex items-center justify-center space-x-3 glass-effect rounded-lg p-6 cursor-pointer hover:bg-white/20 dark:hover:bg-gray-800/20 transition-colors border-2 border-dashed border-gray-300 dark:border-gray-600"
                      >
                        {resumeFile ? (
                          <>
                            <FileText className="w-8 h-8 text-green-500" />
                            <div className="text-left">
                              <p className="font-medium">{resumeFile.name}</p>
                              <p className="text-sm text-gray-500">
                                {(resumeFile.size / 1024).toFixed(2)} KB
                              </p>
                            </div>
                          </>
                        ) : (
                          <>
                            <Upload className="w-8 h-8 text-gray-400" />
                            <div className="text-center">
                              <p className="font-medium">Click to upload resume</p>
                              <p className="text-sm text-gray-500">PDF format only</p>
                            </div>
                          </>
                        )}
                      </label>
                    </div>
                  </div>

                  {/* AI Analysis Info */}
                  <div className="glass-effect rounded-lg p-4 flex items-start space-x-3">
                    <Sparkles className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                    <div className="text-sm">
                      <p className="font-medium mb-1">AI-Powered Resume Analysis</p>
                      <p className="text-gray-600 dark:text-gray-400">
                        Our AI will analyze your resume and provide instant feedback on your
                        job fit, including a match percentage and personalized insights.
                      </p>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isAnalyzing}
                    className="w-full btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isAnalyzing ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        <span>Analyzing your resume...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5" />
                        <span>Submit & Get AI Analysis</span>
                      </>
                    )}
                  </button>
                </form>
              ) : (
                /* Analysis Results */
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  {/* Success Message */}
                  <div className="text-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', delay: 0.2 }}
                      className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4"
                    >
                      <CheckCircle className="w-12 h-12 text-white" />
                    </motion.div>
                    <h3 className="text-2xl font-bold mb-2">Application Submitted!</h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Thank you for applying. Here's your AI-powered job fit analysis:
                    </p>
                  </div>

                  {/* Job Fit Percentage */}
                  <div className="card bg-gradient-to-r from-blue-500/10 to-purple-500/10">
                    <div className="text-center mb-4">
                      <h4 className="text-lg font-semibold mb-2">Job Fit Score</h4>
                      <div className="text-6xl font-bold gradient-text mb-2">
                        {analysisResult.fit_percentage}%
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${analysisResult.fit_percentage}%` }}
                          transition={{ duration: 1, delay: 0.5 }}
                          className={`h-full rounded-full ${
                            analysisResult.fit_percentage >= 80
                              ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                              : analysisResult.fit_percentage >= 60
                              ? 'bg-gradient-to-r from-blue-500 to-cyan-500'
                              : 'bg-gradient-to-r from-orange-500 to-red-500'
                          }`}
                        ></motion.div>
                      </div>
                    </div>
                    <p className="text-center text-sm text-gray-600 dark:text-gray-400">
                      {analysisResult.fit_percentage >= 80
                        ? '✅ Excellent match for this position!'
                        : analysisResult.fit_percentage >= 60
                        ? '👍 Good match with room to grow'
                        : '💡 Consider developing key skills'}
                    </p>
                  </div>

                  {/* Summary */}
                  <div className="card">
                    <h4 className="font-semibold mb-3 flex items-center space-x-2">
                      <FileText className="w-5 h-5 text-blue-500" />
                      <span>Candidate Summary</span>
                    </h4>
                    <p className="text-gray-700 dark:text-gray-300">
                      {analysisResult.summary}
                    </p>
                  </div>

                  {/* Strengths */}
                  <div className="card">
                    <h4 className="font-semibold mb-3 flex items-center space-x-2">
                      <Award className="w-5 h-5 text-green-500" />
                      <span>Key Strengths</span>
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {analysisResult.strengths.split(',').map((strength, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-green-500/10 text-green-700 dark:text-green-400 rounded-full text-sm font-medium"
                        >
                          {strength.trim()}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Improvement */}
                  <div className="card">
                    <h4 className="font-semibold mb-3 flex items-center space-x-2">
                      <TrendingUp className="w-5 h-5 text-orange-500" />
                      <span>Area for Growth</span>
                    </h4>
                    <p className="text-gray-700 dark:text-gray-300">
                      {analysisResult.improvement}
                    </p>
                  </div>

                  {/* Next Steps */}
                  <div className="glass-effect rounded-lg p-4">
                    <h4 className="font-semibold mb-2">What's Next?</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Our hiring team will review your application and get back to you within
                      5-7 business days. We'll reach out to schedule an interview if your
                      profile matches our requirements.
                    </p>
                  </div>

                  <button
                    onClick={closeApplicationForm}
                    className="w-full btn-primary"
                  >
                    Close
                  </button>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Careers;
