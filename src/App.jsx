
import './App.css'
import Navbar from './Components/Navbar'
import News from './page/News'
import Categories from './Components/Categories'
import Footer from './Components/footer'

function App() {
 

  return (
    <>
     <Navbar className={'sticky top-0 z-20'} />
     
     <Categories className="py-10 sticky top-14 z-10 bg-base-100" />
     
     <News className="pb-10" />

     <Footer/>
     
    </>
  )
}

export default App
