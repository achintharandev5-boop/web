import { Reveal } from './ui'
import { useRef, useState } from 'react'
import { CheckCircle2, Crosshair, Inbox, MessageCircle } from 'lucide-react'
import { motion, type MotionStyle, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react'
import { stages } from '../data/content'

const icons = [Inbox, MessageCircle, Crosshair, CheckCircle2]

export function ProcessTimeline() {
  const timeline = useRef<HTMLDivElement>(null)
  const [selected, setSelected] = useState(0)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: timeline, offset: ['start 0.78', 'end 0.36'] })

  useMotionValueEvent(scrollYProgress, 'change', progress => {
    setSelected(Math.round(progress * (stages.length - 1)))
  })

  return <div className="timeline" ref={timeline}>
    <div className="timeline-line" aria-hidden="true">
      <motion.span style={{ '--progress': reduce ? 1 : scrollYProgress } as MotionStyle} />
    </div>
    <ol>{stages.map(([title, body], index) => {
      const Icon = icons[index]
      return <li key={title} data-active={reduce || selected === index} data-reached={reduce || selected >= index}>
        <Reveal className="stage-card" delay={index * .07}>
          <span className="stage-icon"><Icon size={22} aria-hidden="true" /></span>
          <h3><span>0{index + 1}</span> {title}</h3>
          <p>{body}</p>
        </Reveal>
      </li>
    })}</ol>
  </div>
}
