import { Card } from './ui/card';
import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Award, Code, Rocket, Users, Coffee, Zap } from 'lucide-react';

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const stats = [
    { icon: Coffee, value: '1.8+', label: 'Years Experience', color: 'from-orange-500 to-red-500' },
    { icon: Rocket, value: '30%', label: 'Performance Boost', color: 'from-indigo-500 to-purple-500' },
    { icon: Code, value: '40%', label: 'Code Optimization', color: 'from-cyan-500 to-blue-500' },
    { icon: Zap, value: '20%', label: 'User Engagement', color: 'from-pink-500 to-rose-500' },
  ];

  const highlights = [
    'Enterprise Banking Solutions',
    'Microservices Architecture',
    'RESTful API Design',
    'Cloud Infrastructure',
    'Database Optimization',
    'Event-Driven Systems',
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4">
            About <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-cyan-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left - Description */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="relative">
              <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-emerald-500 to-cyan-500 rounded-full"></div>
              <p className="text-xl text-emerald-400 italic pl-6">
                "Passionate about building scalable backend solutions"
              </p>
            </div>

            <p className="text-gray-300 leading-relaxed">
              I'm a dedicated <span className="text-emerald-400">Java Software Developer</span> with{' '}
              <span className="text-cyan-400">1 year 8 months</span> of hands-on experience in 
              enterprise-level applications. My expertise lies in building high-performance REST APIs,
              implementing microservices architecture, and optimizing database queries.
            </p>

            <p className="text-gray-300 leading-relaxed">
              Throughout my career, I've successfully delivered critical features for{' '}
              <span className="text-emerald-400">banking platforms</span>, implemented{' '}
              <span className="text-cyan-400">real-time notification systems</span>, and optimized
              application performance by up to <span className="text-blue-400">40%</span>.
            </p>

            <p className="text-gray-300 leading-relaxed">
              I thrive on solving complex technical challenges while maintaining clean code standards
              and following best practices in software development.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-4">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="flex items-center gap-2 text-sm text-gray-400"
                >
                  <div className="w-2 h-2 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full"></div>
                  {highlight}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <Card className={`p-6 text-center bg-gradient-to-br ${stat.color} border-0 shadow-xl hover:shadow-2xl transition-all cursor-pointer relative overflow-hidden group`}>
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative z-10">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <stat.icon className="mx-auto mb-3 text-white" size={32} />
                    </motion.div>
                    <div className="text-4xl text-white mb-2">
                      {stat.value}
                    </div>
                    <div className="text-sm text-white/90">{stat.label}</div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="grid md:grid-cols-3 gap-6"
        >
          <Card className="p-6 bg-slate-800/50 border-slate-700/50 backdrop-blur-sm hover:border-emerald-500/50 transition-all">
            <Award className="text-emerald-400 mb-4" size={32} />
            <h3 className="text-xl text-white mb-2">Professional Focus</h3>
            <p className="text-gray-400">
              Specialized in enterprise banking solutions and financial applications with focus on security and scalability
            </p>
          </Card>
          
          <Card className="p-6 bg-slate-800/50 border-slate-700/50 backdrop-blur-sm hover:border-cyan-500/50 transition-all">
            <Users className="text-cyan-400 mb-4" size={32} />
            <h3 className="text-xl text-white mb-2">Team Collaboration</h3>
            <p className="text-gray-400">
              Strong team player with experience in agile environments and cross-functional collaboration
            </p>
          </Card>
          
          <Card className="p-6 bg-slate-800/50 border-slate-700/50 backdrop-blur-sm hover:border-blue-500/50 transition-all">
            <Rocket className="text-blue-400 mb-4" size={32} />
            <h3 className="text-xl text-white mb-2">Continuous Learning</h3>
            <p className="text-gray-400">
              Always exploring new technologies and best practices to deliver cutting-edge solutions
            </p>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
