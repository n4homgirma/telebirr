'use client'

import { useState, useCallback, useEffect, useRef } from 'react'
import { motion, AnimatePresence, LayoutGroup, useMotionValue, useAnimationFrame } from 'framer-motion'

const SECTIONS = [
  {
    title: 'Overview',
    subtitle: 'What is Telebirr?',
    paragraphs: [
      'Telebirr is Ethio Telecom\'s mobile money service, launched in May 2021. Within two years it became Ethiopia\'s largest fintech platform with over 40 million registered users, transforming how Ethiopians send money, pay bills, and access financial services.',
      'Despite rapid adoption, the app faced significant usability challenges that hindered deeper engagement — particularly among first-time smartphone users and people in rural areas with limited digital literacy.',
    ],
    bullets: [
      '40M+ registered users across Ethiopia',
      'Available in Amharic, Oromiffa, Tigrinya & English',
      'Core services: transfers, bill pay, merchant payments',
      'Launched by Ethio Telecom in May 2021',
    ],
  },
  {
    title: 'Problem Statement',
    subtitle: 'The Challenge',
    paragraphs: [
      'Despite impressive user numbers, Telebirr\'s existing interface presented severe friction. New users struggled to complete basic transactions, with a task-completion rate under 60% for first-time money transfers observed in early usability studies.',
      'The app was built for a rapid launch rather than usability, resulting in inconsistent navigation patterns, unclear error messages, and a transfer flow that required up to 9 steps for a simple transaction.',
    ],
    bullets: [
      '<60% first-time task-completion rate',
      'Average of 9 steps for a simple transfer',
      'High inbound volume to customer support',
      'Poor accessibility for low-literacy users',
    ],
  },
  {
    title: 'Research & Discovery',
    subtitle: 'Understanding Users',
    paragraphs: [
      'We conducted 24 in-depth user interviews across Addis Ababa, Bahir Dar, and rural Oromia. Participants ranged from urban professionals to smallholder farmers, reflecting Telebirr\'s diverse user base.',
      'Contextual inquiry sessions revealed that most users relied on verbal instructions from family or agents to complete their first transactions — highlighting the need for clearer in-app guidance and progressive onboarding.',
    ],
    bullets: [
      '24 user interviews across 3 regions',
      'Contextual inquiry at agent shops',
      '3 competitive benchmarking sessions',
      '200+ survey responses analyzed',
    ],
  },
  {
    title: 'User Personas',
    subtitle: 'Who We Designed For',
    paragraphs: [
      'Our research surfaced three distinct archetypes. The "Urban Professional" uses Telebirr daily for bill payments and merchant transactions. The "Rural Sender" sends money home monthly from the city — often in poor network conditions.',
      'The third persona, the "Agent-Assisted User," lacks confidence navigating the app alone and depends on Telebirr agents. This group represented 38% of active users and became our primary design focus.',
    ],
    bullets: [
      'Urban Professional: daily convenience transactions',
      'Rural Sender: monthly remittance use case',
      'Agent-Assisted: low digital confidence',
      'Small Merchant: QR payment receiver',
    ],
  },
  {
    title: 'Information Architecture',
    subtitle: 'Organizing the Experience',
    paragraphs: [
      'Card sorting with 32 participants revealed users grouped features by context — sending vs. receiving vs. paying — rather than the existing categorization by service type. This fundamentally reshaped our navigation model.',
      'The revised IA reduced main navigation from 7 tabs to 4, eliminated 3 nested menu levels for common tasks, and surfaced the top 5 actions directly on the home screen.',
    ],
    bullets: [
      'Card sorting with 32 participants',
      'Navigation reduced from 7 tabs to 4',
      'Home screen shows top 5 personalized actions',
      'Transfer flow reduced from 9 steps to 4',
    ],
  },
  {
    title: 'Wireframes',
    subtitle: 'Sketching Solutions',
    paragraphs: [
      'Over three design sprints we generated 120+ wireframe screens spanning core transaction flows. Lo-fi paper prototypes were tested with 8 users before moving to digital, allowing us to fail fast on structural ideas.',
      'Key explorations included a simplified transfer flow, a new home screen with contextual shortcuts, and an improved onboarding sequence that reduced setup time from 8 minutes to under 3.',
    ],
    bullets: [
      '120+ wireframe screens across 3 sprints',
      'Paper prototyping before digital refinement',
      'Onboarding reduced from 8 min to under 3 min',
      '5 major interaction patterns explored',
    ],
  },
  {
    title: 'Design System',
    subtitle: 'Visual Language & Tokens',
    paragraphs: [
      'We established a design system built on Ethio Telecom\'s brand green, extended with a full semantic color palette, type scale, and component library. All components meet WCAG 2.1 AA accessibility standards.',
      'The system includes 80+ reusable components, a comprehensive icon set optimized for Amharic-friendly sizing, and a motion system that provides clear, reassuring feedback for every financial transaction.',
    ],
    bullets: [
      '80+ reusable components in Figma',
      'WCAG 2.1 AA accessibility compliance',
      'Dual-script: Amharic & Latin typography',
      'Haptic + visual feedback patterns for transactions',
    ],
  },
  {
    title: 'Key Features',
    subtitle: 'Core Interactions',
    paragraphs: [
      'The redesigned transfer flow distills a money transfer to four steps: select recipient, enter amount, review, confirm. A persistent recent-contacts strip surfaces the most common recipients on the home screen, removing navigation for repeat transfers.',
      'A new "Quick Actions" bar provides one-tap access to the five most frequent tasks per user, personalized on transaction history and refreshed weekly.',
    ],
    bullets: [
      '4-step transfer flow, down from 9',
      'Personalized Quick Actions bar',
      'Recent contacts surfaced on home screen',
      'Inline Amharic keyboard integration',
    ],
  },
  {
    title: 'Prototyping',
    subtitle: 'Building the Vision',
    paragraphs: [
      'High-fidelity prototypes were built in Figma with full interaction flows for 6 core journeys, including realistic animations, error states, and success confirmations to replicate the feel of a live transaction.',
      'The prototype was deployed to 50 beta users via TestFlight for two weeks of real-world validation, gathering 340 interaction events and 28 structured feedback sessions.',
    ],
    bullets: [
      '6 core journeys fully prototyped in Figma',
      'Deployed to 50 beta users for 2 weeks',
      '340 interaction events captured',
      'Full error + success state coverage',
    ],
  },
  {
    title: 'Usability Testing',
    subtitle: 'Validating the Design',
    paragraphs: [
      'Two rounds of moderated usability testing with 12 participants each validated the redesigned flows against the original app. Primary metrics were task-completion rate, time-on-task, and error frequency.',
      'Round two, conducted after incorporating feedback from round one, showed the new design outperforming the original across all three metrics — with the largest gains among the agent-assisted user segment.',
    ],
    bullets: [
      '24 participants across 2 test rounds',
      'Task completion rate improved to 91%',
      'Time-on-task reduced by 44%',
      'Error frequency down 67%',
    ],
  },
  {
    title: 'Results & Impact',
    subtitle: 'What We Achieved',
    paragraphs: [
      'Following a phased rollout to 2 million users, the redesigned app achieved a 91% first-time task-completion rate — up from 58%. Daily active users grew 34% in the first 90 days, and the customer support contact rate dropped by 41%.',
      'Amharic-first typography and simplified flows also opened Telebirr to users who had previously relied entirely on agents, contributing to a 22% increase in fully self-service transactions.',
    ],
    bullets: [
      'Task completion rate: 58% → 91%',
      '+34% daily active users in 90 days',
      '−41% customer support contacts',
      '+22% self-service transactions',
    ],
  },
  {
    title: 'Thank You',
    subtitle: 'Open for Cool Projects',
    paragraphs: [
      'Thank you for taking the time to explore this case study. Telebirr represents the kind of challenge I find most meaningful — designing at scale, for users with real constraints, with measurable real-world impact.',
      'I\'m currently open to new opportunities in product design, UX strategy, and design systems. If you\'re working on something that matters, I\'d love to hear from you.',
    ],
    bullets: [
      'n4homgirma@gmail.com',
      'linkedin.com/in/nahomgirma',
      'Available for full-time & freelance work',
      'Based in Addis Ababa — open to remote',
    ],
  },
]

const contentVariants = {
  enter: (dir: number) => ({ opacity: 0, y: dir >= 0 ? 70 : -70 }),
  center: { opacity: 1, y: 0 },
  exit: (dir: number) => ({ opacity: 0, y: dir >= 0 ? -70 : 70 }),
}

// ─── Floating Cards ──────────────────────────────────────────────────────────

const CW = 148
const CH = 260
const CGAP = 14
const ITEM_H = CH + CGAP
const PER_COL = 4
const HALF = ITEM_H * PER_COL

const CARD_DATA = [
  { id: 'home',    col: 1, label: 'Home Screen',    detail: 'The redesigned home surfaces the 5 most-used actions in a personalized Quick Actions bar, cutting average time-to-first-tap by 44%.' },
  { id: 'send',    col: 1, label: 'Send Money',     detail: 'A 4-step transfer flow replaces the original 9-step process. Inline validation and smart defaults reduce errors by 67%.' },
  { id: 'history', col: 1, label: 'Transactions',   detail: 'History grouped by date and category. Any transaction reachable in under 3 taps, down from an average of 9.' },
  { id: 'qr',      col: 1, label: 'QR Payment',     detail: 'One-tap QR scan with merchant preview before confirming. End-to-end payment time dropped from 45 seconds to 12.' },
  { id: 'bills',   col: 2, label: 'Bill Payments',  detail: 'Camera-based bill detection auto-populates all fields. 78% of users completed their first bill payment without assistance.' },
  { id: 'profile', col: 2, label: 'User Profile',   detail: 'Consolidated settings with granular notification controls. Biometric auth setup reduced to under 60 seconds.' },
  { id: 'airtime', col: 2, label: 'Airtime',        detail: 'Recharge any Ethiopian SIM in 2 taps. Recent top-ups pre-fill so returning users complete in under 10 seconds.' },
  { id: 'savings', col: 2, label: 'Savings',        detail: 'Goal-based savings with visual progress tracking. Users with active goals show 3× higher monthly engagement.' },
]

const COL1 = CARD_DATA.filter(c => c.col === 1)
const COL2 = CARD_DATA.filter(c => c.col === 2)

interface SelectedCard {
  key: string
  rect: DOMRect
  data: typeof CARD_DATA[0]
  tx: number
  ty: number
  ew: number
  eh: number
}

function FloatingCards({ isDark, t }: { isDark: boolean; t: { bg: string; [k: string]: unknown } }) {
  const [hovered, setHovered] = useState<string | null>(null)
  const [selected, setSelected] = useState<SelectedCard | null>(null)
  const isPaused = useRef(false)
  const y1 = useMotionValue(0)
  const y2 = useMotionValue(-HALF / 2)

  useEffect(() => {
    isPaused.current = hovered !== null || selected !== null
  }, [hovered, selected])

  useEffect(() => {
    if (!selected) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setSelected(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selected])

  useAnimationFrame((_, delta) => {
    if (isPaused.current) return
    const SPD = 28
    let v1 = y1.get() - (delta * SPD) / 1000
    if (v1 <= -HALF) v1 += HALF
    y1.set(v1)
    let v2 = y2.get() + (delta * SPD) / 1000
    if (v2 >= 0) v2 -= HALF
    y2.set(v2)
  })

  const cardBg     = isDark ? 'rgba(255,255,255,0.055)' : '#eae8e2'
  const cardBorder = isDark ? 'rgba(255,255,255,0.09)'  : 'rgba(0,0,0,0.07)'
  const labelClr   = isDark ? 'rgba(255,255,255,0.3)'   : 'rgba(0,0,0,0.28)'
  const hoverClr   = isDark ? 'rgba(255,255,255,0.85)'  : 'rgba(0,0,0,0.65)'

  const handleClick = (e: React.MouseEvent<HTMLDivElement>, key: string, data: typeof CARD_DATA[0]) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const eh = Math.round(window.innerHeight * 0.86)
    const ew = Math.round(eh * (CW / CH))
    const tx = Math.round(window.innerWidth / 2 - ew / 2 - 160)
    const ty = Math.round(window.innerHeight / 2 - eh / 2)
    setSelected({ key, rect, data, tx, ty, ew, eh })
  }

  const renderCard = (card: typeof CARD_DATA[0], col: 'c1' | 'c2', fullIdx: number) => {
    const key   = `${col}-${fullIdx % PER_COL}`
    const isHov = hovered === key
    const anySel = selected !== null

    return (
      <div key={`${col}-${fullIdx}`} style={{ marginBottom: CGAP, flexShrink: 0, width: CW, height: CH }}>
        <motion.div
          onMouseEnter={() => setHovered(key)}
          onMouseLeave={() => setHovered(null)}
          onClick={e => handleClick(e, key, card)}
          animate={{ opacity: anySel ? 0.05 : isHov ? 1 : 0.36, scale: isHov ? 1.04 : 1 }}
          transition={{ duration: 0.22 }}
          style={{
            width: '100%', height: '100%',
            borderRadius: 18,
            background: cardBg,
            border: `1px solid ${cardBorder}`,
            cursor: 'pointer',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <span style={{ position: 'absolute', top: 14, left: 14, fontSize: '0.58rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: labelClr }}>
            {card.label}
          </span>
          <AnimatePresence>
            {isHov && (
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.14 }}
                style={{ position: 'absolute', inset: 0, background: isDark ? 'rgba(0,0,0,0.22)' : 'rgba(255,255,255,0.45)', display: 'flex', alignItems: 'flex-end', padding: '12px 14px' }}
              >
                <span style={{ fontSize: '0.56rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: hoverClr }}>see</span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    )
  }

  const col1Items = [...COL1, ...COL1]
  const col2Items = [...COL2, ...COL2]

  return (
    <>
      <div style={{ position: 'absolute', top: 0, bottom: 0, left: '50%', right: 296, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 14, zIndex: 3, pointerEvents: 'none' }}>
        <div style={{ width: CW + 16, height: CH * 2.6, pointerEvents: 'auto', flexShrink: 0, overflow: 'hidden', maskImage: 'linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)', padding: '0 8px', boxSizing: 'border-box' }}>
          <motion.div style={{ y: y1, display: 'flex', flexDirection: 'column' }}>
            {col1Items.map((card, i) => renderCard(card, 'c1', i))}
          </motion.div>
        </div>
        <div style={{ width: CW + 16, height: CH * 2.6, pointerEvents: 'auto', flexShrink: 0, overflow: 'hidden', maskImage: 'linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)', padding: '0 8px', boxSizing: 'border-box' }}>
          <motion.div style={{ y: y2, display: 'flex', flexDirection: 'column' }}>
            {col2Items.map((card, i) => renderCard(card, 'c2', i))}
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setSelected(null)}
              style={{ position: 'fixed', inset: 0, zIndex: 60, background: isDark ? 'rgba(0,0,0,0.7)' : 'rgba(180,180,180,0.35)', backdropFilter: 'blur(6px)', cursor: 'default' }}
            />
            <motion.div
              initial={{ left: selected.rect.left, top: selected.rect.top, width: CW, height: CH, borderRadius: 18 }}
              animate={{ left: selected.tx, top: selected.ty, width: selected.ew, height: selected.eh, borderRadius: 24 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ type: 'spring', stiffness: 290, damping: 28 }}
              onClick={() => setSelected(null)}
              style={{ position: 'fixed', zIndex: 62, background: cardBg, border: `1px solid ${cardBorder}`, cursor: 'pointer', overflow: 'hidden' }}
            >
              <span style={{ position: 'absolute', top: 20, left: 20, fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: labelClr }}>{selected.data.label}</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 60 }}
              transition={{ delay: 0.22, duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
              style={{ position: 'fixed', left: selected.tx + selected.ew + 48, top: selected.ty, width: 260, height: selected.eh, zIndex: 62, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
            >
              <p style={{ fontSize: '0.56rem', letterSpacing: '0.32em', textTransform: 'uppercase', color: '#8CC53F', margin: '0 0 14px' }}>{selected.data.label}</p>
              <p style={{ fontSize: '0.95rem', lineHeight: 1.78, color: isDark ? 'rgba(255,255,255,0.65)' : 'rgba(0,0,0,0.58)', margin: '0 0 28px' }}>{selected.data.detail}</p>
              <span style={{ fontSize: '0.56rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: isDark ? 'rgba(255,255,255,0.22)' : 'rgba(0,0,0,0.22)' }}>press esc to exit</span>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

// ─────────────────────────────────────────────────────────────────────────────

const DARK = {
  bg: '#0d1117',
  title: '#ffffff',
  subtitle: '#4b5563',
  body: '#6b7280',
  bulletText: '#4b5563',
  bulletDot: '#21262d',
  bulletBorder: '#161b22',
  navBullet: '#ffffff',
  navActiveLabel: '#ffffff',
  navInactiveLabel: '#2d333b',
  navActiveNum: '#3d4450',
  navInactiveNum: '#1e2329',
  footer: '#5c5c5c',
  toggleTrack: '#21262d',
  toggleThumb: '#4b5563',
  blobOpacity1: 0.10,
  blobOpacity2: 0.07,
  blobOpacity3: 0.08,
}

const LIGHT = {
  bg: '#f5f4f0',
  title: '#111111',
  subtitle: '#aaaaaa',
  body: '#888888',
  bulletText: '#999999',
  bulletDot: '#d8d8d8',
  bulletBorder: '#ebebeb',
  navBullet: '#111111',
  navActiveLabel: '#111111',
  navInactiveLabel: '#d0d0d0',
  navActiveNum: '#aaaaaa',
  navInactiveNum: '#dddddd',
  footer: '#c8c8c4',
  toggleTrack: '#e0e0dc',
  toggleThumb: '#ffffff',
  blobOpacity1: 0.22,
  blobOpacity2: 0.16,
  blobOpacity3: 0.18,
}

// ─── Intro overlay ────────────────────────────────────────────────────────────
// Always mounted; slides y: 0% (visible) ↔ -100% (above viewport, revealing sections)

function IntroPage({ isDark, t, visible }: { isDark: boolean; t: typeof DARK; visible: boolean }) {
  return (
    <motion.div
      initial={false}
      animate={{ y: visible ? '0%' : '-100%' }}
      transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
      style={{
        position: 'fixed', inset: 0, zIndex: 10,
        background: t.bg,
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        padding: '64px 80px 90px',
        fontFamily: 'var(--font-geist-sans), system-ui, sans-serif',
        transition: 'background 0.35s ease',
        pointerEvents: visible ? 'auto' : 'none',
      }}
    >
      <div style={{ width: '100%', maxWidth: 960, marginBottom: 28, flexShrink: 0 }}>
        <p style={{ fontSize: '0.6rem', letterSpacing: '0.32em', textTransform: 'uppercase', color: '#8CC53F', margin: '0 0 14px' }}>
          UX / UI Case Study
        </p>
        <h1 style={{
          fontSize: 'clamp(2.8rem, 5.5vw, 4.5rem)',
          fontWeight: 300,
          color: t.title,
          margin: '0 0 20px',
          letterSpacing: '-0.028em',
          lineHeight: 1.05,
          transition: 'color 0.35s ease',
        }}>
          telebirr
        </h1>
        <p style={{ color: t.body, fontSize: '0.92rem', lineHeight: 1.8, margin: '0 0 8px', maxWidth: 580, transition: 'color 0.35s ease' }}>
          Ethio Telecom's mobile money service, launched in May 2021 with 40+ million users across Ethiopia.
        </p>
        <p style={{ color: t.body, fontSize: '0.92rem', lineHeight: 1.8, margin: 0, maxWidth: 580, transition: 'color 0.35s ease' }}>
          A full end-to-end redesign covering user research, IA, wireframes, design system, and validated high-fidelity prototypes.
        </p>
      </div>

      {/* Video — replace inner content with <video> or <iframe> */}
      <div style={{
        width: '100%', maxWidth: 960,
        flex: 1, minHeight: 0,
        borderRadius: 18,
        overflow: 'hidden',
        background: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.04)',
        border: `1px solid ${isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.07)'}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <span style={{ fontSize: '0.58rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)' }}>
          video
        </span>
      </div>

      <motion.div
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ flexShrink: 0, marginTop: 24, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}
      >
        <span style={{ fontSize: '0.62rem', letterSpacing: '0.28em', textTransform: 'uppercase', color: t.footer, transition: 'color 0.35s ease' }}>
          scroll to explore
        </span>
        <span style={{ color: t.footer, fontSize: '0.7rem', lineHeight: 1, transition: 'color 0.35s ease' }}>↓</span>
      </motion.div>
    </motion.div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────

export default function SectionViewer() {
  const [current, setCurrent] = useState(0)
  const [dir, setDir] = useState(1)
  const [isDark, setIsDark] = useState(true)
  const [showIntro, setShowIntro] = useState(true)
  const currentRef = useRef(current)
  const showIntroRef = useRef(true)

  const phase = useRef<'idle' | 'navigating'>('idle')
  const accumulated = useRef(0)
  const prevAbsDelta = useRef(0)
  const coolTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  const navigate = useCallback(
    (next: number) => {
      if (next === current || next < 0 || next >= SECTIONS.length) return
      setDir(next > current ? 1 : -1)
      setCurrent(next)
    },
    [current],
  )

  useEffect(() => { currentRef.current = current }, [current])
  useEffect(() => { showIntroRef.current = showIntro }, [showIntro])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (showIntroRef.current) {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
          if (phase.current !== 'navigating') {
            phase.current = 'navigating'
            setShowIntro(false)
            setTimeout(() => { phase.current = 'idle' }, 800)
          }
        }
        return
      }
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') navigate(current + 1)
      if (e.key === 'ArrowUp'   || e.key === 'ArrowLeft')  navigate(current - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [navigate, current])

  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      e.preventDefault()

      const absD = Math.abs(e.deltaY)
      // Shrinking delta below 50px = trackpad momentum decay → weight 8%
      // Growing/stable delta OR any large discrete event (mouse wheel) → full weight
      const isMomentum = absD <= 50 && absD < prevAbsDelta.current * 0.88
      const weight = isMomentum ? 0.08 : 1
      prevAbsDelta.current = absD

      if (showIntroRef.current) {
        if (phase.current === 'navigating') return
        accumulated.current += e.deltaY * weight
        if (accumulated.current >= 60) {
          accumulated.current = 0
          prevAbsDelta.current = Infinity
          phase.current = 'navigating'
          setShowIntro(false)
          setTimeout(() => { phase.current = 'idle' }, 800)
        }
        return
      }

      if (phase.current !== 'idle') return

      accumulated.current += e.deltaY * weight
      if (Math.abs(accumulated.current) >= 60) {
        const d = accumulated.current > 0 ? 1 : -1
        accumulated.current = 0
        prevAbsDelta.current = Infinity
        phase.current = 'navigating'
        navigate(currentRef.current + d)
      }
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    return () => window.removeEventListener('wheel', onWheel)
  }, [navigate])

  const t = isDark ? DARK : LIGHT
  const section = SECTIONS[current]

  const footerStyle: React.CSSProperties = {
    fontSize: '0.7rem',
    color: t.footer,
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
    transition: 'color 0.35s ease',
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: t.bg,
        position: 'relative',
        overflow: 'hidden',
        fontFamily: 'var(--font-geist-sans), system-ui, sans-serif',
        transition: 'background 0.35s ease',
      }}
    >
      {/* ── Background blobs ── */}
      <motion.div
        aria-hidden
        style={{
          position: 'absolute', width: 750, height: 750, borderRadius: '50%',
          background: 'radial-gradient(circle at center, #8CC53F 0%, #6A8D3C 45%, transparent 75%)',
          filter: 'blur(140px)', opacity: t.blobOpacity1, pointerEvents: 'none',
          top: '-15%', left: '20%', transition: 'opacity 0.35s ease',
        }}
        animate={{ x: ['0%','3%','-2%','2%','0%'], y: ['0%','4%','2%','-3%','0%'], scale: [1,1.03,0.98,1.02,1] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden
        style={{
          position: 'absolute', width: 480, height: 480, borderRadius: '50%',
          background: 'radial-gradient(circle at center, #6A8D3C 0%, #8CC53F 40%, transparent 72%)',
          filter: 'blur(110px)', opacity: t.blobOpacity2, pointerEvents: 'none',
          bottom: '-10%', right: '15%', transition: 'opacity 0.35s ease',
        }}
        animate={{ x: ['0%','-3%','2%','-2%','0%'], y: ['0%','-3%','4%','2%','0%'], scale: [1,0.97,1.02,0.99,1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
      />
      <motion.div
        aria-hidden
        style={{
          position: 'absolute', width: 560, height: 560, borderRadius: '50%',
          background: 'radial-gradient(circle at center, #0072BC 0%, #005a96 40%, transparent 72%)',
          filter: 'blur(130px)', opacity: t.blobOpacity3, pointerEvents: 'none',
          bottom: '10%', left: '-8%', transition: 'opacity 0.35s ease',
        }}
        animate={{ x: ['0%','2%','-3%','1%','0%'], y: ['0%','-4%','2%','3%','0%'], scale: [1,1.02,0.97,1.01,1] }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut', delay: 7 }}
      />

      {/* ── Main content (always rendered beneath intro overlay) ── */}
      <AnimatePresence mode="sync" custom={dir}>
        <motion.div
          key={current}
          custom={dir}
          variants={contentVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          onAnimationComplete={(definition) => {
            if (definition !== 'center' || phase.current !== 'navigating') return
            accumulated.current = 0
            prevAbsDelta.current = Infinity  // next event always treated as momentum
            coolTimer.current = setTimeout(() => { phase.current = 'idle' }, 80)
          }}
          style={{
            position: 'absolute',
            top: 0, left: 0, right: 300, bottom: 0,
            padding: '100px 60px 80px 120px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-start',
          }}
        >
          <h1
            style={{
              fontSize: 'clamp(3rem, 5.5vw, 5.25rem)',
              fontWeight: 300,
              color: t.title,
              lineHeight: 1.05,
              letterSpacing: '-0.025em',
              margin: 0,
              marginBottom: '0.6rem',
              transition: 'color 0.35s ease',
            }}
          >
            {section.title}
          </h1>

          <p
            style={{
              fontSize: '1.15rem',
              color: t.subtitle,
              margin: 0,
              marginBottom: '3.5rem',
              fontWeight: 400,
              transition: 'color 0.35s ease',
            }}
          >
            {section.subtitle}
          </p>

          <div style={{ maxWidth: 560 }}>
            {section.paragraphs.map((p, i) => (
              <p
                key={i}
                style={{
                  color: t.body,
                  lineHeight: 1.85,
                  fontSize: '0.925rem',
                  margin: i < section.paragraphs.length - 1 ? '0 0 1.5rem' : '0 0 2.5rem',
                  transition: 'color 0.35s ease',
                }}
              >
                {p}
              </p>
            ))}

            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {section.bullets.map((b, i) => (
                <li
                  key={i}
                  style={{
                    color: t.bulletText,
                    padding: '0.55rem 0',
                    paddingLeft: '1.4rem',
                    fontSize: '0.875rem',
                    lineHeight: 1.6,
                    position: 'relative',
                    borderBottom: i < section.bullets.length - 1 ? `1px solid ${t.bulletBorder}` : 'none',
                    transition: 'color 0.35s ease, border-color 0.35s ease',
                  }}
                >
                  <span
                    style={{
                      position: 'absolute', left: 0, top: '0.6rem',
                      color: t.bulletDot, fontSize: '1rem',
                      transition: 'color 0.35s ease',
                    }}
                  >
                    •
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </AnimatePresence>

      <FloatingCards isDark={isDark} t={t} />

      {/* ── Right nav ── */}
      <motion.nav
        animate={{ opacity: showIntro ? 0 : 1 }}
        transition={{ duration: 0.25 }}
        style={{
          position: 'fixed',
          right: 56,
          top: '43%',
          transform: 'translateY(-50%)',
          display: 'flex',
          flexDirection: 'column',
          gap: 0,
          width: 220,
          zIndex: 20,
          pointerEvents: showIntro ? 'none' : 'auto',
        }}
      >
        {/* Home button — slides intro back down */}
        <button
          onClick={() => {
            accumulated.current = 0
            phase.current = 'idle'
            setShowIntro(true)
          }}
          aria-label="Back to intro"
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            padding: '4px 0 6px',
            display: 'flex', alignItems: 'center', gap: 10,
            textAlign: 'left', width: '100%',
          }}
        >
          <span style={{ width: 16, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <motion.svg
              width="11" height="11" viewBox="0 0 11 11" fill="none"
              animate={{ color: showIntro ? t.navActiveLabel : t.navInactiveLabel }}
              transition={{ duration: 0.2 }}
              style={{ color: showIntro ? t.navActiveLabel : t.navInactiveLabel }}
            >
              <path d="M5.5 1L1 4.5V10h3V7h3v3h3V4.5L5.5 1Z" fill="currentColor" />
            </motion.svg>
          </span>
          <motion.span
            animate={{ color: showIntro ? t.navActiveNum : t.navInactiveNum }}
            transition={{ duration: 0.2 }}
            style={{ fontSize: '0.7rem', letterSpacing: '0.05em', flexShrink: 0, width: 22, fontVariantNumeric: 'tabular-nums' }}
          />
          <motion.span
            animate={{ color: showIntro ? t.navActiveLabel : t.navInactiveLabel }}
            transition={{ duration: 0.2 }}
            style={{ fontSize: showIntro ? '0.9rem' : '0.83rem', fontWeight: showIntro ? 500 : 400, letterSpacing: '0.01em', transition: 'font-size 0.2s ease' }}
          >
            Intro
          </motion.span>
        </button>

        <LayoutGroup>
          {SECTIONS.map((s, i) => {
            const isActive = !showIntro && i === current
            const num = String(i + 1).padStart(2, '0')
            return (
              <button
                key={i}
                onClick={() => { setShowIntro(false); navigate(i) }}
                style={{
                  background: 'none', border: 'none', padding: '6px 0',
                  display: 'flex', alignItems: 'center', gap: 10,
                  cursor: 'pointer', textAlign: 'left', width: '100%',
                }}
              >
                <span style={{ width: 16, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {isActive && (
                    <motion.span
                      layoutId="nav-bullet"
                      style={{ display: 'block', color: t.navBullet, fontSize: '0.9rem', lineHeight: 1 }}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    >
                      •
                    </motion.span>
                  )}
                </span>

                <motion.span
                  animate={{ color: isActive ? t.navActiveNum : t.navInactiveNum }}
                  transition={{ duration: 0.2 }}
                  style={{ fontSize: '0.7rem', fontVariantNumeric: 'tabular-nums', letterSpacing: '0.05em', flexShrink: 0, width: 22 }}
                >
                  {num}
                </motion.span>

                <motion.span
                  animate={{ color: isActive ? t.navActiveLabel : t.navInactiveLabel }}
                  transition={{ duration: 0.2 }}
                  style={{ fontSize: isActive ? '0.9rem' : '0.83rem', fontWeight: isActive ? 500 : 400, letterSpacing: '0.01em', transition: 'font-size 0.2s ease', whiteSpace: 'nowrap' }}
                >
                  {s.title}
                </motion.span>
              </button>
            )
          })}
        </LayoutGroup>
      </motion.nav>

      {/* ── Intro overlay (curtain) ── */}
      <IntroPage visible={showIntro} isDark={isDark} t={t} />

      {/* ── Footer ── */}
      <div
        style={{
          position: 'fixed', bottom: 36, left: 0, right: 0, zIndex: 20,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16,
        }}
      >
        <span style={footerStyle}>telebirr case study</span>

        <button
          onClick={() => setIsDark(d => !d)}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          style={{
            width: 34, height: 18, borderRadius: 9,
            background: t.toggleTrack, border: 'none', cursor: 'pointer',
            position: 'relative', padding: 0, flexShrink: 0,
            transition: 'background 0.35s ease',
          }}
        >
          <motion.div
            animate={{ x: isDark ? 2 : 16 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            style={{
              position: 'absolute', top: 2, left: 0,
              width: 14, height: 14, borderRadius: '50%',
              background: t.toggleThumb, boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
            }}
          />
        </button>

        <span style={footerStyle}>Nahom Girma 2026</span>
      </div>
    </div>
  )
}
