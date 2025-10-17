import { Mail, Phone, Linkedin, Github, Send, MapPin, Clock } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const contactMethods = [
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 7904427404',
      href: 'tel:+917904427404',
      color: 'from-blue-500 to-indigo-500',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'parameshwaran.p@gmail.com',
      href: 'mailto:parameshwaran.p@gmail.com',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'Connect on LinkedIn',
      href: 'https://linkedin.com',
      color: 'from-cyan-500 to-blue-500',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'View my repositories',
      href: 'https://github.com',
      color: 'from-indigo-500 to-purple-500',
    },
  ];

  const additionalInfo = [
    { icon: MapPin, label: 'Location', value: 'India' },
    { icon: Clock, label: 'Timezone', value: 'IST (GMT+5:30)' },
  ];

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      {/* Background gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-600/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4">
            Get In <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Touch</span>
          </h2>
          <p className="text-gray-400 text-lg mb-4">
            Let's discuss your next project or opportunity
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-cyan-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {contactMethods.map((method, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5, rotateY: -180 }}
              animate={isInView ? { opacity: 1, scale: 1, rotateY: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <a href={method.href} target={method.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                <Card className="p-6 text-center bg-slate-800/50 border-slate-700/50 backdrop-blur-sm hover:border-emerald-500/50 transition-all cursor-pointer h-full relative overflow-hidden group">
                  {/* Gradient overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${method.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`}></div>

                  <div className="relative z-10">
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      className={`inline-flex p-4 rounded-full bg-gradient-to-br ${method.color} mb-4`}
                    >
                      <method.icon className="text-white" size={28} />
                    </motion.div>
                    <h3 className="text-lg text-white mb-2">{method.label}</h3>
                    <p className="text-gray-400 text-sm break-words">{method.value}</p>
                  </div>
                </Card>
              </a>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center mb-12"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              size="lg"
              className="bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-700 hover:to-cyan-700 border-0 shadow-lg shadow-emerald-500/50"
              asChild
            >
              <a href="mailto:parameshwaran.p@gmail.com">
                <Send className="mr-2" size={20} />
                Send Me a Message
              </a>
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="flex justify-center gap-8 mb-12"
        >
          {additionalInfo.map((info, index) => (
            <div key={index} className="flex items-center gap-2 text-gray-400">
              <info.icon size={18} className="text-emerald-400" />
              <span className="text-sm">{info.label}:</span>
              <span className="text-sm text-white">{info.value}</span>
            </div>
          ))}
        </motion.div>

        <motion.footer
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="pt-8 border-t border-slate-700/50 text-center"
        >
          <p className="text-gray-400 mb-2">
            © 2025 Parameshwaran P | All rights reserved
          </p>
          <p className="text-gray-500 text-sm">
            Java Software Developer | Spring Boot Expert | Microservices Architect
          </p>
        </motion.footer>
      </div>
    </section>
  );
}
