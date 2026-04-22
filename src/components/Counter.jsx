import React, { Component } from 'react'
import { Button } from 'react-bootstrap';

export default class Counter extends Component {
    // State init
    constructor(props){
        console.log("State init")
        super(props)
        this.state = {
            count: 0
        }
    }

    // increment
    increment = () => {
        this.setState({count: this.state.count + 1})
    }
    // descrement
    decrement = () => {
        this.setState({ count: this.state.count && this.state.count - 1 });
    }

    componentDidMount(){
        console.log("Mounting")
    }

    componentDidUpdate() {
        console.log("Updating")
    }

    componentWillUnmount(){
        console.log("Unmounting")
    }
  render() {
    console.log("Component rendred")
    return (
      <div className="container d-flex justify-content-center my-5">
        <div className="border bg-white shaddow text-center p-5 rounded">
          <h1 style={{ fontSize: "5rem" }}>{this.state.count}</h1>
          <div className="d-flex gap-3">
            <Button onClick={this.increment} variant="outline-success">Increment</Button>
            <Button onClick={this.decrement} variant="outline-danger">Decrement</Button>
          </div>
          <Button variant="dark" className="my-2">
            reset
          </Button>
        </div>
      </div>
    );
  }
}
