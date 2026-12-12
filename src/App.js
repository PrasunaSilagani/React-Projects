import FoodiehubApp from './Foodiehub task/FoodiehubApp'
import MovieSlidesApp from './Movieslides/MovieSlidesApp'
import StatetaskCounterApp from './StateTask/StatetaskCounterApp'

function App(){

  const task = process.env.REACT_APP_TASK;

  if (task === "foodiehub") {
    return <FoodiehubApp />;
  }

  if (task === "movieslides") {
    return <MovieSlidesApp />;
  }

  if (task === "statetask") {
    return <StatetaskCounterApp />;
  }

  return <h1>Select a task</h1>;
}

export default App;