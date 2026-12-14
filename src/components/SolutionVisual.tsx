import { ArrowDown, Building2, Presentation, CircleCheck, Headset, Inbox, ListFilter, MessageCircle, Users } from 'lucide-react'

import type { PlanId } from '../data/content'

const leads = [
  ['Alex R.', 'New'],
  ['Sam K.', 'Qualified'],
  ['Jordan M.', 'Follow-up'],
] as const

export function SolutionVisual({ plan }: { plan: PlanId }) {
  const outbound = plan === 'outbound'
  const Source = outbound ? Building2 : Inbox
  const Specialist = outbound ? Presentation : Headset
  return <div className="solution-visual" aria-hidden="true">
    {plan !== 'sales-engine' ? <div className="handoff">
      <div className="demo-panel enquiry-note">
        <Source size={22} />
        <div><strong>{outbound ? 'Target company' : 'Incoming enquiry'}</strong><p>{outbound ? 'Decision-maker identified' : 'Could we arrange a call?'}</p></div>
      </div>
      <ArrowDown className="handoff-arrow" size={22} />
      <div className="demo-panel specialist">
        <span className="specialist-avatar"><Specialist size={25} /></span>
        <div><strong>{outbound ? 'Presentation' : 'Taylor S.'}</strong><p>{outbound ? 'Follow-up call' : 'Sales specialist'}</p></div>
        <span className="lead-tag"><CircleCheck size={14} /> {outbound ? 'Deal closed' : 'Lead converted'}</span>
      </div>
    </div> : <div className="lead-demo">
      <div className="demo-panel lead-list">
        <div><Users size={16} /><strong>Leads</strong><ListFilter size={15} /></div>
        {leads.map(([name, status]) => <div key={name}>
          <span className="lead-avatar">{name[0]}</span>{name}
          <span className="lead-tag" data-status={status}>{status}</span>
        </div>)}
      </div>
      <div className="demo-panel ai-reply">
        <strong><MessageCircle size={15} />WhatsApp &middot; AI reply</strong>
        <p>Hi Alex, how can I help you today?</p>
      </div>
    </div>}
  </div>
}
