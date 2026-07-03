export default function Header() {
  return (
    <header className="site-header">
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
