import { Component } from "react";

type ClassCounterState = {
  count: number;
};

export default class ClassCounter extends Component<{}, ClassCounterState> {
  state: ClassCounterState = {
    count: 0,
  };

  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  decrement = () => {
    this.setState({ count: this.state.count - 1 });
  };

  render() {
    return (
      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <h2>Class Component</h2>
        <p>Поточне значення: {this.state.count}</p>
        <button onClick={this.increment}>Збільшити</button>
        <button onClick={this.decrement}>Зменшити</button>
      </div>
    );
  }
}