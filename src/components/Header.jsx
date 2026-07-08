import { useEffect, useState } from 'react'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <a className="site-header__logo" href="#top">
        ~/portfolio
      </a>
      <nav className="site-header__nav">
        <a href="#about">./about</a>
        <a href="#projects">./projects</a>
        <a href="#contact">./contact</a>
      </nav>
    </header>
  )
}
