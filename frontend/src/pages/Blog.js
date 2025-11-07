import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, Eye, Sparkles, ArrowRight } from 'lucide-react';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [summaries, setSummaries] = useState({});
  const [loadingSummary, setLoadingSummary] = useState({});

  useEffect(() => {
    loadBlogs();
  }, []);

  const loadBlogs = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_URL}/api/blogs`);
      if (response.data.success) {
        setBlogs(response.data.blogs);
      }
    } catch (error) {
      console.error('Failed to load blogs:', error);
      // Use sample data if API fails
      const sampleBlogs = [
        {
          id: 1,
          title: 'The Future of AI in Web Development',
          slug: 'future-of-ai-web-development',
          excerpt: 'Exploring how artificial intelligence is revolutionizing the way we build and interact with websites.',
          content: 'Artificial Intelligence is transforming web development in unprecedented ways. From automated code generation to intelligent user experiences, AI is becoming an integral part of modern web applications. In this article, we explore the latest trends and technologies that are shaping the future of web development...',
          author: 'Sarah Chen',
          image_url: 'https://via.placeholder.com/800x400/3B82F6/FFFFFF?text=AI+Web+Dev',
          tags: ['AI', 'Web Development', 'Technology'],
          views: 1250,
          created_at: '2024-01-15T10:00:00Z'
        },
        {
          id: 2,
          title: 'Building Scalable Cloud Applications',
          slug: 'building-scalable-cloud-applications',
          excerpt: 'Best practices and strategies for designing applications that scale effortlessly in the cloud.',
          content: 'Cloud computing has revolutionized how we build and deploy applications. Scalability is no longer a luxury but a necessity. In this comprehensive guide, we discuss architectural patterns, best practices, and tools that help you build applications that can handle millions of users...',
          author: 'Michael Rodriguez',
          image_url: 'https://via.placeholder.com/800x400/8B5CF6/FFFFFF?text=Cloud+Apps',
          tags: ['Cloud', 'Architecture', 'DevOps'],
          views: 980,
          created_at: '2024-01-10T14:30:00Z'
        },
        {
          id: 3,
          title: 'Modern UI/UX Design Principles',
          slug: 'modern-ui-ux-design-principles',
          excerpt: 'Essential design principles every developer should know to create beautiful user experiences.',
          content: 'Great design is not just about aesthetics—it\'s about creating intuitive, accessible, and delightful experiences for users. In this article, we cover fundamental design principles including color theory, typography, layout, and interaction design...',
          author: 'Emily Watson',
          image_url: 'https://via.placeholder.com/800x400/EC4899/FFFFFF?text=UI+UX+Design',
          tags: ['Design', 'UI/UX', 'Frontend'],
          views: 1450,
          created_at: '2024-01-05T09:15:00Z'
        },
      ];
      setBlogs(sampleBlogs);
    } finally {
      setLoading(false);
    }
  };

  const handleSummarize = async (blogId) => {
    setLoadingSummary(prev => ({ ...prev, [blogId]: true }));
    try {
      const response = await axios.post(`${API_URL}/api/blogs/${blogId}/summarize`);
      if (response.data.success) {
        setSummaries(prev => ({ ...prev, [blogId]: response.data.summary }));
      }
    } catch (error) {
      console.error('Failed to summarize:', error);
      const blog = blogs.find(b => b.id === blogId);
      setSummaries(prev => ({ ...prev, [blogId]: blog.excerpt || blog.content.substring(0, 150) + '...' }));
    } finally {
      setLoadingSummary(prev => ({ ...prev, [blogId]: false }));
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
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
            Our <span className="gradient-text">Blog</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Insights, tutorials, and stories from the world of technology and innovation.
          </p>
        </motion.div>

        {/* Blog Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading blog posts...</p>
          </div>
        ) : (
          <div className="space-y-8">
            {blogs.map((blog, index) => (
              <motion.article
                key={blog.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="card group"
              >
                <div className="grid md:grid-cols-3 gap-6">
                  {/* Blog Image */}
                  <div className="md:col-span-1">
                    <div className="relative h-48 md:h-full rounded-xl overflow-hidden">
                      <img
                        src={blog.image_url}
                        alt={blog.title}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    </div>
                  </div>

                  {/* Blog Content */}
                  <div className="md:col-span-2">
                    {/* Meta Info */}
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-3">
                      <div className="flex items-center space-x-2">
                        <User className="w-4 h-4" />
                        <span>{blog.author}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(blog.created_at)}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Eye className="w-4 h-4" />
                        <span>{blog.views} views</span>
                      </div>
                    </div>

                    {/* Title */}
                    <h2 className="text-2xl md:text-3xl font-bold mb-3 group-hover:text-blue-500 transition-colors">
                      {blog.title}
                    </h2>

                    {/* Excerpt or Summary */}
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      {summaries[blog.id] || blog.excerpt || blog.content.substring(0, 200) + '...'}
                    </p>

                    {/* Tags */}
                    {blog.tags && blog.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {blog.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 text-xs glass-effect rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => handleSummarize(blog.id)}
                        disabled={loadingSummary[blog.id]}
                        className="px-4 py-2 glass-effect rounded-lg hover:bg-white/20 dark:hover:bg-gray-800/20 transition-colors text-sm font-medium flex items-center space-x-2"
                      >
                        {loadingSummary[blog.id] ? (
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
                      <a
                        href={`/blog/${blog.slug}`}
                        className="px-4 py-2 btn-primary flex items-center space-x-2"
                      >
                        <span>Read More</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {blogs.length === 0 && !loading && (
          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-400">
              No blog posts available yet. Check back soon!
            </p>
          </div>
        )}

        {/* Newsletter CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 card text-center bg-gradient-to-r from-blue-500/10 to-purple-500/10"
        >
          <h2 className="text-3xl font-bold mb-4">
            Stay Updated
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
            Subscribe to our newsletter to get the latest articles, tutorials, and tech insights delivered to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 input-field"
            />
            <button className="btn-primary">
              Subscribe
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Blog;
