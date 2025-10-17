import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ExternalLink, Github, Star, Zap, Database, Shield } from 'lucide-react';
import { Button } from './ui/button';
import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const projects = [
    {
      title: 'GR-DOCS Banking Platform',
      subtitle: 'Enterprise Banking Solution',
      description: 'Comprehensive full-fledged banking platform focused on payment processing and complex banking operations. Built with security and scalability in mind, handling millions of transactions.',
      icon: Database,
      technologies: ['Java 17', 'Spring Boot', 'Microservices', 'MySQL', 'Redis', 'Kafka', 'AWS'],
      features: [
        'Secure CRUD operations with role-based access control',
        'Shell scripting batch jobs for large-scale database processing',
        'Real-time notification system with Kafka event streaming',
        'Automated document processing workflows',
        'Multi-tenant architecture with data isolation',
      ],
      gradient: 'from-blue-600 via-indigo-600 to-purple-600',
      metrics: '1M+ transactions/day, 99.9% uptime',
    },
    {
      title: 'CoreEngineAgent',
      subtitle: 'Microservices Infrastructure',
      description: 'High-performance microservices engine for financial operations with advanced caching, event-driven architecture, and real-time data synchronization.',
      icon: Shield,
      technologies: ['Spring Boot', 'Docker', 'Kubernetes', 'PostgreSQL', 'Redis', 'RabbitMQ'],
      features: [
        'Event-driven architecture with message queuing',
        'Distributed caching for optimal performance',
        'API Gateway with rate limiting and authentication',
        'Service mesh for inter-service communication',
        'Automated deployment with CI/CD pipelines',
      ],
      gradient: 'from-purple-600 via-pink-600 to-rose-600',
      metrics: '30% faster response time',
    },
    {
      title: 'Location & Availability System',
      subtitle: 'Real-time Tracking Platform',
      description: 'Real-time location tracking service with WebSocket support, geospatial queries, and high-performance caching for instant availability updates.',
      icon: Zap,
      technologies: ['Spring Boot', 'WebSocket', 'MongoDB', 'Redis', 'Docker', 'AWS'],
      features: [
        'WebSocket for real-time location updates',
        'Geospatial indexing and proximity search',
        'High-performance caching layer',
        'RESTful API with comprehensive documentation',
        'Horizontal scaling with load balancing',
      ],
      gradient: 'from-cyan-600 via-blue-600 to-indigo-600',
      metrics: '10ms average response time',
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4">
            Featured <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-gray-400 text-lg mb-4">
            Enterprise-grade applications built with cutting-edge technologies
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-cyan-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="h-full"
            >
              <Card className={`p-8 bg-gradient-to-br ${project.gradient} border-0 text-white h-full relative overflow-hidden group shadow-xl hover:shadow-2xl transition-all`}>
                {/* Animated background */}
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 90, 180],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className="absolute -top-24 -right-24 w-48 h-48 bg-white/10 rounded-full blur-2xl"
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="bg-white/20 p-3 rounded-xl backdrop-blur-sm"
                    >
                      <project.icon size={28} />
                    </motion.div>
                    <Star className="text-yellow-300" size={24} fill="currentColor" />
                  </div>

                  <h3 className="text-2xl mb-2">
                    {project.title}
                  </h3>
                  <p className="text-white/80 mb-4">{project.subtitle}</p>

                  <p className="text-white/90 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="space-y-2 mb-6">
                    {project.features.map((feature, fIndex) => (
                      <motion.div
                        key={fIndex}
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.3 + index * 0.2 + fIndex * 0.1 }}
                        className="flex items-start gap-2"
                      >
                        <div className="w-1.5 h-1.5 bg-white rounded-full mt-2 flex-shrink-0"></div>
                        <p className="text-white/90 text-sm">{feature}</p>
                      </motion.div>
                    ))}
                  </div>

                  {project.metrics && (
                    <div className="mb-6 p-3 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
                      <p className="text-sm text-white">
                        <Zap className="inline mr-1" size={14} />
                        {project.metrics}
                      </p>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, techIndex) => (
                      <motion.div
                        key={techIndex}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: 0.5 + index * 0.2 + techIndex * 0.05 }}
                        whileHover={{ scale: 1.1 }}
                      >
                        <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30 backdrop-blur-sm transition-all cursor-pointer">
                          {tech}
                        </Badge>
                      </motion.div>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-1">
                      <Button
                        size="sm"
                        className="w-full bg-white text-emerald-600 hover:bg-gray-100 border-0"
                      >
                        <ExternalLink size={16} className="mr-2" />
                        View
                      </Button>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-1">
                      <Button
                        size="sm"
                        variant="outline"
                        className="w-full border-white text-white hover:bg-white/10"
                      >
                        <Github size={16} className="mr-2" />
                        Code
                      </Button>
                    </motion.div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
