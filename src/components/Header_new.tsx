'use client'

import { useState, useEffect, useRef } from 'react'
import { Menu, X, Moon, Sun, Volume2, VolumeX } from 'lucide-react'
import { AmbientMusicGenerator } from '@/utils/ambientMusic'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [isMusicPlaying, setIsMusicPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const musicGeneratorRef = useRef<AmbientMusicGenerator | null>(null)

  const navItems = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#contact', label: 'Contact' },
  ]

  // Initialize dark mode from localStorage
  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode') === 'true'
    setIsDarkMode(savedDarkMode)
    if (savedDarkMode) {
      document.documentElement.classList.add('dark')
    }
  }, [])

  // Initialize ambient music generator
  useEffect(() => {
    musicGeneratorRef.current = new AmbientMusicGenerator()
    
    return () => {
      if (musicGeneratorRef.current) {
        musicGeneratorRef.current.stopAmbientMusic()
      }
    }
  }, [])

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  const toggleDarkMode = () => {
    const newDarkMode = !isDarkMode
    setIsDarkMode(newDarkMode)
    localStorage.setItem('darkMode', newDarkMode.toString())
    
    if (newDarkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  const toggleMusic = async () => {
    if (musicGeneratorRef.current) {
      if (isMusicPlaying) {
        musicGeneratorRef.current.stopAmbientMusic()
        setIsMusicPlaying(false)
      } else {
        await musicGeneratorRef.current.startAmbientMusic()
        setIsMusicPlaying(true)
      }
    }
  }

  const toggleMute = () => {
    if (musicGeneratorRef.current) {
      if (isMuted) {
        musicGeneratorRef.current.setVolume(0.1)
        setIsMuted(false)
      } else {
        musicGeneratorRef.current.setVolume(0)
        setIsMuted(true)
      }
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 dark:border-gray-800/50 transition-colors duration-300">
      <div className="bg-white/10 dark:bg-gray-900/10 backdrop-blur-md">
        <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="text-2xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
            <a href="#home">Portfolio</a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <div className="flex space-x-8">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-gray-800 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200 font-medium"
                >
                  {item.label}
                </a>
              ))}
            </div>
            
            {/* Dark Mode & Music Controls */}
            <div className="flex items-center space-x-3 ml-6">
              {/* Dark Mode Toggle */}
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-lg bg-white/20 dark:bg-gray-800/50 backdrop-blur-sm text-gray-800 dark:text-gray-200 hover:text-purple-600 dark:hover:text-purple-400 hover:bg-white/30 dark:hover:bg-gray-800/70 transition-all duration-200 hover:scale-110 border border-white/20"
                title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              
              {/* Music Toggle */}
              <button
                onClick={toggleMusic}
                className="p-2 rounded-lg bg-white/20 dark:bg-gray-800/50 backdrop-blur-sm text-gray-800 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-white/30 dark:hover:bg-gray-800/70 transition-all duration-200 hover:scale-110 border border-white/20"
                title={isMusicPlaying ? 'Pause Music' : 'Play Background Music'}
              >
                <Volume2 size={20} className={isMusicPlaying ? 'animate-pulse' : ''} />
              </button>
              
              {/* Mute Toggle (only visible when music is playing) */}
              {isMusicPlaying && (
                <button
                  onClick={toggleMute}
                  className="p-2 rounded-lg bg-white/20 dark:bg-gray-800/50 backdrop-blur-sm text-gray-800 dark:text-gray-200 hover:text-red-600 dark:hover:text-red-400 hover:bg-white/30 dark:hover:bg-gray-800/70 transition-all duration-200 hover:scale-110 border border-white/20"
                  title={isMuted ? 'Unmute' : 'Mute'}
                >
                  {isMuted ? <VolumeX size={20} /> : <Volume2 size={16} />}
                </button>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 text-gray-800 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-gray-800 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200 font-medium py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              
              {/* Mobile Controls */}
              <div className="flex items-center space-x-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <button
                  onClick={toggleDarkMode}
                  className="flex items-center space-x-2 p-2 rounded-lg bg-white/20 dark:bg-gray-800/50 backdrop-blur-sm text-gray-800 dark:text-gray-200 border border-white/20"
                  title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                >
                  {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                  <span className="text-sm">{isDarkMode ? 'Light' : 'Dark'}</span>
                </button>
                
                <button
                  onClick={toggleMusic}
                  className="flex items-center space-x-2 p-2 rounded-lg bg-white/20 dark:bg-gray-800/50 backdrop-blur-sm text-gray-800 dark:text-gray-200 border border-white/20"
                  title={isMusicPlaying ? 'Pause Music' : 'Play Music'}
                >
                  <Volume2 size={20} className={isMusicPlaying ? 'animate-pulse' : ''} />
                  <span className="text-sm">{isMusicPlaying ? 'Pause' : 'Music'}</span>
                </button>
              </div>
            </div>
          </div>
        )}
        </nav>
      </div>
    </header>
  )
}

export default Header