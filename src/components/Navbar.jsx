import React, { useEffect, useRef } from 'react'
import PropTypes from 'prop-types';

const navItems = [
  {
    label: 'Home',
    link: '#home',
    className: 'nav-link'
  },
  {
    label: 'About',
    link: '#about',
    className: 'nav-link'
  },
  {
    label: 'Work',
    link: '#workExp',
    className: 'nav-link'
  },
  {
    label: 'Education',
    link: '#education',
    className: 'nav-link'
  },
  {
    label: 'Projects',
    link: '#work',
    className: 'nav-link'
  },
  {
    label: 'Contact',
    link: '#contact',
    className: 'nav-link md:hidden'
  }
];

const Navbar = ({navOpen}) => {

  const linkRefs=useRef([]);
  const lastActiveLink=useRef();
  const activeBox=useRef();

  const moveActiveBox=(link)=>{
    if(!link || !activeBox.current) return
    activeBox.current.style.top=link.offsetTop + 'px'
    activeBox.current.style.left=link.offsetLeft + 'px'
    activeBox.current.style.width=link.offsetWidth + 'px'
    activeBox.current.style.height=link.offsetHeight + 'px'
  }

  const setActiveLink=(link)=>{
    // Links hidden at this screen size (e.g. Contact on desktop) keep the previous highlight
    if(!link || link.offsetWidth===0) return
    if(link!==lastActiveLink.current){
      lastActiveLink.current?.classList.remove('active')
      link.classList.add('active')
      lastActiveLink.current=link
    }
    moveActiveBox(link)
  }

  // Highlight the link of the section currently in view
  useEffect(()=>{
    const updateFromScroll=()=>{
      const marker=window.innerHeight/3
      const atBottom=window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2
      let activeIndex=0
      navItems.forEach(({link},index)=>{
        const section=document.querySelector(link)
        if(section && section.getBoundingClientRect().top<=marker) activeIndex=index
      })
      if(atBottom) activeIndex=navItems.length-1
      // Walk back to the nearest visible link if the chosen one is hidden
      for(let i=activeIndex;i>=0;i--){
        const link=linkRefs.current[i]
        if(link && link.offsetWidth>0){
          setActiveLink(link)
          break
        }
      }
    }

    const onResize=()=>{
      updateFromScroll()
      moveActiveBox(lastActiveLink.current)
    }

    updateFromScroll()
    window.addEventListener('scroll',updateFromScroll,{passive:true})
    window.addEventListener('resize',onResize)
    return ()=>{
      window.removeEventListener('scroll',updateFromScroll)
      window.removeEventListener('resize',onResize)
    }
  },[])

  return (
    <nav className={'navbar '+ (navOpen ? 'active':'')}>
      {
        navItems.map(({label,link,className},key)=>(
          <a href={link} key={key} ref={(el)=>{linkRefs.current[key]=el}} className={className} onClick={(event)=>setActiveLink(event.currentTarget)}>{label}</a>
        ))
      }
      <div className='active-box' ref={activeBox}></div>
    </nav>
  )
}

Navbar.propTypes={
  navOpen:PropTypes.bool.isRequired
}

export default Navbar
