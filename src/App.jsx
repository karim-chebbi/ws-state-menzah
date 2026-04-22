import React, { Component } from 'react'
import NavBar from './components/NavBar';
import { Button } from 'react-bootstrap';
import Counter from './components/Counter';

export default class App extends Component {
  constructor(props) {
    super(props)
    this.state = {
      show: false
    }
  }

  handleShow = () => {
    this.setState({show: !this.state.show})
  }
  render() {
    return (
      <div className="min-vh-100 bg-light">
        <NavBar />
        <h1 className="text-center mt-5">Counter React State</h1>
        <Button onClick={this.handleShow} className="d-block mx-auto">{this.state.show ? "Hide" : "Show"}</Button>
        { this.state.show ? <Counter /> : null}
      </div>
    );
  }
}
