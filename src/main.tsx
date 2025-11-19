import { createRoot } from 'react-dom/client'
import './styles/index.css'
import Header from './components/Header.tsx'
import Hero from './components/Hero.tsx'
import Conference from './components/Conference.tsx'
import Footer from './components/Footer.tsx'

createRoot(document.getElementById('head')!).render(
  <Header/>
)
createRoot(document.getElementById('hero')!).render(
  <Hero/>
)
createRoot(document.getElementById('desc')!).render(
  <Conference/>
)
createRoot(document.getElementById('footer')!).render(
  <Footer/>
)