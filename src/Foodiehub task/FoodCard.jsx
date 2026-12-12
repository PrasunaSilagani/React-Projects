import React from "react";
import ReactDOM from 'react-dom/client'
import './FoodCard.css'
function foodcard(){
    return(
        <div className="food">
            <div className="Pre"><pre>CUSTOMER FAVOURITES</pre></div>
            <div className="headings">
                <h1>Popular Dishes</h1>
                <p>Fresh picks,loved by everyone.</p>
            </div>
            <div className="foodcards">
                <div className="foodcard">
                    <img src="./assets/pizza.webp" alt="" />
                    <div className="content2">
                        <h3>Margherlta Pizza</h3>
                        <p>Rs.249</p>
                    </div>
                    <p>classic cheese and tomato</p>
                    <div className="bottom">
                        <p>⭐4.0</p>
                        <p>25-30 min</p>
                    </div>
                </div>
                <div className="foodcard">
                    <img src="./assets/burger.webp" alt="" />
                    <div className="content2">
                        <h3>Cheese Burger</h3>
                        <p>Rs.149</p>
                    </div>
                    <p>Juicy and full of flavour</p>
                    <div className="bottom">
                        <p>⭐4.3</p>
                        <p>20-25 min</p>
                    </div>
                </div>
                <div className="foodcard">
                    <img src="./assets/biryani.webp" alt="" />
                    <div className="content2">
                        <h3>Chicken Biryani</h3>
                        <p>Rs.299</p>
                    </div>
                    <p>Aromatic dum biryani</p>
                    <div className="bottom">
                        <p>⭐4.6</p>
                        <p>30-35 min</p>
                    </div>
                </div>
                <div className="foodcard">
                    <img src="./assets/dessert.jpg" alt="" />
                    <div className="content2">
                        <h3>Cheesecake</h3>
                        <p>Rs.99</p>
                    </div>
                    <p>Rich and delight</p>
                    <div className="bottom">
                        <p>⭐4.0</p>
                        <p>15-20 min</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default foodcard