import { Button } from './Button'
import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { AudioLines, Bot, Handshake, PhoneOutgoing, Presentation, Search, CircleCheck, Database, Inbox, MessageSquareText, Target, Users, Workflow } from 'lucide-react'
import { outsourcing, type PlanId } from '../data/content'

const salesFlow = [
  ['Capture', Inbox], ['Engage', Bot], ['Qualify', Database], ['Follow-up', MessageSquareText],
] as const
const inboundFlow = [
  ['Incoming enquiry', Inbox], ['Sales specialist', Users], ['Qualification', Target],
  ['Follow-up', MessageSquareText], ['Conversion', CircleCheck],
] as const
const outboundFlow = [
  ['Research', Search], ['Target', Target], ['Outreach', PhoneOutgoing],
  ['Present', Presentation], ['Close', Handshake],
] as const
const outboundDetails = [
  'Define your ideal customer profile.',
  'Find companies and decision-makers.',
  'Reach out by phone, email and WhatsApp.',
  'Show prospects how your offer fits their needs.',
  'Follow up, negotiate and close the deal.',
]
const flows = { 'sales-engine': salesFlow, outsourcing: inboundFlow, outbound: outboundFlow }
const inboundDetails = [0, 1, 3, 6, 7] as const
const samples = [
  { label: 'New', status: 'Enquiry captured', followUp: 'Continue the enquiry', message: 'Can you share more about your services?', reply: 'Of course. What would you like to explore?', activity: [2, 4, 3, 5, 4, 6, 7, 6] },
  { label: 'Qualified', status: 'Requirements recorded', followUp: 'Share the relevant service details', message: 'We’re looking for inbound sales support.', reply: 'How are you handling enquiries today?', activity: [2, 3, 3, 5, 5, 6, 7, 8] },
  { label: 'Follow-up', status: 'Follow-up scheduled', followUp: 'Check in next week', message: 'Could we discuss this next week?', reply: 'I’ll make a note to follow up next week.', activity: [3, 4, 4, 5, 6, 7, 6, 8] },
] as const

export function SolutionPreview({ plan }: { plan: PlanId }) {
  const sequence = flows[plan]
  return <ol className="solution-steps" aria-label="Sales workflow">
    {sequence.map(([label, Icon], index) => <li key={label}>
      <span aria-hidden="true">{index + 1}<Icon size={19} /></span>
      {label}
    </li>)}
  </ol>
}

export function Dashboard() {
  const [selected, setSelected] = useState(0)
  const reduce = useReducedMotion()
  const sample = samples[selected]

  return <figure className="dashboard">
    <figcaption><Workflow size={19} aria-hidden="true" /> Sales Engine <span>Illustrative sample data</span></figcaption>
    <div className="dashboard-body">
      <div className="pipeline">
        <h3>Lead pipeline</h3>
        <div className="pipeline-grid" role="group" aria-label="Example pipeline stage">
          {samples.map(({ label }, index) => <Button variant="control" type="button" key={label} aria-pressed={selected === index}
            onClick={() => setSelected(index)}>{label}</Button>)}
        </div>
        <div className="pipeline-meter" aria-hidden="true"><span style={{ transform: 'scaleX(' + (selected + 1) / samples.length + ')' }} /></div>
      </div>
      <div className="dashboard-split">
        <div className="conversation"><h3><MessageSquareText size={16} aria-hidden="true" /> AI conversation</h3>
          <motion.div key={sample.label} initial={false} animate={reduce ? undefined : { opacity: [0.6, 1], y: [4, 0] }} transition={{ duration: 0.24 }}>
            <p className="bubble">{sample.message}</p><p className="bubble reply">{sample.reply}</p>
          </motion.div>
        </div>
        <div className="dashboard-chart"><h3><AudioLines size={16} aria-hidden="true" /> Sales activity</h3>
          <div className="activity" role="img" aria-label={`Illustrative sales activity counts ${sample.activity.join(', ')}`}>
            {sample.activity.map((count, index) => <motion.i key={index} style={{ height: count * 10 + '%' }} title={`Illustrative count ${count}`} initial={false}
              whileInView={reduce ? undefined : { scaleY: [0.25, 1] }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.04 }} />)}
          </div>
        </div>
      </div>
      <div className="flow-label"><Database size={17} aria-hidden="true" /><div><strong>CRM status</strong><span role="status">{sample.status}</span></div></div>
      <div className="flow-label"><MessageSquareText size={17} aria-hidden="true" /><div><strong>Follow-up activity</strong><span>{sample.followUp}</span></div></div>
    </div>
  </figure>
}

export function WorkflowVisual({ outbound = false }: { outbound?: boolean }) {
  const sequence = outbound ? outboundFlow : inboundFlow
  const ref = useRef<HTMLElement>(null)
  const visible = useInView(ref, { amount: .35, once: true })
  const reduce = useReducedMotion()
  const [selected, setSelected] = useState(0)
  const [manual, setManual] = useState(false)

  useEffect(() => {
    if (!visible || reduce || manual || selected === sequence.length - 1) return
    const timer = window.setTimeout(() => setSelected(selected + 1), 950)
    return () => window.clearTimeout(timer)
  }, [visible, reduce, manual, selected, sequence])

  return <figure ref={ref} className="workflow-visual">
    <figcaption><Users size={19} aria-hidden="true" /> {outbound ? 'Outbound' : 'Inbound'} sales workflow</figcaption>
    <ol className="workflow-steps">
      {sequence.map(([label, Icon], index) => <li key={label}>
        <Button variant="control" aria-pressed={index === selected}
          onClick={() => { setManual(true); setSelected(index) }}>
          <span className="workflow-icon"><Icon size={19} aria-hidden="true" /></span>
          <span><strong>{label}</strong><small>{outbound ? outboundDetails[index] : outsourcing.features[inboundDetails[index]]}</small></span>
        </Button>
      </li>)}
    </ol>
  </figure>
}
