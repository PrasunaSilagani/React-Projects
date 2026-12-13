import React from "react";
// import ReactDOM from 'react-dom/client'
import './Categories.css'
function categories(){
    return(
        <div className="category">
           <div className="Pre"> <pre>EXPLORE</pre></div>
            <div className="headings">
                <h1>Browse by category</h1>
            <p>something delicious for every craving</p>
            </div>
            <div className="categoryboxes">
                <div className="boxes">
                    <div><img src="./assets/categories1.webp" alt="" /></div>
                    <div>Pizza</div>
                    </div>
                <div className="boxes">
                    <div><img src="./assets/cat.webp" alt="" /></div>
                    <div>Burger</div>
                </div>
                <div className="boxes">
                    <div><img src="./assets/category3.webp" alt="" /></div>
                    <div>Biryani</div>
                </div>
                <div className="boxes">
                    <div><img src="./assets/category4.webp" alt="" /></div>
                    <div>Desserts</div>
                </div>
            </div>
        </div>
    )
}
export default categories