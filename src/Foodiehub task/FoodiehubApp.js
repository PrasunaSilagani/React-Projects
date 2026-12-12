import '../App.css';
import Navbar from './Navbar'
import Banner from './Banner'
import Categories from './Categories'
import FoodCard from './FoodCard'
import Offers from './Offers'
import Footer from './Footer'
function App() {
  return (
    <div className="App">
      <Navbar/>
      <Banner/>
      <Categories/>
      <FoodCard/>
      <Offers/>
      <Footer/>
    </div>
  );
}

export default App;