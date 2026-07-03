import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'

export default function App() {
  return (
    <div className="page">
      <Header />
      <main className="container">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <footer className="site-footer">
        <p>Direc By Toto</p>
      </footer>
    </div>
  )
}
