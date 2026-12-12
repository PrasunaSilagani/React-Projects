import React,{Component} from "react";
import Movie from './Movieslides/Movieslide'
export default class App extends Component{
  render(){
    return(
      <div className="container" style={{backgroundColor:"#072e38",padding:"30px",display:"flex",flexWrap:"wrap",margin:"30px",justifyContent:"center"}}>
      <Movie  number={1}   url="assets/okkadu.jpg" name="Okkadu" rating="4.5"/>
      <Movie  number={2}  url="assets/karthikeya.jpg" name="Karthikeya" rating="4.5"/>
      <Movie  number={3}  url="assets/obb.webp" name="Om Bheem Bhush" rating="4.5"/>
      <Movie  number={4}  url="assets/peddi.webp" name="Peddi" rating="4.8"/>
      <Movie  number={5}  url="assets/aarya2.webp" name="Aarya2" rating="4.6"/>
      <Movie  number={6}  url="assets/og.webp" name="Oohalu Gusagusalade" rating="3.8"/>
      <Movie  number={7}  url="assets/magadheera.webp" name="Magadheera" rating="4.8"/>
      <Movie  number={8}  url="assets/scene.webp" name="Scene" rating="4.0"/>
      <Movie  number={9}  url="assets/hinanna.webp" name="Hi nanna" rating="4.8"/>
      <Movie  number={10}  url="assets/sita-ramam.jpg" name="SitaRamam" rating="4.9"/>
      <Movie  number={11}  url="assets/Spiderman.png" name="Spiderman" rating="4.5"/></div>
    )
  }
}