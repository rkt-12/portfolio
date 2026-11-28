import React from 'react'
import Slillcard from './Slillcard';

const skillItem = [
  {
    imgSrc: '/images/go.png',
    label: 'GoLang',
    desc: 'Backend Language'
  },
  {
    imgSrc: '/images/python.png',
    label: 'Python',
    desc: 'Programming Language'
  },
  {
    imgSrc: '/images/typescript.png',
    label: 'TypeScript',
    desc: 'Programming Language'
  },
  {
    imgSrc: '/images/javascript.svg',
    label: 'JavaScript',
    desc: 'Programming Language'
  },
  {
    imgSrc: '/images/C++.svg',
    label: 'C++',
    desc: 'DSA and CP'
  },
  {
    imgSrc: '/images/java.webp',
    label: 'Java',
    desc: 'Programming Language'
  },
  {
    imgSrc: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
    label: 'PostgreSQL',
    desc: 'Database'
  },
  {
    imgSrc: '/images/sql.svg',
    label: 'MySQL',
    desc: 'Database'
  },
  {
    imgSrc: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg',
    label: 'Redis',
    desc: 'Cache & Rate Limiting'
  },
  {
    imgSrc: '/images/mongodb.svg',
    label: 'MongoDB',
    desc: 'Database'
  },
  {
    imgSrc: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rabbitmq/rabbitmq-original.svg',
    label: 'RabbitMQ',
    desc: 'Message Broker'
  },
  {
    imgSrc: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg',
    label: 'FastAPI',
    desc: 'Python Framework'
  },
  {
    imgSrc: '/images/nodejs.svg',
    label: 'NodeJS',
    desc: 'Runtime'
  },
  {
    imgSrc: '/images/expressjs.svg',
    label: 'ExpressJS',
    desc: 'Node Framework'
  },
  {
    imgSrc: '/images/spring.png',
    label: 'Spring Boot',
    desc: 'Java Framework'
  },
  {
    imgSrc: '/images/docker.svg',
    label: 'Docker',
    desc: 'Containers'
  },
  {
    imgSrc: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-original.svg',
    label: 'Kubernetes',
    desc: 'Orchestration'
  },
  {
    imgSrc: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg',
    label: 'AWS',
    desc: 'Cloud'
  },
  {
    imgSrc: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg',
    label: 'GCP',
    desc: 'Cloud'
  },
  {
    imgSrc: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/githubactions/githubactions-original.svg',
    label: 'GitHub Actions',
    desc: 'CI/CD'
  },
  {
    imgSrc: '/images/linux.svg',
    label: 'Linux',
    desc: 'Operating System'
  },
  {
    imgSrc: '/images/github.svg',
    label: 'Git/Github',
    desc: 'Version Control'
  },
  {
    imgSrc: '/images/postman.svg',
    label: 'Postman',
    desc: 'API Testing'
  },
  {
    imgSrc: '/images/nextjs.svg',
    label: 'NextJS',
    desc: 'React Framework'
  },
  {
    imgSrc: '/images/react.svg',
    label: 'React',
    desc: 'Frontend Library'
  },
  {
    imgSrc: '/images/tailwindcss.svg',
    label: 'TailwindCSS',
    desc: 'Styling'
  },
  {
    imgSrc: '/images/jupyter.png',
    label: 'Jupyter Notebook',
    desc: 'ML Tool'
  }
];

const Skill = () => {
  return (
    <section className="section">
        <div className="container">
            <h2 className="headline-2">
                Essential tools I use
            </h2>
            <p className="text-zinc-400 mt-3 mb-8 max-w-[50ch]">
                The languages, databases and infrastructure I use to build and ship reliable backend services, plus the tools I use for frontends and DSA.
            </p>
            <div className="grid gap-3 grid-cols-[repeat(auto-fill,_minmax(250px,_1fr))]">
                {
                    skillItem.map(({imgSrc, label, desc},key)=>(
                        <Slillcard key={key} imgSrc={imgSrc} label={label} desc={desc}/>
                    ))
                }
            </div>
        </div>
    </section>
  )
}

export default Skill