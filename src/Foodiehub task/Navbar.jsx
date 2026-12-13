import React from 'react'

import './Navbar.css'
function navbar(){
    return(
        <div className='header'>
            <h1>FullStackFoodie<span>Hub.</span></h1> 
           <nav>
           <p>Home</p>
          <p>About</p>
          <p>Offers</p>
          <p>Order</p>
           </nav>
            <button id="login">Login</button>
        </div>
    )
}
export default navbar