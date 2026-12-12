import React from 'react'
import ReactDOM from 'react-dom/client'
import './Offers.css'
function Offers(){
    return(
        <div className='offers'>
            <div className='leftcontent'>
                <pre>LIMITED TIME OFFER</pre>
                <h1>Good food deserves a great deal!</h1>
                <p>Enjoy 20% off on your first order.</p>
                <button id='btn1'>Use code:FIRST20</button>
            </div>
            <div className='rightcontent'>
                <div className='offercircle'>20% offer</div>
            </div>
        </div>
    )
}
export default Offers