import { Button } from './Button'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { whatsapp } from '../lib/config'

const interests = ['Sales Engine','Inbound','Outbound','Not sure'] as const
const schema = z.object({
  name:z.string().trim().min(1,'Enter your name.').max(100),
  business:z.string().trim().min(1,'Enter your business name.').max(120),
  phone:z.string().trim().max(30).refine(value => /^\+?[\d(). -]+$/.test(value) && /^\d{7,15}$/.test(value.replace(/\D/g,'')),'Enter a valid phone or WhatsApp number.'),
  email:z.string().trim().max(254).email('Enter a valid email address.').or(z.literal('')),
  interest:z.enum(interests),
  message:z.string().trim().min(1,'Enter a message.').max(2000),
  website:z.string().max(0)
})
type Enquiry = z.infer<typeof schema>
const fields = [
  ['name','Name','name','text',100],
  ['business','Business name','organization','text',120],
  ['phone','Phone / WhatsApp number','tel','tel',30],
  ['email','Email address (optional)','email','email',254]
] as const

export function ContactForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<Enquiry>({
    resolver: zodResolver(schema), mode: 'onBlur', defaultValues: { interest: 'Not sure', website: '' }
  })
  function submit(data: Enquiry) {
    const message = [
      'Hi Rainmakers, I would like to discuss your services.',
      'Name: ' + data.name,
      'Business: ' + data.business,
      'Phone: ' + data.phone,
      data.email && 'Email: ' + data.email,
      'Interested in: ' + data.interest,
      'Message: ' + data.message,
    ].filter(Boolean).join('\n')
    window.location.assign(whatsapp(message))
  }
  return <form className="enquiry" method="post" aria-labelledby="enquiry-title" noValidate onSubmit={handleSubmit(submit)}>
    <h3 id="enquiry-title">Online enquiry</h3>
    <fieldset className="form-grid">
      <legend className="sr-only">Enquiry details</legend>
      {fields.map(([name,label,auto,type,length]) => <div key={name}><label htmlFor={name}>{label}</label><input id={name} type={type} autoComplete={auto} maxLength={length} required={name !== 'email'} spellCheck={name === 'email' ? false : undefined} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-error` : undefined} {...register(name)}/>{errors[name] && <p className="field-error" id={`${name}-error`}>{errors[name]?.message}</p>}</div>)}
      <div className="span-all"><label htmlFor="interest">Interested in</label><select id="interest" defaultValue="Not sure" {...register('interest')}>{interests.map(value => <option key={value}>{value}</option>)}</select></div>
      <div className="span-all"><label htmlFor="message">Message</label><textarea id="message" rows={4} required maxLength={2000} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined} {...register('message')}/>{errors.message && <p className="field-error" id="message-error">{errors.message.message}</p>}</div>
      <div hidden><label htmlFor="website">Leave this empty</label><input id="website" autoComplete="off" tabIndex={-1} {...register('website')}/></div>
    </fieldset>
    <Button type="submit">Send on WhatsApp</Button>
  </form>
}
