'use client'

import { ArrowDown, Github, Linkedin, Mail, Code, Zap, ExternalLink } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Animated 3D Background Objects - Developer Theme */}
      <div className="absolute inset-0 overflow-hidden">
        {/* 3D Code Blocks */}
        <div className="absolute top-20 left-16 animate-float-slow opacity-25">
          <div className="bg-gray-900/80 backdrop-blur-sm rounded-lg p-3 border border-green-400/30 shadow-2xl transform rotate-12 hover:rotate-6 transition-transform duration-500 animate-code-glow">
            <div className="text-green-400 text-xs font-mono leading-tight">
              <div>const dev = &#123;</div>
              <div>&nbsp;&nbsp;passion: true,</div>
              <div>&nbsp;&nbsp;skills: [&apos;React&apos;]</div>
              <div>&#125;</div>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-32 right-20 animate-float-medium opacity-20">
          <div className="bg-gray-900/80 backdrop-blur-sm rounded-lg p-3 border border-blue-400/30 shadow-2xl transform -rotate-12">
            <div className="text-blue-400 text-xs font-mono leading-tight">
              <div>function() &#123;</div>
              <div>&nbsp;&nbsp;return &apos;awesome&apos;;</div>
              <div>&#125;</div>
            </div>
          </div>
        </div>

        {/* 3D Monitor/Screen */}
        <div className="absolute top-1/3 left-10 animate-float-slow opacity-30">
          <div className="relative">
            {/* Monitor Screen */}
            <div className="w-20 h-14 bg-gray-900 rounded-lg border-2 border-gray-600 shadow-2xl transform perspective-1000 rotate-y-12 animate-monitor-flicker">
              <div className="w-full h-full bg-gradient-to-br from-green-400/20 to-blue-400/20 rounded-md flex items-center justify-center">
                <Code className="w-6 h-6 text-green-400 animate-pulse" />
              </div>
              {/* Screen glow effect */}
              <div className="absolute inset-0 bg-green-400/10 rounded-md animate-pulse"></div>
            </div>
            {/* Monitor Stand */}
            <div className="w-2 h-4 bg-gray-700 mx-auto"></div>
            <div className="w-8 h-2 bg-gray-800 rounded mx-auto"></div>
          </div>
        </div>

        {/* 3D Laptop */}
        <div className="absolute bottom-1/4 left-1/3 animate-float-medium opacity-25">
          <div className="relative transform rotate-12">
            {/* Laptop Screen */}
            <div className="w-16 h-12 bg-gray-800 rounded-t-lg border-2 border-gray-600 shadow-xl">
              <div className="w-full h-full bg-gradient-to-br from-purple-500/30 to-pink-500/30 rounded-md flex items-center justify-center">
                <div className="text-xs text-green-400 font-mono">{'</>'}</div>
              </div>
            </div>
            {/* Laptop Base */}
            <div className="w-16 h-1 bg-gray-700 rounded-b-lg"></div>
          </div>
        </div>

        {/* Floating Brackets and Symbols */}
        <div className="absolute top-1/4 right-1/4 animate-float-tech opacity-35">
          <div className="text-4xl font-mono text-yellow-400 font-bold transform rotate-12">&#123;&#125;</div>
        </div>
        
        <div className="absolute top-2/3 left-1/4 animate-float-tech-reverse opacity-30">
          <div className="text-3xl font-mono text-green-400 font-bold transform -rotate-12">&lt;/&gt;</div>
        </div>

        <div className="absolute bottom-1/3 right-1/3 animate-float-tech opacity-25">
          <div className="text-2xl font-mono text-purple-400 font-bold">&#91;&#93;</div>
        </div>

        {/* 3D Terminal Window */}
        <div className="absolute top-1/2 right-16 animate-float-slow opacity-30">
          <div className="bg-gray-900/90 backdrop-blur-sm rounded-lg border border-green-400/40 shadow-2xl transform -rotate-6 animate-code-glow">
            {/* Terminal Header */}
            <div className="flex items-center p-2 border-b border-gray-700">
              <div className="w-2 h-2 bg-red-400 rounded-full mr-1"></div>
              <div className="w-2 h-2 bg-yellow-400 rounded-full mr-1"></div>
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            </div>
            {/* Terminal Content */}
            <div className="p-2 text-xs font-mono text-green-400">
              <div>$ npm run dev</div>
              <div className="text-blue-400">✓ Ready in 2.1s</div>
              <div className="text-green-400 animate-terminal-blink">▊</div>
            </div>
          </div>
        </div>

        {/* Floating Git Symbols */}
        <div className="absolute top-16 left-1/2 animate-float-tech opacity-20">
          <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-sm">git</div>
        </div>

        {/* 3D Keyboard Keys */}
        <div className="absolute bottom-20 right-1/4 animate-float-medium opacity-25">
          <div className="flex space-x-1">
            <div className="w-6 h-6 bg-gray-700 rounded border border-gray-500 flex items-center justify-center text-xs text-white shadow-lg transform rotate-3">Ctrl</div>
            <div className="w-6 h-6 bg-gray-700 rounded border border-gray-500 flex items-center justify-center text-xs text-white shadow-lg transform -rotate-3">C</div>
          </div>
        </div>

        {/* Database Symbol */}
        <div className="absolute top-3/4 left-20 animate-float-tech-reverse opacity-30">
          <div className="relative">
            <div className="w-8 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-80"></div>
            <div className="w-8 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full -mt-1 opacity-60"></div>
            <div className="w-8 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full -mt-1 opacity-40"></div>
          </div>
        </div>

        {/* API Endpoints */}
        <div className="absolute top-1/6 right-1/3 animate-float-slow opacity-25">
          <div className="bg-gray-900/80 backdrop-blur-sm rounded px-2 py-1 border border-green-400/30 shadow-lg transform rotate-6">
            <div className="text-xs font-mono text-green-400">GET /api</div>
          </div>
        </div>

        {/* React Component */}
        <div className="absolute bottom-1/6 left-2/3 animate-float-medium opacity-30">
          <div className="w-8 h-8 bg-cyan-500 rounded flex items-center justify-center text-white font-bold text-sm shadow-xl transform rotate-12">R</div>
        </div>

        {/* Node.js Symbol */}
        <div className="absolute top-1/2 left-1/3 animate-float-tech opacity-25">
          <div className="w-6 h-6 bg-green-600 rounded-sm flex items-center justify-center text-white font-bold text-xs shadow-lg">N</div>
        </div>

        {/* Animated Connection Lines */}
        <div className="absolute top-1/4 left-1/4 w-32 h-0.5 bg-gradient-to-r from-transparent via-green-400 to-transparent animate-pulse opacity-30"></div>
        <div className="absolute bottom-1/3 right-1/3 w-24 h-0.5 bg-gradient-to-r from-transparent via-blue-400 to-transparent animate-pulse opacity-25 rotate-45"></div>
        <div className="absolute top-1/2 left-1/2 w-20 h-0.5 bg-gradient-to-r from-transparent via-purple-400 to-transparent animate-pulse opacity-20 -rotate-12"></div>

        {/* Particle-like dots representing data flow */}
        <div className="absolute top-16 right-1/4 w-2 h-2 bg-green-400 rounded-full opacity-40 animate-ping"></div>
        <div className="absolute bottom-20 left-1/3 w-1.5 h-1.5 bg-blue-400 rounded-full opacity-30 animate-ping animation-delay-1000"></div>
        <div className="absolute top-2/3 right-20 w-1 h-1 bg-purple-400 rounded-full opacity-50 animate-ping animation-delay-2000"></div>
        <div className="absolute top-1/3 left-1/4 w-1.5 h-1.5 bg-yellow-400 rounded-full opacity-35 animate-ping animation-delay-1500"></div>

        {/* Floating Code Snippets */}
        <div className="absolute top-1/6 left-2/3 animate-float-medium opacity-20">
          <div className="bg-gray-900/70 backdrop-blur-sm rounded p-2 border border-purple-400/30 shadow-lg transform -rotate-6">
            <div className="text-xs font-mono text-purple-400">
              <div>if (coding) &#123;</div>
              <div>&nbsp;&nbsp;return joy;</div>
              <div>&#125;</div>
            </div>
          </div>
        </div>

        {/* 3D Stack Icons */}
        <div className="absolute bottom-1/5 right-1/5 animate-float-tech opacity-25">
          <div className="flex flex-col space-y-1">
            <div className="w-8 h-2 bg-gradient-to-r from-orange-500 to-red-500 rounded-sm shadow-lg"></div>
            <div className="w-8 h-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-sm shadow-lg"></div>
            <div className="w-8 h-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-sm shadow-lg"></div>
          </div>
        </div>

        {/* Cloud/Server Symbol */}
        <div className="absolute top-1/5 right-1/6 animate-float-slow opacity-25">
          <div className="relative">
            <div className="w-10 h-6 bg-gradient-to-r from-gray-600 to-gray-700 rounded-full"></div>
            <div className="absolute top-1 left-2 w-6 h-4 bg-gradient-to-r from-gray-500 to-gray-600 rounded-full"></div>
            <div className="absolute -top-1 left-3 w-4 h-3 bg-gradient-to-r from-gray-400 to-gray-500 rounded-full"></div>
          </div>
        </div>

        {/* Bug Fix Symbol */}
        <div className="absolute bottom-1/3 left-1/5 animate-float-tech-reverse opacity-20">
          <div className="relative w-6 h-6">
            <div className="w-4 h-4 bg-red-500 rounded-full absolute top-1 left-1 opacity-80"></div>
            <div className="w-2 h-2 bg-white rounded-full absolute top-2 left-2"></div>
            <div className="absolute top-0 left-0 text-xs text-white font-bold">🐛</div>
          </div>
        </div>

        {/* Version Control Symbol */}
        <div className="absolute top-2/5 left-1/6 animate-float-medium opacity-30">
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
            <div className="w-8 h-0.5 bg-yellow-400"></div>
            <div className="w-3 h-3 bg-green-400 rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-black/30"></div>
      
      <div className="container mx-auto text-center relative z-10 px-4">
        <div className="animate-fade-in">
          {/* Profile Image with 3D effect */}
          <div className="mb-8">
            <div className="w-36 h-36 mx-auto relative group">
              {/* 3D Ring Effect */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 animate-spin-slow opacity-75"></div>
              <div className="absolute inset-2 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 animate-spin-reverse opacity-50"></div>
              
              {/* Profile Image */}
              <div className="absolute inset-4 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-4xl font-bold shadow-2xl transform group-hover:scale-110 transition-transform duration-300">
                MB
              </div>
              
              {/* Floating mini icons around profile */}
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center animate-bounce-slow">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center animate-bounce-slow animation-delay-500">
                <Code className="w-3 h-3 text-white" />
              </div>
            </div>
          </div>

          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                Hi, I&apos;m{' '}
              </motion.span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 animate-gradient-x">
                {'Mohan Birajdar'.split('').map((char, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.05, duration: 0.3 }}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </motion.span>
                ))}
              </span>
            </h1>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.6 }}
            className="text-xl md:text-2xl text-gray-200 mb-6 drop-shadow-md"
          >
            Electronics & Computer Engineer | Full Stack Developer | Data Analyst
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8, duration: 0.6 }}
            className="text-lg text-gray-300 max-w-2xl mx-auto mb-8 leading-relaxed drop-shadow-sm"
          >
            Passionate about IoT, web development, and data analytics. Currently pursuing Electronics & Computer Engineering 
            with hands-on experience in full-stack development and embedded systems.
          </motion.p>

          {/* CTA Buttons with 3D effects */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.1, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          >
            <a
              href="#projects"
              className="relative bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-medium overflow-hidden group transform hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-blue-500/25"
            >
              <span className="relative z-10">View My Work</span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute inset-0 bg-white opacity-20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 skew-x-12"></div>
            </a>
            <a
              href="#contact"
              className="relative border-2 border-purple-400 text-purple-300 px-8 py-3 rounded-lg font-medium hover:bg-purple-400 hover:text-white transition-all duration-300 backdrop-blur-sm bg-white/10 transform hover:scale-105 shadow-lg hover:shadow-purple-400/25"
            >
              Get In Touch
            </a>
          </motion.div>

          {/* Social Links with 3D hover effects */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.4, duration: 0.6 }}
            className="flex justify-center space-x-6 mb-12"
          >
            <a
              href="https://github.com/Mohanbirajdar"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-white transition-all duration-300 transform hover:scale-125 hover:rotate-12 p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20"
            >
              <Github size={24} />
            </a>
            <a
              href="https://linkedin.com/in/mohan-birajdar/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-blue-400 transition-all duration-300 transform hover:scale-125 hover:-rotate-12 p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-blue-400/20"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="https://mohanbirajdar.github.io/Mohan/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-green-400 transition-all duration-300 transform hover:scale-125 hover:rotate-12 p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-green-400/20"
            >
              <ExternalLink size={24} />
            </a>
            <a
              href="mailto:mohanbirajdar41@gmail.com"
              className="text-gray-300 hover:text-purple-400 transition-all duration-300 transform hover:scale-125 hover:rotate-12 p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-purple-400/20"
            >
              <Mail size={24} />
            </a>
          </motion.div>

          {/* Scroll indicator with enhanced animation */}
          <div className="animate-bounce">
            <a
              href="#about"
              className="inline-block text-gray-400 hover:text-purple-400 transition-all duration-300 transform hover:scale-110 p-2 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20"
            >
              <ArrowDown size={32} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}