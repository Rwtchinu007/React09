import React from 'react'

const Lower = (props) => {
  return (
   <div className="bottom">
          <h1>{props.data.name}</h1>
          <p>{props.data.email}</p>
          <h2>{props.data.profession}</h2>
        </div>
  )
}

export default Lower