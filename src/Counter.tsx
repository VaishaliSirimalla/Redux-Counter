// src/Counter.tsx
import { Component } from "react";
import { connect } from "react-redux";
import { increment, decrement } from "../src/store/action";
import type { RootState } from "../src/store/store";

const mapStateToProps = (state: RootState) => ({ count: state.count });
const mapDispatchToProps = { increment, decrement };

// infer the prop types simply
type Props = ReturnType<typeof mapStateToProps> & typeof mapDispatchToProps;

class Counter extends Component<Props> {
  render() {
    const { count, increment, decrement } = this.props;
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>Counter: {count}</h1>
        <button onClick={increment} style={{ marginTop: "10px" }}>
          +
        </button>
        <button onClick={decrement} style={{ marginLeft: 8 }}>
          -
        </button>
      </div>
    );
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(Counter);