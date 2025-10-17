import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Database, Cloud, Lock, MessageSquare, Code, Wrench, Server, Layers } from 'lucide-react';

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const skillCategories = [
    {
      icon: Code,
      title: 'Backend Development',
      skills: ['Java 17', 'Spring Boot', 'Microservices', 'REST API', 'Hibernate', 'JPA'],
      color: 'from-blue-500 to-indigo-600',
      delay: 0,
    },
    {
      icon: Database,
      title: 'Database & Caching',
      skills: ['MySQL', 'PostgreSQL', 'Oracle', 'Redis', 'Infinispan', 'H2'],
      color: 'from-purple-500 to-pink-600',
      delay: 0.1,
    },
    {
      icon: Cloud,
      title: 'Cloud & DevOps',
      skills: ['AWS', 'Docker', 'Kubernetes', 'Jenkins', 'Maven', 'CI/CD'],
      color: 'from-cyan-500 to-blue-600',
      delay: 0.2,
    },
    {
      icon: Lock,
      title: 'Security & Auth',
      skills: ['JWT', 'OAuth 2.0', 'SSO', 'LDAP', 'Spring Security'],
      color: 'from-green-500 to-emerald-600',
      delay: 0.3,
    },
    {
      icon: MessageSquare,
      title: 'Messaging & Events',
      skills: ['Apache Kafka', 'RabbitMQ', 'Event-Driven', 'Pub/Sub'],
      color: 'from-pink-500 to-rose-600',
      delay: 0.4,
    },
    {
      icon: Wrench,
      title: 'Tools & Testing',
      skills: ['Swagger', 'Postman', 'JUnit', 'Mockito', 'Git', 'IntelliJ'],
      color: 'from-orange-500 to-red-600',
      delay: 0.5,
    },
    {
      icon: Server,
      title: 'Architecture',
      skills: ['Microservices', 'System Design', 'Distributed Systems', 'API Gateway'],
      color: 'from-indigo-500 to-purple-600',
      delay: 0.6,
    },
    {
      icon: Layers,
      title: 'Additional Skills',
      skills: ['REST', 'SOAP', 'GraphQL', 'Batch Processing', 'Shell Scripting'],
      color: 'from-violet-500 to-fuchsia-600',
      delay: 0.7,
    },
  ];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl"></div>

      <div className="max-w-6xl mx-auto relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4">
            Technical <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Skills</span>
          </h2>
          <p className="text-gray-400 text-lg mb-4">
            Comprehensive expertise in modern backend technologies
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-cyan-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: category.delay }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <Card className="p-6 bg-slate-800/50 border-slate-700/50 backdrop-blur-sm hover:border-emerald-500/50 transition-all h-full relative overflow-hidden group">
                {/* Gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-2 rounded-lg bg-gradient-to-br ${category.color}`}>
                      <category.icon className="text-white" size={24} />
                    </div>
                    <h3 className="text-lg text-white group-hover:text-emerald-400 transition-colors">
                      {category.title}
                    </h3>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skillIndex}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: category.delay + 0.5 + skillIndex * 0.05 }}
                        whileHover={{ scale: 1.1 }}
                      >
                        <Badge
                          variant="secondary"
                          className="bg-slate-700/50 text-gray-300 hover:bg-slate-600/50 border border-slate-600/50 transition-all cursor-pointer"
                        >
                          {skill}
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
