import React from 'react'
import Projectcard from './Projectcard';

const works = [
  {
    imgSrc: '/images/limitplane.svg',
    title: 'LimitPlane',
    desc: 'Multi-tenant rate-limiting gateway in Go with zero third-party dependencies: 6 algorithms in memory or on Redis, Stripe billing, a Kubernetes operator and 400+ tests in CI.',
    tags: ['GoLang', 'Redis', 'Kubernetes', 'Docker'],
    projectLink: 'https://github.com/rkt-12/LimitPlane'
  },
  {
    imgSrc: '/images/dlq.png',
    title: 'Job Queue with DLQ',
    desc: 'PostgreSQL-backed job queue with at-least-once delivery (FOR UPDATE SKIP LOCKED, advisory locks, idempotency keys), priorities, retries and dead-letter recovery.',
    tags: ['GoLang', 'PostgreSQL', 'CLI'],
    projectLink: 'https://github.com/rkt-12/job-queue'
  },
  {
    imgSrc: '/images/token.png',
    title: 'Token Bucket Rate Limiter',
    desc: 'Standalone rate-limiting API that returns ALLOW or DENY decisions backed by atomic Redis Lua scripts, with no double-spending or race conditions.',
    tags: ['Redis', 'Lua', 'NodeJS', 'SQLite'],
    projectLink: 'https://github.com/rkt-12/token-bucket-rate-limiter'
  },
  {
    imgSrc: '/images/p4.png',
    title: 'Formy-ai',
    desc: 'AI-powered form builder: generate forms with Gemini, edit them drag-and-drop, publish and analyse responses. Built with Next.js Server Actions and Prisma.',
    tags: ['NextJS', 'TypeScript', 'PostgreSQL', 'Gemini API'],
    projectLink: 'https://formy-ai-xi.vercel.app/'
  },
  {
    imgSrc: '/images/p1.png',
    title: 'Pixscribe AI creation',
    desc: 'SaaS app that turns text prompts into AI-generated images, with free trial credits before paid plans.',
    tags: ['API', 'SaaS', 'MERN'],
    projectLink: 'https://pixscribe-f.onrender.com/'
  },
];

const Work = () => {
  return (
    <section className="section" id='work'>
        <div className="container">
            <h2 className="headline-2 mb-8">
                My portfolio highlights
            </h2>
            <div className="grid gap-x-4 gap-y-5 grid-cols-[repeat(auto-fill,_minmax(280px,_1fr))]">
                {works.map(({imgSrc,title,desc,tags,projectLink},key)=>(
                    <Projectcard projectLink={projectLink} key={key} imgSrc={imgSrc} title={title} desc={desc} tags={tags}/>
                ))}
            </div>
        </div>
    </section>
  )
}

export default Work