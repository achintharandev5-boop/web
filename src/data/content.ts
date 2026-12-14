export const navigation = [['Home','home'],['Solutions','solutions'],['How It Works','process'],['Pricing','pricing'],['About','about'],['Contact','contact']] as const
export const engine = {
  id:'sales-engine' as const, title:'Rainmakers Sales Engine', price:'30,000',
  description:'An AI-powered sales automation platform designed to manage and automate sales activities from lead capture to follow-up. CRM is built into the system, alongside AI assistance, WhatsApp integration and sales workflow automation.',
  summary:'AI-powered sales automation with built-in CRM, WhatsApp integration and intelligent lead management.',
  features:['AI Chat Assistant','Built-in CRM','WhatsApp API integration','Automated lead capture','Lead qualification','Lead scoring and categorisation','Automated follow-ups','Lead nurturing','Sales pipeline management','AI-powered objection handling','Sales analytics and reporting','Human sales team handover','Automated data entry'],
  highlights:['AI Chat Assistant','Built-in CRM','WhatsApp API integration','Automated lead capture','Automated follow-ups'],
  message:"Hi Rainmakers, I'm interested in the Rainmakers Sales Engine. Please share more details."
}
export const outsourcing = {
  id:'outsourcing' as const, title:'Inbound Sales Outsourcing', price:'80,000',
  description:'Your inbound sales operation, handled by our expert team. We manage incoming enquiries, engage prospects, qualify opportunities, follow up and work towards converting leads into customers.',
  summary:'End-to-end inbound sales handling by an expert team.',
  features:['Receive incoming enquiries','Respond to prospects','Understand customer requirements','Qualify leads','Present products and services','Handle objections','Follow up with prospects','Negotiate and close sales','Maintain customer records','Provide sales performance reports'],
  highlights:['Respond to prospects','Qualify leads','Follow up with prospects','Negotiate and close sales','Provide sales performance reports'],
  message:"Hi Rainmakers, I'm interested in inbound sales outsourcing for my business. Please contact me."
}
const outboundFeatures = [
  'Market research and ideal customer profile',
  'Prospect databases and decision-makers',
  'Cold calls, email and WhatsApp',
  'Presentations',
  'Follow-up, negotiation and closing',
]
export const outbound = {
  id:'outbound' as const, title:'Outbound Sales Outsourcing', price:'100,000',
  summary:'An outsourced B2B sales team that finds the right companies and works to close the deal.',
  features:outboundFeatures,
  highlights:outboundFeatures,
  message:"Hi Rainmakers, I'm interested in Outbound Sales Outsourcing. Please share more details."
}
export const plans = [engine, outsourcing, outbound]
export type PlanId = typeof plans[number]['id']
export const principles = [
  ['Technology','Use automation and AI to support repetitive sales activities and organise the sales process.'],
  ['Human expertise','Put trained sales professionals behind customer conversations when businesses outsource inbound sales.'],
  ['One objective','Help businesses make better use of the enquiries and opportunities they already receive.']
]
export const benefits = [
  ['Consistent replies', 'Respond to every enquiry in a reliable way.'],
  ['Less manual work', 'Reduce repetitive sales tasks.'],
  ['Organised leads', 'Keep lead details and conversations in one place.'],
  ['Better follow-up', 'Stay on top of every next step.'],
  ['Clear pipeline', 'See where your opportunities stand.'],
  ['Tech + people', 'Combine automation with human sales expertise.'],
] as const
export const stages = [['Capture','Bring customer enquiries into an organised sales process.'],['Engage','Respond and start relevant conversations.'],['Qualify','Understand needs and identify sales-ready prospects.'],['Convert','Follow up and move opportunities towards a sale.']]
export const faq = [
  ['What is Rainmakers?','Rainmakers is a Sri Lankan sales technology and outsourcing company offering AI-powered sales automation and expert inbound and outbound sales outsourcing.'],
  ['What is the Rainmakers Sales Engine?',engine.description],
  ['Does the Sales Engine include a CRM?','Yes. CRM is built into the Sales Engine alongside AI chat assistance, WhatsApp integration and workflow automation.'],
  ['What is inbound sales outsourcing?',outsourcing.description],
  ['How much does Rainmakers Sales Engine cost?',`LKR ${engine.price} per month.`],
  ['How much does inbound sales outsourcing cost?',`LKR ${outsourcing.price} per month.`],
  ['What is outbound sales outsourcing?', 'Our team researches companies that fit your ideal customer profile, contacts decision-makers and manages presentations, follow-ups and negotiations through to closing.'],
  ['How much does it cost?', `Outbound Sales Outsourcing costs LKR ${outbound.price} / month.`],
  ['Is there a setup fee?','Rainmakers Sales Engine and Inbound Sales Outsourcing have zero setup fee.'],
  ['How can I contact Rainmakers?','Message Rainmakers on WhatsApp or call +94 76 670 7391.']
]
