import React from 'react'
import Navbar from './components/Navbar';
import Searcbar from './components/Searcbar';
import List from './components/List';
import About from './components/About';
import Footer from './components/Footer';

function App() {
  return (
    <div>
    <Navbar />
    <Searcbar />
    <List />
    <About />
    <Footer />
    </div>
  )
}

export default App