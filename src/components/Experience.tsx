import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Briefcase, CheckCircle, Calendar, Building2, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const experiences = [
    {
      title: 'Software Developer - Java',
      company: 'Enterprise Solutions Inc.',
      period: 'August 2023 - Present',
      type: 'Full-Time',
      description: 'Working on GR-DOCS (Full-fledged banking platform) and CoreEngineAgent',
      responsibilities: [
        'Developed RESTful services in Java for CoreEngineAgent with focus on scalability',
        'Created backend services for custom banking platform with complex business logic',
        'Migrated legacy services to modern microservices architecture',
        'Implemented real-time notification systems following compliance standards',
        'Optimized application performance using Redis caching and batch processing',
        'Built end-to-end migration service achieving 80% efficiency improvement',
        'Developed document processing modules with automated workflows',
        'Integrated unified record-based configurations for multi-tenant systems',
      ],
      technologies: ['Java 17', 'Spring Boot', 'Microservices', 'MySQL', 'Redis', 'Kafka', 'AWS'],
      achievements: '30% performance improvement, 40% code optimization',
    },
    {
      title: 'Software Engineer - Java',
      company: 'Tech Innovations Ltd.',
      period: 'January 2023 - August 2023',
      type: 'Full-Time',
      description: 'Built and deployed microservices in CoreEngineAgent environment',
      responsibilities: [
        'Developed microservices infrastructure for financial operations',
        'Implemented event-driven architecture using Apache Kafka',
        'Created RESTful APIs for banking transactions processing',
        'Optimized database queries resulting in 25% faster response times',
      ],
      technologies: ['Java', 'Spring Boot', 'Docker', 'Kubernetes', 'PostgreSQL', 'Kafka'],
      achievements: '20% increase in system reliability',
    },
  ];

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4">
            Work <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Experience</span>
          </h2>
          <p className="text-gray-400 text-lg mb-4">
            Building enterprise solutions with cutting-edge technologies
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-cyan-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="space-y-8 relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-500 via-cyan-500 to-blue-500"></div>

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8 md:ml-auto'} md:w-1/2`}
            >
              {/* Timeline dot */}
              <div className="hidden md:block absolute top-8 w-4 h-4 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full shadow-lg shadow-emerald-500/50"
                style={{
                  [index % 2 === 0 ? 'right' : 'left']: '-8px',
                }}
              />

              <Card className="p-8 bg-slate-800/50 border-slate-700/50 backdrop-blur-sm hover:border-emerald-500/50 transition-all hover:shadow-xl hover:shadow-emerald-500/10 relative overflow-hidden group">
                {/* Animated gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/5 to-cyan-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="relative z-10">
                  <div className="flex items-start gap-4 mb-6">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="bg-gradient-to-br from-emerald-600 to-cyan-600 p-3 rounded-xl shadow-lg flex-shrink-0"
                    >
                      <Briefcase className="text-white" size={24} />
                    </motion.div>
                    <div className="flex-1">
                      <h3 className="text-xl text-white mb-2">
                        {exp.title}
                      </h3>
                      <div className="flex flex-wrap gap-3 items-center text-gray-400 mb-2">
                        <div className="flex items-center gap-1">
                          <Building2 size={16} className="text-emerald-400" />
                          <span>{exp.company}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar size={16} className="text-cyan-400" />
                          <span>{exp.period}</span>
                        </div>
                      </div>
                      <Badge className="bg-emerald-600/20 text-emerald-400 border-emerald-500/30">
                        {exp.type}
                      </Badge>
                    </div>
                  </div>

                  <p className="text-gray-300 mb-6 italic bg-slate-700/30 p-4 rounded-lg border-l-4 border-emerald-500">
                    {exp.description}
                  </p>

                  <div className="space-y-3 mb-6">
                    {exp.responsibilities.map((resp, respIndex) => (
                      <motion.div
                        key={respIndex}
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.3 + index * 0.2 + respIndex * 0.05 }}
                        className="flex items-start gap-3 group/item"
                      >
                        <CheckCircle className="text-green-400 flex-shrink-0 mt-0.5 group-hover/item:scale-110 transition-transform" size={18} />
                        <p className="text-gray-300">{resp}</p>
                      </motion.div>
                    ))}
                  </div>

                  {exp.achievements && (
                    <div className="mb-6 p-4 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20 rounded-lg">
                      <div className="flex items-center gap-2 text-emerald-400">
                        <TrendingUp size={18} />
                        <span className="text-sm">Key Achievements:</span>
                      </div>
                      <p className="text-gray-300 mt-2">{exp.achievements}</p>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, techIndex) => (
                      <motion.div
                        key={techIndex}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: 0.5 + index * 0.2 + techIndex * 0.05 }}
                        whileHover={{ scale: 1.1 }}
                      >
                        <Badge className="bg-gradient-to-r from-emerald-600 to-cyan-600 text-white border-0 hover:from-emerald-700 hover:to-cyan-700 transition-all cursor-pointer">
                          {tech}
                        </Badge>
                      </motion.div>
                    ))}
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
