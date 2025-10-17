import { Mail, Phone, Linkedin, Github, MapPin, ChevronDown, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-20"
    >
      {/* Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-600/30 rounded-full blur-3xl animate-pulse"></div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center z-10"
      >
        {/* Left Side - Content */}
        <div className="text-center lg:text-left">
          <motion.div variants={itemVariants} className="mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full backdrop-blur-sm mb-6">
              <Sparkles size={16} className="text-emerald-400" />
              <span className="text-emerald-300">Available for opportunities</span>
            </div>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-6 leading-tight"
          >
            Hi, I'm{' '}
            <span className="block mt-2 bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Parameshwaran P
            </span>
          </motion.h1>

          <motion.div variants={itemVariants} className="mb-8">
            <h2 className="text-xl sm:text-2xl md:text-3xl text-gray-200 mb-4">
              Java Software Developer
            </h2>
            <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto lg:mx-0">
              Passionate about crafting <span className="text-emerald-400">scalable backend solutions</span> with 
              <span className="text-cyan-400"> 1.8 years</span> of experience in 
              <span className="text-blue-400"> Spring Boot, Microservices</span>, and 
              <span className="text-emerald-400"> Cloud Architecture</span>
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-3 mb-8"
          >
            <div className="flex items-center gap-2 px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg backdrop-blur-sm">
              <MapPin size={18} className="text-emerald-400" />
              <span className="text-gray-300">India</span>
            </div>
            <a
              href="tel:+917904427404"
              className="flex items-center gap-2 px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg backdrop-blur-sm hover:border-emerald-500/50 transition-all"
            >
              <Phone size={18} className="text-emerald-400" />
              <span className="text-gray-300">+91 7904427404</span>
            </a>
            <a
              href="mailto:parameshwaran.p@gmail.com"
              className="flex items-center gap-2 px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg backdrop-blur-sm hover:border-emerald-500/50 transition-all"
            >
              <Mail size={18} className="text-emerald-400" />
              <span className="text-gray-300">parameshwaran.p@gmail.com</span>
            </a>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center lg:justify-start gap-4"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                size="lg"
                className="bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-700 hover:to-cyan-700 border-0 shadow-lg shadow-emerald-500/50"
                asChild
              >
                <a href="#contact">
                  <Mail className="mr-2" size={20} />
                  Get In Touch
                </a>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-emerald-500/50 text-white hover:bg-emerald-500/10"
                asChild
              >
                <a href="#projects">View Projects</a>
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex justify-center lg:justify-start gap-4 mt-8"
          >
            {[
              { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
              { icon: Github, href: 'https://github.com', label: 'GitHub' },
            ].map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 bg-slate-800/50 border border-slate-700/50 rounded-lg backdrop-blur-sm hover:border-emerald-500/50 transition-all group"
              >
                <social.icon size={20} className="text-gray-400 group-hover:text-emerald-400 transition-colors" />
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Right Side - Profile Image */}
        <motion.div
          variants={itemVariants}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative">
            {/* Animated ring */}
            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute inset-0 rounded-full"
              style={{
                background: 'conic-gradient(from 0deg, transparent, #8b5cf6, transparent)',
                padding: '4px',
                WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                WebkitMaskComposite: 'xor',
                maskComposite: 'exclude',
              }}
            />
            
            {/* Glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-cyan-600 rounded-full blur-2xl opacity-50"></div>
            
            {/* Profile image container */}
            <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-slate-800 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/20 to-cyan-600/20"></div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80"
                alt="Parameshwaran P - Java Developer"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-4 -right-4 bg-gradient-to-r from-emerald-600 to-cyan-600 p-4 rounded-2xl shadow-lg"
            >
              <span className="text-2xl">☕</span>
            </motion.div>
            
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute -bottom-4 -left-4 bg-gradient-to-r from-cyan-600 to-blue-600 p-4 rounded-2xl shadow-lg"
            >
              <span className="text-2xl">💻</span>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={32} className="text-emerald-400" />
        </motion.div>
      </motion.a>
    </section>
  );
}
