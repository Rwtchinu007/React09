import React from 'react'
import Card from './components/Card'

const App = () => {
  const cardData = {
    name: "Chinu",
    email: "Rwtchinu007@gmail.com",
    profession: "Developer",
    profile:"https://images.unsplash.com/photo-1763198302194-86616d1cc75a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDUzfENEd3V3WEpBYkV3fHxlbnwwfHx8fHw%3D"
  }
  return (
    <>
     <Card data = {cardData}/>
    </>
  )
}

export default App
//fragment is used to wrap multiple components without adding extra nodes to the DOM and we don't use attribute in fragment