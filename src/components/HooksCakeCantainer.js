import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { buy_cake } from '../redux'

function HooksCakeCantainer() {
     const numofCakes =  useSelector(state => state.numofCakes)
     const dispatch = useDispatch() 
  return (
    <div>
      <h2>num of cakes{numofCakes}</h2>
      <button onClick={()=>dispatch(buy_cake())}>buy now</button>
    </div>
  )
}

export default HooksCakeCantainer
