'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { ChevronRight, Menu, X, Zap, Shield, Gauge, Database, Settings, Link2, Workflow, TrendingUp, Briefcase, Truck, Heart, BookOpen, Rocket, Code2, Cpu, Network } from 'lucide-react'

export default function Home() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  const { scrollY } = useScroll()
  const navBg = useTransform(scrollY, [0, 50], [0, 1])

  // Track mouse for cursor
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Track scroll for navbar effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  const scrollToId = (id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const trustIndustries = [
    'FINTECH',
    'LOGISTICS',
    'HEALTHCARE',
    'SAAS',
    'OPERATIONS',
    'EDUCATION',
  ]

  return (
    <>
      {/* Custom Cursor */}
      <motion.div
        className="fixed w-2 h-2 bg-[#4F8EF7] rounded-full pointer-events-none z-50"
        animate={{ x: mousePos.x - 4, y: mousePos.y - 4 }}
        transition={{ type: 'spring', damping: 30, stiffness: 200 }}
      />

      {/* Navbar */}
      <motion.nav
        className="fixed top-0 w-full z-40 transition-all duration-300"
        style={{
          backgroundColor: isScrolled
            ? 'rgba(8, 12, 20, 0.8)'
            : 'rgba(8, 12, 20, 0)',
          backdropFilter: isScrolled ? 'blur(12px)' : 'none',
          borderBottom: isScrolled ? '1px solid rgba(255, 255, 255, 0.05)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <motion.div
            className="text-xl font-bold tracking-tighter"
            style={{ fontFamily: 'var(--font-syne)' }}
            whileHover={{ scale: 1.05 }}
          >
            INFYNIX
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex gap-8 items-center">
            {[
              { label: 'Services', id: 'services' },
              { label: 'How We Work', id: 'how-we-work' },
              { label: 'Industries', id: 'industries' },
              { label: 'About', id: 'about' },
              { label: 'Contact', id: 'contact' },
            ].map((nav) => (
              <motion.a
                key={nav.id}
                href={`#${nav.id}`}
                className="text-sm text-gray-300 hover:text-[#4F8EF7] transition-colors"
                style={{ fontFamily: 'var(--font-dm-sans)' }}
                whileHover={{ y: -2 }}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToId(nav.id)
                }}
              >
                {nav.label}
              </motion.a>
            ))}
          </div>

          {/* CTA Button */}
          <motion.button
            className="hidden md:flex items-center gap-2 px-6 py-2.5 border border-[#4F8EF7] text-[#4F8EF7] rounded-lg transition-all duration-300"
            style={{
              // Use rgba(..., 0) instead of `transparent` so Framer Motion can interpolate RGBA values.
              fontFamily: 'var(--font-syne)',
              backgroundColor: 'rgba(79, 142, 247, 0)',
            }}
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(79, 142, 247, 1)', color: '#fff' }}
            whileTap={{ scale: 0.95 }}
            type="button"
            onClick={() => scrollToId('contact')}
          >
            Start a Project
            <ChevronRight className="w-4 h-4" />
          </motion.button>

          {/* Mobile Menu */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu Drawer */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-[#080C14] border-t border-gray-800 px-6 py-4 flex flex-col gap-4"
          >
            {[
              { label: 'Services', id: 'services' },
              { label: 'How We Work', id: 'how-we-work' },
              { label: 'Industries', id: 'industries' },
              { label: 'About', id: 'about' },
              { label: 'Contact', id: 'contact' },
            ].map((nav) => (
              <a
                key={nav.id}
                href={`#${nav.id}`}
                className="text-gray-300 hover:text-[#4F8EF7] transition-colors"
                style={{ fontFamily: 'var(--font-dm-sans)' }}
                onClick={(e) => {
                  e.preventDefault()
                  setIsOpen(false)
                  scrollToId(nav.id)
                }}
              >
                {nav.label}
              </a>
            ))}
            <motion.button
              className="w-full mt-2 px-6 py-2.5 bg-[#4F8EF7] text-white rounded-lg transition-colors"
              style={{ fontFamily: 'var(--font-syne)' }}
              whileHover={{ backgroundColor: '#3B6FD4' }}
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={() => {
                setIsOpen(false)
                scrollToId('contact')
              }}
            >
              Start a Project
            </motion.button>
          </motion.div>
        )}
      </motion.nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Animated background grid */}
        <div className="absolute inset-0">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
                linear-gradient(rgba(79, 142, 247, 0.05) 1px, transparent 1px),
                linear-gradient(90deg, rgba(79, 142, 247, 0.05) 1px, transparent 1px)
              `,
              backgroundSize: '50px 50px',
            }}
          />

          {/* Floating orbs */}
          <motion.div
            className="absolute w-96 h-96 bg-[#4F8EF7] rounded-full blur-3xl opacity-10"
            animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
            transition={{ duration: 8, repeat: Infinity }}
            style={{ top: '10%', right: '10%' }}
          />
          <motion.div
            className="absolute w-96 h-96 bg-cyan-500 rounded-full blur-3xl opacity-10"
            animate={{ y: [0, 30, 0], x: [0, -20, 0] }}
            transition={{ duration: 10, repeat: Infinity }}
            style={{ bottom: '20%', left: '10%' }}
          />

          {/* Floating tech icons */}
          <motion.div
            className="absolute w-16 h-16 border border-[#4F8EF7]/20 rounded-lg flex items-center justify-center text-[#4F8EF7]/40"
            animate={{ y: [0, -40, 0], rotate: [0, 90, 180] }}
            transition={{ duration: 6, repeat: Infinity }}
            style={{ top: '20%', left: '5%' }}
          >
            <Code2 className="w-8 h-8" />
          </motion.div>

          <motion.div
            className="absolute w-16 h-16 border border-[#4F8EF7]/20 rounded-lg flex items-center justify-center text-[#4F8EF7]/40"
            animate={{ y: [0, 40, 0], rotate: [180, 90, 0] }}
            transition={{ duration: 7, repeat: Infinity }}
            style={{ bottom: '30%', right: '5%' }}
          >
            <Network className="w-8 h-8" />
          </motion.div>

          <motion.div
            className="absolute w-16 h-16 border border-[#4F8EF7]/20 rounded-lg flex items-center justify-center text-[#4F8EF7]/40"
            animate={{ y: [0, -20, 0], rotate: [90, 180, 270] }}
            transition={{ duration: 8, repeat: Infinity, delay: 1 }}
            style={{ top: '60%', right: '8%' }}
          >
            <Cpu className="w-8 h-8" />
          </motion.div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Hero content (ported from `index.html`), keeping existing animated background */}
            <div className="flex flex-col space-y-8 relative z-10">
              <motion.div
                variants={itemVariants}
                className="inline-flex items-center space-x-3 bg-[#4F8EF7]/10 border border-white/10 px-4 py-1 self-start"
              >
                <span className="w-2 h-2 bg-[#4F8EF7] animate-pulse" />
                <span
                  className="text-[10px] tracking-widest text-[#4F8EF7]"
                  style={{ fontFamily: 'var(--font-label)' }}
                >
                  Engineering-first systems
                </span>
              </motion.div>

              <motion.h1
                variants={itemVariants}
                className="text-6xl md:text-8xl font-bold leading-[1.1] tracking-tighter"
                style={{ fontFamily: 'var(--font-syne)' }}
              >
                <span className="block">WE BUILD</span>
                <span className="block text-[#4F8EF7]">THE SYSTEMS THAT</span>
                <span className="block">RUN YOUR BUSINESS.</span>
              </motion.h1>

              <motion.p
                variants={itemVariants}
                className="max-w-xl text-lg text-gray-300 leading-relaxed"
                style={{ fontFamily: 'var(--font-dm-sans)' }}
              >
                Architecting high-performance digital infrastructure for enterprises that demand precision, scalability, and absolute reliability.
              </motion.p>

              <motion.div
                variants={itemVariants}
                className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 justify-center"
              >
                <motion.button
                  className="px-10 py-4 bg-[#4F8EF7] text-white rounded-none font-bold text-lg transition-all flex items-center justify-center"
                  style={{ boxShadow: '0 0 0 rgba(79, 142, 247, 0)' }}
                  whileHover={{
                    scale: 1.05,
                    backgroundColor: '#3B6FD4',
                    boxShadow: '0 0 30px rgba(79, 142, 247, 0.35)',
                  }}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  onClick={() => scrollToId('contact')}
                >
                  Start a Project &rarr;
                </motion.button>

                <motion.button
                  className="px-10 py-4 border border-white/20 text-white rounded-none font-bold text-lg transition-all"
                  whileHover={{ scale: 1.05, borderColor: '#4F8EF7', color: '#4F8EF7' }}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  onClick={() => scrollToId('how-we-work')}
                >
                  See How We Work
                </motion.button>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="absolute bottom-20 right-10 text-right hidden lg:block"
              >
                <div
                  className="font-label text-[10px] text-gray-400 tracking-widest mb-2 uppercase"
                  style={{ fontFamily: 'var(--font-label)' }}
                >
                  SYSTEM_COORDINATES
                </div>
                <div
                  className="text-xs text-gray-400"
                  style={{ fontFamily: 'var(--font-syne)' }}
                >
                  40.7128&#176; N, 74.0060&#176; W
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Bar (Marquee) - matches `index.html` (172-190) */}
      <section className="bg-[#0a0e16] border-y border-white/5 py-12 overflow-hidden">
        <div className="animate-marquee whitespace-nowrap">
          <div className="flex space-x-24 items-center px-12">
            {[...trustIndustries, ...trustIndustries].map((industry, idx) => (
              <span
                key={`${industry}-${idx}`}
                className="font-headline text-2xl font-bold text-[#424753]/40"
              >
                {industry}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <ProblemSection />

      {/* Services Grid */}
      <ServicesSection />

      {/* How We Engage */}
      <HowWeEngageSection />

      {/* Value Pillars */}
      <ValuePillarsSection />

      {/* Use Cases */}
      <UseCasesSection />

      {/* Industries */}
      <IndustriesSection />

      {/* CTA Section */}
      <CTASection />

      {/* Footer */}
      <Footer />
    </>
  )
}

function ProblemSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section
      ref={ref}
      id="about"
      className="py-20 px-6 border-b border-gray-800 relative overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(45deg, #4F8EF7 1px, transparent 1px),
            linear-gradient(-45deg, #4F8EF7 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px',
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8 }}
          >
            <h2
              className="text-4xl md:text-5xl font-bold leading-tight"
              style={{ fontFamily: 'var(--font-syne)' }}
            >
              Most businesses are running on tools that were never designed for them.
            </h2>
          </motion.div>

          {/* Right */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            {[
              'Manual processes that break at scale',
              'Software stitched together with spreadsheets',
              'Systems built fast, that fail faster',
            ].map((pain, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-1 bg-[#4F8EF7] rounded-full" />
                <p className="text-gray-300" style={{ fontFamily: 'var(--font-dm-sans)' }}>
                  {pain}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function ServicesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  const services = [
    {
      icon: Zap,
      title: 'Product Development',
      description: 'End-to-end digital products, shipped.',
    },
    {
      icon: Shield,
      title: 'Custom Software',
      description: 'Systems built around your operations.',
    },
    {
      icon: Gauge,
      title: 'System Architecture',
      description: 'Scalable structure from day one.',
    },
    {
      icon: Database,
      title: 'Platform Development',
      description: 'Multi-tenant, API-first platforms.',
    },
    {
      icon: Settings,
      title: 'Software Optimization',
      description: 'Faster, leaner, more reliable.',
    },
    {
      icon: Link2,
      title: 'Integration Services',
      description: 'Connected systems, unified data.',
    },
    {
      icon: Workflow,
      title: 'Automation',
      description: 'Workflows that run without you.',
    },
    {
      icon: TrendingUp,
      title: 'Data & Reporting',
      description: 'Visibility to make real decisions.',
    },
  ]

  return (
    <section ref={ref} id="services" className="py-20 px-6 border-b border-gray-800">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-16 text-center"
          style={{ fontFamily: 'var(--font-syne)' }}
        >
          What We Build
        </motion.h2>

        <div className="grid md:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={i} service={service} isInView={isInView} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ServiceCard({
  service,
  isInView,
  index,
}: {
  service: { icon: any; title: string; description: string }
  isInView: boolean
  index: number
}) {
  const [isHovered, setIsHovered] = useState(false)
  const Icon = service.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative p-6 rounded-lg border border-gray-700 hover:border-[#4F8EF7] transition-all overflow-hidden group"
      style={{
        backgroundColor: isHovered
          ? 'rgba(79, 142, 247, 0.05)'
          : 'rgba(79, 142, 247, 0)',
      }}
    >
      {/* Glow effect on hover */}
      {isHovered && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-[#4F8EF7]/20 to-transparent rounded-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
      )}

      <motion.div animate={isHovered ? { y: -5 } : { y: 0 }}>
        <motion.div
          animate={isHovered ? { rotate: 12, scale: 1.1 } : { rotate: 0, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="mb-4"
        >
          <Icon className="w-8 h-8 text-[#4F8EF7]" />
        </motion.div>
        <h3
          className="font-semibold mb-2 relative z-10"
          style={{ fontFamily: 'var(--font-syne)' }}
        >
          {service.title}
        </h3>
        <p
          className="text-sm text-gray-400 relative z-10"
          style={{ fontFamily: 'var(--font-dm-sans)' }}
        >
          {service.description}
        </p>
      </motion.div>
    </motion.div>
  )
}

function HowWeEngageSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const steps = [
    {
      number: '01',
      title: 'Build from Scratch',
      description: 'Idea to full product delivery.',
    },
    {
      number: '02',
      title: 'System Upgrade',
      description: 'Improve or rebuild what exists.',
    },
    {
      number: '03',
      title: 'Long-Term Partner',
      description: 'Your external engineering team.',
    },
    {
      number: '04',
      title: 'Consulting',
      description: 'Architecture and decision support.',
    },
  ]

  return (
    <section ref={ref} id="how-we-work" className="py-20 px-6 border-b border-gray-800">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-16 text-center"
          style={{ fontFamily: 'var(--font-syne)' }}
        >
          Four Ways to Work With Us
        </motion.h2>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative"
            >
              <div className="p-6 rounded-lg border border-gray-700 hover:border-[#4F8EF7] transition-all hover:bg-[#4F8EF7]/5">
                <div className="text-3xl font-bold text-[#4F8EF7] mb-3">
                  {step.number}
                </div>
                <h3
                  className="font-semibold mb-2"
                  style={{ fontFamily: 'var(--font-syne)' }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-sm text-gray-400"
                  style={{ fontFamily: 'var(--font-dm-sans)' }}
                >
                  {step.description}
                </p>
              </div>
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-[#4F8EF7] to-transparent" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ValuePillarsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const pillars = [
    {
      title: 'CLARITY',
      description: 'Every system structured to be understood.',
    },
    {
      title: 'EFFICIENCY',
      description: 'Every manual step eliminated.',
    },
    {
      title: 'SCALABILITY',
      description: "Built for where you're going, not just where you are.",
    },
    {
      title: 'RELIABILITY',
      description: 'Stable, predictable, production-grade.',
    },
  ]

  return (
    <section
      ref={ref}
      className="py-20 px-6 border-b border-gray-800 bg-gradient-to-b from-black/50 to-[#080C14]"
    >
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-16 text-center"
          style={{ fontFamily: 'var(--font-syne)' }}
        >
          The Infynix Standard
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {pillars.map((pillar, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-8 rounded-lg border border-gray-700 hover:border-[#4F8EF7] transition-all hover:bg-[#4F8EF7]/5"
            >
              <h3
                className="text-2xl font-bold text-[#4F8EF7] mb-4"
                style={{ fontFamily: 'var(--font-syne)' }}
              >
                {pillar.title}
              </h3>
              <p
                className="text-gray-300 leading-relaxed"
                style={{ fontFamily: 'var(--font-dm-sans)' }}
              >
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function UseCasesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const useCases = [
    {
      icon: Rocket,
      title: 'The Startup',
      description: 'You have the vision. We build the product.',
    },
    {
      icon: TrendingUp,
      title: 'The Scaling Company',
      description: "You've outgrown your tools. We replace them.",
    },
    {
      icon: Briefcase,
      title: 'The Operator',
      description: "You're drowning in manual work. We automate it.",
    },
  ]

  return (
    <section ref={ref} id="industries" className="py-20 px-6 border-b border-gray-800">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-16 text-center"
          style={{ fontFamily: 'var(--font-syne)' }}
        >
          Built for Builders
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {useCases.map((useCase, i) => {
            const Icon = useCase.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-8 rounded-lg border border-gray-700 hover:border-[#4F8EF7] transition-all hover:bg-[#4F8EF7]/5 text-center"
              >
                <Icon className="w-12 h-12 text-[#4F8EF7] mx-auto mb-4" />
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ fontFamily: 'var(--font-syne)' }}
                >
                  {useCase.title}
                </h3>
                <p
                  className="text-gray-400"
                  style={{ fontFamily: 'var(--font-dm-sans)' }}
                >
                  {useCase.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function IndustriesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const industries = [
    { icon: Briefcase, name: 'Business Ops' },
    { icon: TrendingUp, name: 'Finance' },
    { icon: Truck, name: 'Logistics' },
    { icon: Heart, name: 'Healthcare' },
    { icon: BookOpen, name: 'Education' },
    { icon: Rocket, name: 'Digital Services' },
  ]

  return (
    <section ref={ref} className="py-20 px-6 border-b border-gray-800">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-16 text-center"
          style={{ fontFamily: 'var(--font-syne)' }}
        >
          We Work Across Domains
        </motion.h2>

        <div className="flex flex-wrap justify-center gap-4">
          {industries.map((industry, i) => {
            const Icon = industry.icon
            return (
              <motion.button
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="flex items-center gap-2 px-6 py-3 border border-gray-700 rounded-full hover:border-[#4F8EF7] hover:bg-[#4F8EF7]/10 transition-all"
                whileHover={{ scale: 1.05 }}
              >
                <Icon className="w-5 h-5 text-[#4F8EF7]" />
                <span
                  className="font-medium text-sm"
                  style={{ fontFamily: 'var(--font-dm-sans)' }}
                >
                  {industry.name}
                </span>
              </motion.button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function CTASection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section
      ref={ref}
      id="contact"
      className="py-20 px-6 border-b border-gray-800 relative overflow-hidden"
    >
      {/* Animated gradient mesh */}
      <div className="absolute inset-0 opacity-10">
        <motion.div
          className="absolute w-96 h-96 bg-gradient-to-r from-[#4F8EF7] to-cyan-500 rounded-full blur-3xl"
          animate={{ y: [0, 50, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
          style={{ top: '10%', right: '20%' }}
        />
      </div>

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-6"
          style={{ fontFamily: 'var(--font-syne)' }}
        >
          Ready to build something that lasts?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-gray-300 mb-12 text-lg"
          style={{ fontFamily: 'var(--font-dm-sans)' }}
        >
          Tell us what you're working on. We'll tell you how to build it right.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <input
            type="email"
            placeholder="your@email.com"
            className="px-6 py-3 bg-white/10 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#4F8EF7] transition-colors"
            style={{ fontFamily: 'var(--font-dm-sans)' }}
          />
          <motion.button
            className="px-8 py-3 bg-[#4F8EF7] text-white rounded-lg font-medium transition-all whitespace-nowrap"
            whileHover={{ scale: 1.05, backgroundColor: '#3B6FD4' }}
            whileTap={{ scale: 0.95 }}
          >
            Get in Touch
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="py-16 px-6 border-t border-gray-800 relative overflow-hidden">
      {/* Subtle background gradient */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, #4F8EF7 0%, transparent 50%)`,
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Logo & Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-lg font-bold mb-2" style={{ fontFamily: 'var(--font-syne)' }}>
              INFYNIX
            </h3>
            <p className="text-gray-400 text-sm" style={{ fontFamily: 'var(--font-dm-sans)' }}>
              We build the systems that run your business.
            </p>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="font-semibold mb-4">Services</h4>
            <div className="space-y-2 text-sm text-gray-400">
              {['Product Dev', 'Custom Software', 'Architecture', 'Platform Dev'].map(
                (item, i) => (
                  <motion.a
                    key={item}
                    href="#"
                    className="hover:text-[#4F8EF7] transition-colors inline-block"
                    whileHover={{ x: 4 }}
                  >
                    {item}
                  </motion.a>
                )
              )}
            </div>
          </motion.div>

          {/* Company */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="font-semibold mb-4">Company</h4>
            <div className="space-y-2 text-sm text-gray-400">
              {['About', 'Blog', 'Careers', 'Contact'].map((item) => (
                <motion.a
                  key={item}
                  href="#"
                  className="hover:text-[#4F8EF7] transition-colors inline-block"
                  whileHover={{ x: 4 }}
                >
                  {item}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="font-semibold mb-4">Connect</h4>
            <div className="space-y-2 text-sm text-gray-400">
              {['GitHub', 'LinkedIn', 'Twitter'].map((item) => (
                <motion.a
                  key={item}
                  href="#"
                  className="hover:text-[#4F8EF7] transition-colors inline-block"
                  whileHover={{ x: 4, scale: 1.05 }}
                >
                  {item}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 pt-8 flex items-center justify-between">
          <p className="text-gray-500 text-sm">
            © 2024 Infynix. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm">
            Built by <span className="text-[#4F8EF7]">Infynix</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
