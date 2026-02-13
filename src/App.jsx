import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import QuantFoundations from './components/QuantFoundations'
import Experience from './components/Experience'
import Education from './components/Education'
import FutureSystems from './components/FutureSystems'
import Contact from './components/Contact'

function App() {
    return (
        <div className="app">
            <Navbar />
            <main>
                <Hero />
                <About />
                <Skills />
                <Education />
                <Projects />
                <QuantFoundations />
                <Experience />
                <FutureSystems />
                <Contact />
            </main>
        </div>
    )
}

export default App
