import { Button } from './components/Button'
import { useState } from 'react'
import { MotionConfig } from 'motion/react'
import { Activity, Bot, CircleDot, Clock3, Crosshair, Database, MapPin, MessageCircle, Plus, Users, Zap } from 'lucide-react'
import { Navbar, Footer, Heading, Reveal, FeatureList, WhatsApp } from './components/ui'
import { ContactForm } from './components/ContactForm'
import { ChatWidget } from './components/ChatWidget'
import { Hero } from './components/hero/Hero'
import { Dashboard, SolutionPreview, WorkflowVisual } from './components/Visuals'
import { ProcessTimeline } from './components/ProcessTimeline'
import { SolutionVisual } from './components/SolutionVisual'
import { benefits, engine, faq, outbound, outsourcing, plans, principles } from './data/content'
import { address, phone } from './lib/config'

const principleIcons = [Bot, Users, Crosshair]
const benefitIcons = [MessageCircle, Zap, Database, Clock3, Activity, Users]
const engineGroups = [
  ['Lead management', [1, 3, 4, 5, 8]],
  ['Engagement', [0, 2, 6, 7, 9]],
  ['Operations', [10, 11, 12]],
] as const

function About() {
  return <section id="about" className="section dark paper" tabIndex={-1}><div className="shell">
    <Heading label="About Rainmakers" title="We help businesses build better sales operations.">
      <p>Rainmakers combines AI-powered automation with expert inbound sales support, helping you respond faster and turn more enquiries into customers.</p>
    </Heading>
    <Reveal className="about-team">
      <img src="/images/about-team.jpg" alt="Rainmakers sales team supporting customer enquiries" loading="lazy" />
    </Reveal>
    <div className="principles">{principles.map(([title,body],index) => {const Icon=principleIcons[index];return <Reveal className="principle-card" key={title} delay={index*.08}><span className="section-icon"><Icon aria-hidden="true"/></span><h3>{title}</h3><p>{body}</p></Reveal>})}</div>
  </div></section>
}
function Solutions() {
  return <section id="solutions" className="section dark" tabIndex={-1}><div className="shell">
    <Reveal className="section-heading">
      <p className="eyebrow">Our solutions</p>
      <h2>Three ways to power <span>your sales</span>.</h2>
      <p className="section-lead">Whether you want to automate your sales process or have an expert team manage inbound or outbound sales for you, Rainmakers offers a solution to support your business.</p>
    </Reveal>
    <div className="solution-grid">
      {plans.map((plan, index) => {
        const automation = plan.id === engine.id
        return <Reveal key={plan.id} delay={index * .08} className="solution-card">
          <SolutionVisual plan={plan.id} />
          <div className="solution-content">
            <p className="eyebrow">{automation ? 'Sales automation' : plan.id === outbound.id ? 'Outbound sales team' : 'Outsourced sales team'}</p>
            <h3>{plan.title}</h3>
            <p>{plan.id === outbound.id ? plan.summary : !automation
              ? 'Our expert team handles your enquiries, qualifies leads and turns them into customers.'
              : 'Capture, engage and follow up with leads automatically, with built-in CRM and WhatsApp.'}</p>
            <SolutionPreview plan={plan.id} />
            <Button href={`#${plan.id}`}>Explore {automation ? 'Sales Engine' : plan.title}</Button>
          </div>
        </Reveal>
      })}
    </div>
  </div></section>
}
function Benefits() {
  return <section id="why" className="section dark paper" tabIndex={-1}><div className="shell">
    <Reveal className="section-heading">
      <p className="eyebrow">Why Rainmakers</p>
      <h2>A more organised way to <span>manage sales</span>.</h2>
      <p className="section-lead">Everything you need to respond faster, stay organised and follow up on every lead.</p>
    </Reveal>
    <ul className="benefits">
      {benefits.map(([title, description], index) => {
        const Icon = benefitIcons[index]
        return <li key={title}>
          <Reveal className="benefit-card" delay={index * .08}>
            <span className="benefit-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <span className="section-icon"><Icon aria-hidden="true" /></span>
            <h3>{title}</h3>
            <p>{description}</p>
          </Reveal>
        </li>
      })}
    </ul>
  </div></section>
}
function Process() {
  return <section id="process" className="section dark" tabIndex={-1}><div className="shell">
    <Reveal className="section-heading">
      <p className="eyebrow">How it works</p>
      <h2>From enquiry to <span>opportunity</span>.</h2>
    </Reveal>
    <ProcessTimeline />
  </div></section>
}
function EngineTabs() {
  const [active, setActive] = useState(0)
  return <div className="engine-tabs">
    <div role="tablist" aria-label="Sales Engine features">
      {engineGroups.map(([label], index) => (
        <Button variant="control" key={label} role="tab" id={`engine-tab-${index}`}
          aria-controls={`engine-panel-${index}`} aria-selected={active === index}
          tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)}
          onKeyDown={event => {
            const count = engineGroups.length
            const next = { ArrowRight: (index + 1) % count, ArrowLeft: (index + count - 1) % count,
              Home: 0, End: count - 1 }[event.key]
            if (next === undefined) return
            event.preventDefault()
            setActive(next)
            document.getElementById(`engine-tab-${next}`)?.focus()
          }}>{label}</Button>
      ))}
    </div>
    {engineGroups.map(([label, indexes], index) => (
      <div key={label} role="tabpanel" id={`engine-panel-${index}`} aria-labelledby={`engine-tab-${index}`}
        hidden={active !== index} tabIndex={0}>
        <FeatureList items={indexes.map(i => engine.features[i])} />
      </div>
    ))}
  </div>
}

function Services() {
  return <>
    <section id="sales-engine" className="section dark" tabIndex={-1}><div className="shell split showcase">
      <Reveal>
        <div className="section-heading">
          <p className="eyebrow">Package 01 &mdash; Rainmakers Sales Engine</p>
          <h2>Put your sales process on <span>autopilot</span>.</h2>
          <p className="section-lead">Capture, manage and follow up with leads in one AI-powered platform, with built-in CRM and WhatsApp.</p>
        </div>
        <EngineTabs />
        <WhatsApp message={engine.message}>Enquire about Sales Engine</WhatsApp>
      </Reveal>
      <Reveal><Dashboard/></Reveal>
    </div></section>
    <section id="outsourcing" className="section dark paper" tabIndex={-1}><div className="shell split showcase">
      <Reveal>
        <div className="section-heading">
          <p className="eyebrow">Package 02 &mdash; Inbound Sales Outsourcing</p>
          <h2>We handle your inbound sales.<br/><span>End to end</span>.</h2>
          <p className="section-lead">Our sales experts handle your enquiries on your behalf, from first response to conversion.</p>
        </div>
        <FeatureList items={outsourcing.features}/>
        <WhatsApp message={outsourcing.message}>Discuss inbound sales outsourcing</WhatsApp>
      </Reveal>
      <Reveal><WorkflowVisual/></Reveal>
    </div></section>
    <section id="outbound" className="section dark" tabIndex={-1}><div className="shell split showcase">
      <Reveal>
        <div className="section-heading">
          <p className="eyebrow">Package 03 &mdash; Outbound Sales Outsourcing</p>
          <h2>Reach the right <span>decision-makers</span>.</h2>
          <p className="section-lead">{outbound.summary}</p>
        </div>
        <FeatureList items={outbound.features}/>
        <WhatsApp message={outbound.message}>Discuss outbound sales outsourcing</WhatsApp>
      </Reveal>
      <Reveal><WorkflowVisual outbound /></Reveal>
    </div></section>
  </>
}
function Pricing() {
  return <section id="pricing" className="section dark" tabIndex={-1}><div className="shell">
    <Reveal className="section-heading">
      <p className="eyebrow">Pricing</p>
      <h2>Simple plans. <span>Real growth</span>.</h2>
      <p className="section-lead">Choose the solution that fits your business.</p>
    </Reveal>
    <div className="pricing-grid">{plans.map((plan,index) => (
      <Reveal delay={index*.08} key={plan.id} className="price-card">
        <h3>{plan.title}</h3>
        <p className="price"><span>LKR</span> <strong>{plan.price}</strong><small> / month</small></p>
        {plan.id === outbound.id
          ? <span className="setup new-badge">New</span>
          : <span className="setup"><CircleDot size={14} aria-hidden="true"/> Zero setup fee</span>}
        <p>{plan.summary}</p>
        <FeatureList items={plan.highlights}/>
        <WhatsApp message={`Hi Rainmakers, I'd like to get started with ${plan.title}.`}>Get started<span className="sr-only"> with {plan.title}</span></WhatsApp>
      </Reveal>
    ))}</div>
  </div></section>
}
function FAQ() {
  const [open,setOpen] = useState<number|null>(0)
  return <section id="faq" className="section dark paper" tabIndex={-1}><div className="shell faq-layout">
    <Heading label="FAQ" title="Frequently asked questions."><p>Quick answers about our services and pricing.</p></Heading>
    <div className="accordion">{faq.map(([question,answer],index) => {
      const expanded = open===index
      return <div key={question} data-expanded={expanded}><h3><Button variant="control" id={`question-${index}`} type="button" aria-expanded={expanded} aria-controls={`answer-${index}`} onClick={() => setOpen(expanded ? null : index)}>{question}<span className="accordion-icon"><Plus aria-hidden="true"/></span></Button></h3>
        <div className="answer" id={`answer-${index}`} aria-labelledby={`question-${index}`} aria-hidden={!expanded}><div><p>{answer}</p></div></div>
      </div>
    })}</div>
  </div></section>
}
function Contact() {
  return <section id="contact" className="section dark" tabIndex={-1}><div className="shell split contact-layout">
    <div><Heading label="Contact" title="Let’s talk about your sales."><p>Whether you’re interested in automating your sales process or outsourcing your inbound or outbound sales operation, talk to our team.</p><p>We’ll understand your requirements and help you explore the right solution.</p></Heading>
      <address className="contact-details">
        <div><span className="section-icon"><MessageCircle size={18} aria-hidden="true" /></span><div><span className="eyebrow">WhatsApp / Phone</span><a href="tel:+94766707391">{phone}</a></div></div>
        <div><span className="section-icon"><MapPin size={18} aria-hidden="true" /></span><div><span className="eyebrow">Address</span><p>{address}</p></div></div>
      </address><WhatsApp>Chat on WhatsApp</WhatsApp></div>
    <ContactForm/>
  </div></section>
}
function FinalCTA() {
  return <section id="talk" className="section dark final" tabIndex={-1}><div className="final-lines" aria-hidden="true"/><div className="shell">
    <Reveal className="section-heading">
      <h2>Ready to <span>grow</span> your sales?</h2>
      <p className="section-lead">Let&rsquo;s discuss how Rainmakers can help your business automate sales or outsource inbound and outbound sales management.</p>
    </Reveal>
    <WhatsApp>Chat with Rainmakers on WhatsApp</WhatsApp>
  </div></section>
}
export default function App() {
  return <MotionConfig reducedMotion="user"><a className="skip" href="#main">Skip to content</a><Navbar/><main id="main" tabIndex={-1}>
    <Hero/><About/><Solutions/><Benefits/><Process/><Services/><Pricing/><FAQ/><Contact/><FinalCTA/>
  </main><Footer/><ChatWidget/></MotionConfig>
}

