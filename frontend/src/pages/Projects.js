import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Sparkles, Filter } from 'lucide-react';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [selectedTag, setSelectedTag] = useState('All');
  const [loading, setLoading] = useState(true);
  const [summaries, setSummaries] = useState({});
  const [loadingSummary, setLoadingSummary] = useState({});

  const allTags = ['All', 'Web Dev', 'AI', 'Mobile', 'Cloud', 'Design'];

  useEffect(() => {
    loadProjects();
  }, []);

  useEffect(() => {
    if (selectedTag === 'All') {
      setFilteredProjects(projects);
    } else {
      setFilteredProjects(projects.filter(p => p.tags && p.tags.includes(selectedTag)));
    }
  }, [selectedTag, projects]);

  const loadProjects = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_URL}/api/projects`);
      if (response.data.success) {
        setProjects(response.data.projects);
        setFilteredProjects(response.data.projects);
      }
    } catch (error) {
      console.error('Failed to load projects:', error);
      // Use sample data if API fails
      const sampleProjects = [
        {
          id: 1,
          title: 'E-Commerce Platform',
          description: 'Built a full-featured e-commerce platform with React, Node.js, and PostgreSQL. Includes payment integration, inventory management, and real-time analytics dashboard.',
          image_url: 'https://via.placeholder.com/400x300/3B82F6/FFFFFF?text=E-Commerce',
          tags: ['Web Dev', 'Cloud'],
          technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
          client: 'RetailCo',
          year: 2024,
          link: '#'
        },
        {
          id: 2,
          title: 'AI Chatbot System',
          description: 'Developed an intelligent customer service chatbot using OpenAI GPT-4, handling 10,000+ conversations daily with 95% satisfaction rate.',
          image_url: 'https://via.placeholder.com/400x300/8B5CF6/FFFFFF?text=AI+Chatbot',
          tags: ['AI', 'Web Dev'],
          technologies: ['Python', 'OpenAI', 'Flask', 'React'],
          client: 'TechSupport Inc',
          year: 2024,
          link: '#'
        },
        {
          id: 3,
          title: 'Mobile Banking App',
          description: 'Cross-platform mobile banking application with biometric authentication, real-time transactions, and investment portfolio management.',
          image_url: 'https://via.placeholder.com/400x300/10B981/FFFFFF?text=Banking+App',
          tags: ['Mobile', 'Cloud'],
          technologies: ['React Native', 'Firebase', 'Node.js'],
          client: 'FinanceBank',
          year: 2023,
          link: '#'
        },
        {
          id: 4,
          title: 'Cloud Infrastructure Migration',
          description: 'Migrated enterprise infrastructure to AWS, reducing costs by 40% and improving performance by 60%. Implemented auto-scaling and disaster recovery.',
          image_url: 'https://via.placeholder.com/400x300/F59E0B/FFFFFF?text=Cloud+Migration',
          tags: ['Cloud'],
          technologies: ['AWS', 'Docker', 'Kubernetes', 'Terraform'],
          client: 'Enterprise Corp',
          year: 2023,
          link: '#'
        },
        {
          id: 5,
          title: 'Design System & UI Kit',
          description: 'Created comprehensive design system with 100+ components, design tokens, and documentation. Used by 50+ developers across multiple products.',
          image_url: 'https://via.placeholder.com/400x300/EC4899/FFFFFF?text=Design+System',
          tags: ['Design', 'Web Dev'],
          technologies: ['Figma', 'React', 'Storybook', 'TailwindCSS'],
          client: 'DesignCo',
          year: 2024,
          link: '#'
        },
        {
          id: 6,
          title: 'ML Recommendation Engine',
          description: 'Machine learning recommendation system processing 1M+ user interactions daily, increasing engagement by 35% and revenue by 25%.',
          image_url: 'https://via.placeholder.com/400x300/6366F1/FFFFFF?text=ML+Engine',
          tags: ['AI', 'Cloud'],
          technologies: ['Python', 'TensorFlow', 'AWS', 'Redis'],
          client: 'StreamingPlatform',
          year: 2023,
          link: '#'
        },
      ];
      setProjects(sampleProjects);
      setFilteredProjects(sampleProjects);
    } finally {
      setLoading(false);
    }
  };

  const handleSummarize = async (projectId) => {
    setLoadingSummary(prev => ({ ...prev, [projectId]: true }));
    try {
      const response = await axios.post(`${API_URL}/api/projects/${projectId}/summarize`);
      if (response.data.success) {
        setSummaries(prev => ({ ...prev, [projectId]: response.data.summary }));
      }
    } catch (error) {
      console.error('Failed to summarize:', error);
      const project = projects.find(p => p.id === projectId);
      setSummaries(prev => ({ ...prev, [projectId]: project.description.substring(0, 150) + '...' }));
    } finally {
      setLoadingSummary(prev => ({ ...prev, [projectId]: false }));
    }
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
            Our <span className="gradient-text">Projects</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Explore our portfolio of successful projects across various industries and technologies.
          </p>
        </motion.div>

        {/* Filter Tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          <div className="flex items-center space-x-2 mr-4">
            <Filter className="w-5 h-5 text-gray-500" />
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Filter:</span>
          </div>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                selectedTag === tag
                  ? 'bg-blue-500 text-white'
                  : 'glass-effect hover:bg-white/20 dark:hover:bg-gray-800/20'
              }`}
            >
              {tag}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading projects...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="card group overflow-hidden"
              >
                {/* Project Image */}
                <div className="relative h-48 mb-4 rounded-xl overflow-hidden">
                  <img
                    src={project.image_url}
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  {project.year && (
                    <div className="absolute top-3 right-3 px-3 py-1 glass-effect rounded-full text-sm font-medium text-white">
                      {project.year}
                    </div>
                  )}
                </div>

                {/* Project Info */}
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                
                {project.client && (
                  <p className="text-sm text-blue-500 mb-3">Client: {project.client}</p>
                )}

                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  {summaries[project.id] || project.description}
                </p>

                {/* Tags */}
                {project.tags && project.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 text-xs glass-effect rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Technologies */}
                {project.technologies && project.technologies.length > 0 && (
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2">
                      Technologies:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 text-xs bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleSummarize(project.id)}
                    disabled={loadingSummary[project.id]}
                    className="flex-1 px-3 py-2 glass-effect rounded-lg hover:bg-white/20 dark:hover:bg-gray-800/20 transition-colors text-sm font-medium flex items-center justify-center space-x-2"
                  >
                    {loadingSummary[project.id] ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
                        <span>Summarizing...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        <span>AI Summarize</span>
                      </>
                    )}
                  </button>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 glass-effect rounded-lg hover:bg-white/20 dark:hover:bg-gray-800/20 transition-colors"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {filteredProjects.length === 0 && !loading && (
          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-400">
              No projects found for the selected filter.
            </p>
          </div>
        )}

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 card text-center bg-gradient-to-r from-blue-500/10 to-purple-500/10"
        >
          <h2 className="text-3xl font-bold mb-4">
            Have a Project in Mind?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
            Let's discuss how we can help bring your vision to life with our expertise and technology.
          </p>
          <a href="/contact" className="btn-primary inline-block">
            Start Your Project
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default Projects;
