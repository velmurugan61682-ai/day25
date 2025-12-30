import { useEffect, useState } from 'react'

const Time = () => {
  const [timeon,setTimeon] =useState(1)
  const [stop,setStop] =useState(false)

  useEffect(() => {
    if (stop) return
     const settime =setInterval(()=> {
      setTimeon(prev => prev + 1)
    }, 3000)

    return () => clearInterval(settime)}, [stop])

  return (
    <div>
      {timeon}
      <button onClick={() => setStop(true)}>stop</button>
    </div>
  )
}

export default Time
