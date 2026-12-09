//----------------------webpage------------
// import './App.css';
// import Navbar from './Navbar'
// import Banner from './Banner'
// import Categories from './Categories'
// import FoodCard from './FoodCard'
// import Offers from './Offers'
// import Footer from './Footer'
// function App() {
//   return (
//     <div className="App">
//       <Navbar/>
//       <Banner/>
//       <Categories/>
//       <FoodCard/>
//       <Offers/>
//       <Footer/>
//     </div>
//   );
// }

// export default App;

//--------------------Movieslide task-------------

// import React,{Component} from "react";
// import Movie from './Movieslides/Movieslide'
// export default class App extends Component{
//   render(){
//     return(
//       <div className="container" style={{backgroundColor:"#072e38",padding:"30px",display:"flex",flexWrap:"wrap",margin:"30px",justifyContent:"center"}}>
//       <Movie  number={1}   url="assets/okkadu.jpg" name="Okkadu" rating="4.5"/>
//       <Movie  number={2}  url="assets/karthikeya.jpg" name="Karthikeya" rating="4.5"/>
//       <Movie  number={3}  url="assets/obb.webp" name="Om Bheem Bhush" rating="4.5"/>
//       <Movie  number={4}  url="assets/peddi.webp" name="Peddi" rating="4.8"/>
//       <Movie  number={5}  url="assets/aarya2.webp" name="Aarya2" rating="4.6"/>
//       <Movie  number={6}  url="assets/og.webp" name="Oohalu Gusagusalade" rating="3.8"/>
//       <Movie  number={7}  url="assets/magadheera.webp" name="Magadheera" rating="4.8"/>
//       <Movie  number={8}  url="assets/scene.webp" name="Scene" rating="4.0"/>
//       <Movie  number={9}  url="assets/hinanna.webp" name="Hi nanna" rating="4.8"/>
//       <Movie  number={10}  url="assets/sita-ramam.jpg" name="SitaRamam" rating="4.9"/>
//       <Movie  number={11}  url="assets/Spiderman.png" name="Spiderman" rating="4.5"/></div>
//     )
//   }
// }

//carousel

// import React, { Component } from "react";
// import Movie from "./Movieslides/Movieslide";

// export default class App extends Component {

//     constructor() {
//         super();

//         this.state = {
//             startIndex: 0
//         };
//     }

//     movies = [
//         { number: 1, url: "assets/okkadu.jpg", name: "Okkadu", rating: "4.5" },
//         { number: 2, url: "assets/karthikeya.jpg", name: "Karthikeya", rating: "4.5" },
//         { number: 3, url: "assets/obb.webp", name: "Om Bheem Bhush", rating: "4.5" },
//         { number: 4, url: "assets/peddi.webp", name: "Peddi", rating: "4.8" },
//         { number: 5, url: "assets/aarya2.webp", name: "Aarya2", rating: "4.6" },
//         { number: 6, url: "assets/og.webp", name: "Oohalu Gusagusalade", rating: "3.8" },
//         { number: 7, url: "assets/magadheera.webp", name: "Magadheera", rating: "4.8" },
//         { number: 8, url: "assets/scene.webp", name: "Scene", rating: "4.6" },
//         { number: 9, url: "assets/hinanna.webp", name: "Hi Nanna", rating: "4.8" },
//         { number: 10, url: "assets/sita-ramam.jpg", name: "SitaRamam", rating: "4.9" },
//         { number: 11, url: "assets/Spiderman.png", name: "Spiderman", rating: "4.5" }
//     ];

//     nextMovies = () => {
//         this.setState({
//             startIndex: this.state.startIndex + 1>=this.movies.length ? 0 : this.state.startIndex+1
//         });
//     };

//     previousMovies = () => {
//         this.setState({
//             startIndex: this.state.startIndex==0 ? this.movies.length-1 : this.state.startIndex-1
//         });
//     };

//     render() {

//         const start = this.state.startIndex;

//         const visibleMovies = this.movies.slice(start, start + 3);

//         return (
//             <div className="container">

//                 <h1 className="heading">🎬 Movies</h1>

//                 <div className="slider">

//                     <button
//                         className="arrow"
//                         onClick={this.previousMovies}
//                         // disabled={start +3>=this.movies.length}
//                     >
//                         ❮
//                     </button>

//                     <div className="movie-row">

//                         {visibleMovies.map((movie) => (
//                             <Movie
//                                 key={movie.number}
//                                 number={movie.number}
//                                 url={movie.url}
//                                 name={movie.name}
//                                 rating={movie.rating}
//                             />
//                         ))}

//                     </div>

//                     <button
//                         className="arrow"
//                         onClick={this.nextMovies}
//                         // disabled={start + 3 >= this.movies.length}
//                     >
//                         ❯
//                     </button>

//                 </div>

//             </div>
//         );
//     }
// }

//Counter Application
import React from 'react'
import Statetaskcounter from './StateTask/Statetaskcounter'
function App() {
  return (
    <div>
        <Statetaskcounter/>
    </div>
  )
}

export default App

