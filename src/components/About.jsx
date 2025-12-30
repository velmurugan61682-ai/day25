import { useLocation } from 'react-router-dom'

const About = () => {
  const location = useLocation()
  const datashow = location.state?.saba

  return (
    <div>
      <p>hii</p>
      <h1>{datashow}</h1>
    </div>
  )
}

export default About
