import React, { Component } from 'react'
import './Statetaskcounter.css'
export default class Statetaskcounter extends Component {
     constructor(props){
        super(props);
        this.state={
            count:0
        }
    }
    handleIncrement=()=>{
        this.setState({count: this.state.count+1})
    }
    handleDecrement=()=>{
        if(this.state.count>0){
        this.setState({count:this.state.count-1})
        }
    }
  render() {
    return (
      <div className='body'>
        <div className='cards'>
            <h2 className='heading'>STATE TASK USING CLASS COMPONENT</h2>
            <h3 className='subheading'>Counter Application</h3>
            <h6 className='count'>Current Count</h6>
            <h2 className='numbers'>{this.state.count}</h2>
            <button id="inc" onClick={this.handleIncrement}>+Increment</button>
            <button id="dec" onClick={this.handleDecrement}>-Decrement</button>
            <button id="reset" onClick={()=>{this.setState({count:0})}}>Reset</button>

        </div>
      </div>
    )
  }
}