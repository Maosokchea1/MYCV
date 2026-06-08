import logo from './logo.svg';
import './App.css';
import Navbar from './components/navbar';
import Herosection from './components/HeroSection';
import About from './components/about';
import Skil from './components/Skil';
import Project from './components/Project';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Herosection />
      <About />
      <Skil />
      <Project />
      <Footer />
      
    </div>
  );
}

export default App;
