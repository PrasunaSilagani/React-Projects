// import React from "react";
// // import ReactDOM from 'react-dom/client'
// import './Movieslides.css'
// export default function Movie(Movie){
//     return(
//         <div>
//         <div>
//           <div className="movie-card">
//             <h1 className="number">{Movie.number}</h1>
//           </div>
//         </div>
//         <div className="card">
//                 <img src={Movie.url} alt="movie"/>
//                 <h2 className="moviename">Movie:{Movie.name}</h2>
//                 <h4 className="rating">Rating :{Movie.rating}/5⭐ </h4>
//             </div>
//         </div>
//     )
//  }

 //carosuel
 import React from "react";
import ReactDOM from 'react-dom/client'
import './Movieslides.css'
export default function Movie(Movie){
    return(
        <div className="movie-item">
          <div className="movie-card">
            <h1 className="number">{Movie.number}</h1>
          </div>
       
        <div className="moviecard">
                <img src={Movie.url} alt="movie"/>
                <h2 className="moviename">Movie:{Movie.name}</h2>
                <h4 className="rating">Rating :{Movie.rating}/5⭐ </h4>
            </div>
        </div>
    )
 }

