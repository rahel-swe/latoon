import arcjet, { detectBot, shield, tokenBucket } from '@arcjet/bun'
import { isSpoofedBot } from '@arcjet/inspect'
import { env } from 'bun'

const aj = arcjet({
  key: env.ARCJET_KEY!, // Get your site key from https://app.arcjet.com
  rules: [
    // Shield protects your app from common attacks e.g. SQL injection
    shield({ mode: 'LIVE' }),
    // Create a bot detection rule
    detectBot({
      mode: 'LIVE',
      allow: ['CATEGORY:SEARCH_ENGINE']
    }),
    // Create a token bucket rate limit. Other algorithms are supported.
    tokenBucket({
      mode: 'LIVE',
      refillRate: 5, // Refill 5 tokens per interval
      interval: 10, // Refill every 10 seconds
      capacity: 10 // Bucket capacity of 10 tokens
    })
  ]
})

export default {
  port: 3000,
  fetch: aj.handler(async req => {
    const decision = await aj.protect(req, { requested: 5 }) // Deduct 5 tokens from the bucket
    console.log('Arcjet decision', decision)

    if (decision.isDenied()) {
      if (decision.reason.isRateLimit()) {
        return new Response('Too Many Requests', { status: 429 })
      } else if (decision.reason.isBot()) {
        return new Response('No Bots Allowed', { status: 403 })
      } else {
        return new Response('Access Denied', { status: 403 })
      }
    }
    if (decision.ip.isHosting()) {
      return new Response('Forbidden', { status: 403 })
    }
    if (decision.results.some(isSpoofedBot)) {
      return new Response('Spoofed Bots are not allowed', { status: 403 })
    }

    return new Response('Hello world')
  })
}
