import React from 'react'
import Upper from './Upper'
import Lower from './Lower'

const Card = (props) => {
  return (
    <div className='card'>
      <Upper data={props.data} />
      <Lower data={props.data} />
        </div>
  )
}

export default Card