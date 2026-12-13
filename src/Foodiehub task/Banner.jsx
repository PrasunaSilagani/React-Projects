import React from 'react'
// import ReactDOM from 'react-dom/client'
import './Banner.css'
function banner(){
    return(
        <div className='box'>
            <div className='content'><pre>GOOD FOOD  GOOD MOOD</pre>
            <h1>Delicious Food,delivery to your door!</h1>
            <p>Discover your favourite meals from the best restuarants around you.</p>
            <input type="text" placeholder='Search your favourite food....'/>
            <button className='btn'>Search</button></div>
            <div className='image'><img src="./assets/task2banner.webp" alt="" /></div>
        </div>
    )
}
export default banner