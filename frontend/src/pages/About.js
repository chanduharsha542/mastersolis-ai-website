import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Heart, Users, Award, TrendingUp, Sparkles } from 'lucide-react';
import { generateAIText } from '../utils/api';

const About = () => {
  const [teamBios, setTeamBios] = useState({});
  const [loadingBios, setLoadingBios] = useState({});

  const values = [
    {
      icon: Target,
      title: 'Innovation',
      description: 'Pushing boundaries with cutting-edge technology and creative solutions.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Heart,
      title: 'Excellence',
      description: 'Delivering quality that exceeds expectations in every project.',
      color: 'from-red-500 to-pink-500',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Working together with clients as partners in success.',
      color: 'from-purple-500 to-indigo-500',
    },
    {
      icon: Award,
      title: 'Integrity',
      description: 'Building trust through transparency and ethical practices.',
      color: 'from-green-500 to-emerald-500',
    },
  ];

  const team = [
    {
      id: 'ceo',
      name: 'Alex Thompson',
      role: 'CEO & Founder',
      avatar: '👨‍💼',
      expertise: 'Visionary leader with 15+ years in tech',
      defaultBio: 'Passionate about building innovative solutions that make a difference.',
    },
    {
      id: 'cto',
      name: 'Sarah Chen',
      role: 'CTO',
      avatar: '👩‍💻',
      expertise: 'AI/ML expert and system architect',
      defaultBio: 'Loves solving complex problems with elegant code and smart algorithms.',
    },
    {
      id: 'design',
      name: 'Marcus Rodriguez',
      role: 'Head of Design',
      avatar: '👨‍🎨',
      expertise: 'Award-winning UI/UX designer',
      defaultBio: 'Creates beautiful experiences that users love and remember.',
    },
    {
      id: 'dev',
      name: 'Emily Watson',
      role: 'Lead Developer',
      avatar: '👩‍🔬',
      expertise: 'Full-stack development specialist',
      defaultBio: 'Transforms ideas into robust, scalable applications with precision.',
    },
    {
      id: 'ai',
      name: 'David Kim',
      role: 'AI Research Lead',
      avatar: '👨‍🔬',
      expertise: 'Machine learning researcher',
      defaultBio: 'Pioneering the future of intelligent systems and automation.',
    },
    {
      id: 'pm',
      name: 'Lisa Anderson',
      role: 'Project Manager',
      avatar: '👩‍💼',
      expertise: 'Agile methodology expert',
      defaultBio: 'Ensures every project runs smoothly from concept to delivery.',
    },
  ];

  const timeline = [
    {
      year: '2010',
      title: 'Company Founded',
      description: 'Started with a vision to transform the tech landscape.',
      icon: '🚀',
    },
    {
      year: '2013',
      title: 'First Major Client',
      description: 'Secured partnership with Fortune 500 company.',
      icon: '🤝',
    },
    {
      year: '2016',
      title: 'AI Division Launch',
      description: 'Expanded into artificial intelligence and machine learning.',
      icon: '🤖',
    },
    {
      year: '2019',
      title: 'Global Expansion',
      description: 'Opened offices in 5 countries across 3 continents.',
      icon: '🌍',
    },
    {
      year: '2022',
      title: 'Innovation Award',
      description: 'Recognized as Tech Innovator of the Year.',
      icon: '🏆',
    },
    {
      year: '2024',
      title: 'Future Forward',
      description: 'Leading the charge in AI-powered solutions.',
      icon: '✨',
    },
  ];

  const generateTeamBio = async (memberId, context) => {
    setLoadingBios(prev => ({ ...prev, [memberId]: true }));
    try {
      const response = await generateAIText('bio', context);
      if (response.success && response.text) {
        setTeamBios(prev => ({ ...prev, [memberId]: response.text }));
      }
    } catch (error) {
      console.error('Failed to generate bio:', error);
    } finally {
      setLoadingBios(prev => ({ ...prev, [memberId]: false }));
    }
  };

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            About <span className="gradient-text">Mastersolis</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            We're a team of passionate innovators dedicated to building intelligent solutions
            that empower businesses and transform industries.
          </p>
        </motion.div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="card"
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold">Our Mission</h2>
            </div>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              To empower businesses with cutting-edge technology solutions that drive growth,
              innovation, and success. We believe in creating software that not only meets
              today's needs but anticipates tomorrow's challenges.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="card"
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
                <Eye className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold">Our Vision</h2>
            </div>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              To be the world's most trusted technology partner, recognized for our innovation,
              excellence, and commitment to creating a smarter, more connected future through
              AI-powered solutions.
            </p>
          </motion.div>
        </div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-4xl font-bold text-center mb-12">
            Our <span className="gradient-text">Values</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card text-center"
              >
                <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-r ${value.color} rounded-2xl flex items-center justify-center`}>
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              Meet Our <span className="gradient-text">Team</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Talented individuals working together to create extraordinary results
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card text-center group"
              >
                <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform">
                  {member.avatar}
                </div>
                <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                <p className="text-blue-500 font-medium mb-2">{member.role}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                  {member.expertise}
                </p>
                
                <div className="glass-effect rounded-lg p-4 min-h-[100px] relative">
                  {loadingBios[member.id] && (
                    <div className="absolute inset-0 flex items-center justify-center bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm rounded-lg">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500"></div>
                    </div>
                  )}
                  <p className="text-sm text-gray-600 dark:text-gray-400 italic">
                    {teamBios[member.id] || member.defaultBio}
                  </p>
                </div>

                <button
                  onClick={() => generateTeamBio(member.id, `${member.role} at tech company, ${member.expertise}`)}
                  disabled={loadingBios[member.id]}
                  className="mt-4 text-sm text-blue-500 hover:text-blue-600 flex items-center space-x-1 mx-auto"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Generate AI Bio</span>
                </button>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-center mb-12">
            Our <span className="gradient-text">Journey</span>
          </h2>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-500 to-purple-500 hidden md:block"></div>

            <div className="space-y-12">
              {timeline.map((event, index) => (
                <motion.div
                  key={event.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  } flex-col`}
                >
                  <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="card">
                      <div className="text-4xl mb-2">{event.icon}</div>
                      <div className="text-2xl font-bold text-blue-500 mb-2">
                        {event.year}
                      </div>
                      <h3 className="text-xl font-semibold mb-2">{event.title}</h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        {event.description}
                      </p>
                    </div>
                  </div>

                  {/* Timeline Dot */}
                  <div className="w-full md:w-2/12 flex justify-center my-4 md:my-0">
                    <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full border-4 border-white dark:border-gray-900 shadow-lg"></div>
                  </div>

                  <div className="w-full md:w-5/12"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 card bg-gradient-to-r from-blue-500/10 to-purple-500/10"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold">
              Growing <span className="gradient-text">Together</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <TrendingUp className="w-8 h-8 mx-auto mb-2 text-blue-500" />
              <div className="text-3xl font-bold gradient-text">200%</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">YoY Growth</div>
            </div>
            <div className="text-center">
              <Users className="w-8 h-8 mx-auto mb-2 text-purple-500" />
              <div className="text-3xl font-bold gradient-text">50+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Team Members</div>
            </div>
            <div className="text-center">
              <Award className="w-8 h-8 mx-auto mb-2 text-pink-500" />
              <div className="text-3xl font-bold gradient-text">15+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Awards Won</div>
            </div>
            <div className="text-center">
              <Heart className="w-8 h-8 mx-auto mb-2 text-red-500" />
              <div className="text-3xl font-bold gradient-text">98%</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Client Satisfaction</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
