import './App.css'
import Navbar from './components/Navbar'
import HeaderCarousel from './components/Header'
import CategoryBar from './components/CategoryBar'
import Footer from './components/Footer'
import ProductSection from "./components/ProductSection"

function App() {
  return (
    <div>      
      <Navbar />
      <CategoryBar />
      <HeaderCarousel />
      <ProductSection />
      <Footer />
    </div>
  )  
}

export default App
