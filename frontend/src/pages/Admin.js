import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, Mail, Briefcase, TrendingUp, Calendar, 
  FileText, Award, Lock, Eye, Download
} from 'lucide-react';
import { getSubmissions, getApplicants } from '../utils/api';

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  const [submissions, setSubmissions] = useState([]);
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(false);

  // Simple password authentication (for demo purposes)
  const ADMIN_PASSWORD = 'admin123';

  useEffect(() => {
    if (isAuthenticated) {
      loadData();
    }
  }, [isAuthenticated]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [submissionsRes, applicantsRes] = await Promise.all([
        getSubmissions(),
        getApplicants(),
      ]);

      if (submissionsRes.success) {
        setSubmissions(submissionsRes.submissions || []);
      }
      if (applicantsRes.success) {
        setApplicants(applicantsRes.applicants || []);
      }
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
    } else {
      alert('Incorrect password');
    }
  };

  const stats = [
    {
      icon: Mail,
      label: 'Contact Submissions',
      value: submissions.length,
      color: 'from-blue-500 to-cyan-500',
      change: '+12%',
    },
    {
      icon: Briefcase,
      label: 'Job Applications',
      value: applicants.length,
      color: 'from-purple-500 to-pink-500',
      change: '+8%',
    },
    {
      icon: Users,
      label: 'Total Candidates',
      value: applicants.length,
      color: 'from-green-500 to-emerald-500',
      change: '+15%',
    },
    {
      icon: TrendingUp,
      label: 'Avg. Job Fit',
      value: applicants.length > 0 
        ? Math.round(applicants.reduce((acc, app) => acc + (app.analysis?.fit_percentage || 0), 0) / applicants.length) + '%'
        : '0%',
      color: 'from-orange-500 to-red-500',
      change: '+5%',
    },
  ];

  const formatDate = (timestamp) => {
    if (!timestamp) return 'N/A';
    const date = new Date(timestamp);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="card max-w-md w-full"
        >
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl font-bold mb-2">Admin Dashboard</h2>
            <p className="text-gray-600 dark:text-gray-400">
              Enter password to access
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field"
                placeholder="Enter admin password"
                required
              />
            </div>

            <button type="submit" className="w-full btn-primary">
              Login
            </button>

            <div className="glass-effect rounded-lg p-3 text-sm text-center">
              <p className="text-gray-600 dark:text-gray-400">
                Demo Password: <span className="font-mono font-semibold">admin123</span>
              </p>
            </div>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">
                Admin <span className="gradient-text">Dashboard</span>
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Manage submissions and applications
              </p>
            </div>
            <button
              onClick={() => setIsAuthenticated(false)}
              className="btn-secondary"
            >
              Logout
            </button>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="card"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${stat.color} flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-sm text-green-500 font-medium">
                  {stat.change}
                </span>
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex space-x-2 mb-6 glass-effect rounded-lg p-2">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all ${
              activeTab === 'overview'
                ? 'bg-blue-500 text-white'
                : 'hover:bg-white/10'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('submissions')}
            className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all ${
              activeTab === 'submissions'
                ? 'bg-blue-500 text-white'
                : 'hover:bg-white/10'
            }`}
          >
            Contact Submissions ({submissions.length})
          </button>
          <button
            onClick={() => setActiveTab('applicants')}
            className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all ${
              activeTab === 'applicants'
                ? 'bg-blue-500 text-white'
                : 'hover:bg-white/10'
            }`}
          >
            Job Applicants ({applicants.length})
          </button>
        </div>

        {/* Content */}
        {loading ? (
          <div className="card text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading data...</p>
          </div>
        ) : (
          <>
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Recent Submissions */}
                  <div className="card">
                    <h3 className="text-xl font-bold mb-4 flex items-center space-x-2">
                      <Mail className="w-5 h-5 text-blue-500" />
                      <span>Recent Contact Submissions</span>
                    </h3>
                    <div className="space-y-3">
                      {submissions.slice(0, 5).map((submission, index) => (
                        <div
                          key={index}
                          className="glass-effect rounded-lg p-3 hover:bg-white/20 dark:hover:bg-gray-800/20 transition-colors"
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <p className="font-semibold">{submission.name}</p>
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                {submission.email}
                              </p>
                            </div>
                            <span className="text-xs text-gray-500">
                              {formatDate(submission.timestamp)}
                            </span>
                          </div>
                          <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-2">
                            {submission.message}
                          </p>
                        </div>
                      ))}
                      {submissions.length === 0 && (
                        <p className="text-center text-gray-500 py-4">
                          No submissions yet
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Top Applicants */}
                  <div className="card">
                    <h3 className="text-xl font-bold mb-4 flex items-center space-x-2">
                      <Award className="w-5 h-5 text-purple-500" />
                      <span>Top Job Applicants</span>
                    </h3>
                    <div className="space-y-3">
                      {applicants
                        .sort((a, b) => (b.analysis?.fit_percentage || 0) - (a.analysis?.fit_percentage || 0))
                        .slice(0, 5)
                        .map((applicant, index) => (
                          <div
                            key={index}
                            className="glass-effect rounded-lg p-3 hover:bg-white/20 dark:hover:bg-gray-800/20 transition-colors"
                          >
                            <div className="flex items-center justify-between mb-2">
                              <div>
                                <p className="font-semibold">{applicant.name}</p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                  {applicant.job_title}
                                </p>
                              </div>
                              <div className="text-right">
                                <div className="text-lg font-bold gradient-text">
                                  {applicant.analysis?.fit_percentage || 0}%
                                </div>
                                <div className="text-xs text-gray-500">Job Fit</div>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2 text-xs text-gray-500">
                              <Calendar className="w-3 h-3" />
                              <span>{formatDate(applicant.timestamp)}</span>
                            </div>
                          </div>
                        ))}
                      {applicants.length === 0 && (
                        <p className="text-center text-gray-500 py-4">
                          No applicants yet
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* AI Analytics Summary */}
                <div className="card bg-gradient-to-r from-blue-500/10 to-purple-500/10">
                  <h3 className="text-xl font-bold mb-4">AI Analytics Summary</h3>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                        Total Interactions
                      </p>
                      <p className="text-3xl font-bold gradient-text">
                        {submissions.length + applicants.length}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                        AI Analyses Performed
                      </p>
                      <p className="text-3xl font-bold gradient-text">
                        {applicants.length + submissions.length}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                        Avg Response Time
                      </p>
                      <p className="text-3xl font-bold gradient-text">
                        &lt;2s
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Submissions Tab */}
            {activeTab === 'submissions' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="card"
              >
                <h3 className="text-2xl font-bold mb-6">Contact Form Submissions</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200 dark:border-gray-700">
                        <th className="text-left py-3 px-4 font-semibold">Name</th>
                        <th className="text-left py-3 px-4 font-semibold">Email</th>
                        <th className="text-left py-3 px-4 font-semibold">Message</th>
                        <th className="text-left py-3 px-4 font-semibold">Date</th>
                        <th className="text-left py-3 px-4 font-semibold">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {submissions.map((submission, index) => (
                        <tr
                          key={index}
                          className="border-b border-gray-100 dark:border-gray-800 hover:bg-white/5 transition-colors"
                        >
                          <td className="py-3 px-4">{submission.name}</td>
                          <td className="py-3 px-4 text-sm">{submission.email}</td>
                          <td className="py-3 px-4 text-sm max-w-xs truncate">
                            {submission.message}
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-500">
                            {new Date(submission.timestamp).toLocaleDateString()}
                          </td>
                          <td className="py-3 px-4">
                            <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                              <Eye className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {submissions.length === 0 && (
                    <div className="text-center py-12 text-gray-500">
                      No contact submissions yet
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* Applicants Tab */}
            {activeTab === 'applicants' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >
                {applicants.map((applicant, index) => (
                  <div key={index} className="card">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold mb-1">{applicant.name}</h3>
                        <p className="text-gray-600 dark:text-gray-400">
                          {applicant.email}
                        </p>
                        <p className="text-sm text-blue-500 font-medium mt-1">
                          Applied for: {applicant.job_title}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-3xl font-bold gradient-text mb-1">
                          {applicant.analysis?.fit_percentage || 0}%
                        </div>
                        <div className="text-sm text-gray-500">Job Fit Score</div>
                      </div>
                    </div>

                    {applicant.analysis && (
                      <div className="grid md:grid-cols-2 gap-4 mb-4">
                        <div className="glass-effect rounded-lg p-4">
                          <h4 className="font-semibold mb-2 flex items-center space-x-2">
                            <FileText className="w-4 h-4 text-blue-500" />
                            <span>Summary</span>
                          </h4>
                          <p className="text-sm text-gray-700 dark:text-gray-300">
                            {applicant.analysis.summary}
                          </p>
                        </div>

                        <div className="glass-effect rounded-lg p-4">
                          <h4 className="font-semibold mb-2 flex items-center space-x-2">
                            <Award className="w-4 h-4 text-green-500" />
                            <span>Strengths</span>
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {applicant.analysis.strengths.split(',').map((strength, i) => (
                              <span
                                key={i}
                                className="px-2 py-1 bg-green-500/10 text-green-700 dark:text-green-400 rounded-md text-xs"
                              >
                                {strength.trim()}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(applicant.timestamp)}</span>
                      </div>
                      <div className="flex space-x-2">
                        <button className="px-3 py-1 glass-effect rounded-lg hover:bg-white/20 transition-colors">
                          View Resume
                        </button>
                        <button className="px-3 py-1 glass-effect rounded-lg hover:bg-white/20 transition-colors">
                          Contact
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                {applicants.length === 0 && (
                  <div className="card text-center py-12 text-gray-500">
                    No job applications yet
                  </div>
                )}
              </motion.div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Admin;
