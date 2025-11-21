import React from 'react'
import Header from './components/Header.tsx'
import Hero from './components/Hero.tsx'
import Conference from './components/Conference.tsx'
import Footer from './components/Footer.tsx'

const App: React.FC = () =>{
    return (
        <>
            <Header/>
            <Hero/>
            <Conference/>
            <Footer/>
        </>
    );
};
export default App;