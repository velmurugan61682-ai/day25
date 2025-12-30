import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div>
      <h1>
        Lorem ipsum dolor sit amet consectetur adipisicing elit.
        Saepe dolores autem veritatis.
      </h1>

      <Link to="/about" state={{saba: "home from components"}} className="bg-amber-500 p-2">go to about</Link>
    </div>
  )
}

export default Home
