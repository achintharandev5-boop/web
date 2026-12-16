import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { once } from 'node:events'
import { createChat } from './chat.mjs'
import { outsourcing } from '../src/data/content.ts'

async function client(t, key, request, provider) {
  const server = createServer(createChat(key, request, provider)).listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.after(() => server.close())
  return data => fetch('http://127.0.0.1:' + server.address().port + '/api/chat', {
    method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data)
  })
}

test('rejects invalid messages and limits visitors', async t => {
  const post = await client(t)
  for (const message of ['', 'x'.repeat(501), null]) assert.equal((await post({ message })).status, 400)
  assert.equal((await post({message:'x'.repeat(9000)})).status, 413)
  for (let i = 0; i < 6; i++) assert.equal((await post({message:'Hello'})).status, 503)
  const limited = await post({ message:'Hello' })
  assert.equal(limited.status, 429)
  assert.ok(limited.headers.get('retry-after'))
})

test('no key offers WhatsApp and accurate quick replies', async t => {
  const post = await client(t)
  const data = await (await post({message:'Pricing'})).json()
  assert.ok(data.whatsapp)
  for (const price of ['30,000','80,000','100,000']) assert.ok(data.reply.includes(price))
  assert.match(data.reply,/Zero setup fee applies to Sales Engine and Inbound/)
})

test('model can only select known answers and provider failures fall back', async t => {
  const choices = ['outbound_price', 'invented discount', 'unavailable']
  const post = await client(t,'test-key',async (url, options) => {
    if (url !== 'https://api.openai.com/v1/responses' || options.headers.Authorization !== 'Bearer test-key') throw new Error()
    const key = choices.shift()
    if (key === 'unavailable') return {ok:false}
    const text = JSON.stringify({keys:[key]})
    return {ok:true, json:async () => ({output:[{type:'message', content:[{type:'output_text',text}]}]})}
  })
  const ask = async () => (await post({ message:'How much?',previous:['Outbound'] })).json()
  assert.equal((await ask()).reply,'Outbound Sales Outsourcing: LKR 100,000 / month.')
  for (let i=0;i<2;i++) {
    const data = await ask()
    assert.ok(data.whatsapp)
    assert.doesNotMatch(data.reply,/discount|test-key/)
  }
})

test('OpenRouter requests use server credentials and return catalog answers', async t => {
  const post = await client(t, 'router-test-key', async (url, options) => {
    assert.equal(url, 'https://openrouter.ai/api/v1/chat/completions')
    assert.equal(options.headers.Authorization, 'Bearer router-test-key')
    const body = JSON.parse(options.body)
    assert.equal(body.model, 'openai/gpt-4o-mini')
    assert.equal(body.response_format.json_schema.strict, true)
    assert.match(body.messages[1].content, /What does inbound include/)
    return {
      ok: true,
      json: async () => ({ choices: [{ message: { content: JSON.stringify({ keys: ['inbound'] }) } }] })
    }
  }, 'openrouter')
  const response = await post({ message: 'What does inbound include?' })
  const data = await response.json()
  assert.equal(response.status, 200)
  assert.equal(data.reply, outsourcing.summary)
})
