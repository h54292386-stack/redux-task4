import React from 'react'
import { buy_cake } from '../redux'
import { connect } from 'react-redux'

function CakeCantainer(props) {
  return (
    <div>
      <h2>Number of Cakes {props.numofCakes}</h2>
      <button onClick={props.buyCake}>Buy Cake </button>
    </div>
  )
}

const mapStateToProps = state =>{
    return{
        numofCakes:state.numofCakes
    }
}

const mapDispatchToProps = dispatch =>{
    return{
        buyCake :()=>dispatch(buy_cake())
    }
}

export default connect( mapStateToProps,mapDispatchToProps) (CakeCantainer)
