import React from 'react'

const aboutItems = [
  {
    label: 'DSA problems solved',
    number: 1000,
    suffix: '+'
  },
  {
    label: 'Internships',
    number: 2,
    suffix: ''
  },
  {
    label: 'Codeforces Specialist',
    number: 1482,
    suffix: ''
  }
];

const About = () => {
  return (
    <section className="section" id='about'>
        <div className="container">
            <div className='bg-zinc-800/50 p-7 rounded-2xl md:p-12'>
                <p className="text-zinc-300 mb-4 md:mb-8 md:text-xl md:max-w-[60ch]">
                    Hi, I&apos;m Raunak, a final-year B.Tech Computer Science and Engineering student at BIT Mesra (CGPA 8.65). I build backend systems in Go: a multi-tenant rate-limiting gateway with Redis and a Kubernetes operator, and a PostgreSQL-backed job queue with at-least-once delivery. I&apos;ve interned at Faralpha Technologies (AWS, GCP, CI/CD, event-driven pipelines) and Crio.Do. I&apos;m looking for backend, distributed systems or AI engineering roles and can join immediately.
                </p>
                <div className="flex flex-wrap items-center gap-4 md:gap-7">
                    {aboutItems.map(({label,number,suffix},key)=>(
                        <div key={key}>
                            <div className="flex items-center md:mb-2">
                                <span className="text-2xl font-semibold md:text-4xl">{number}</span>
                                <span className="text-sky-400 font-semibold md:text-3xl">{suffix}</span>
                            </div>
                            <p className="text-sm text-zinc-400">{label}</p>
                        </div>
                    ))}
                    <img src="/images/logo.svg" alt="Logo" height={30} width={30} className="ml-auto md:w-[40px] md:h-[40px]" />
                </div>
            </div>
        </div>
    </section>
  )
}

export default About