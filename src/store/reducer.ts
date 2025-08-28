// src/store/reducer.ts
import type { CounterAction } from "../store/action";
import { INCREMENT, DECREMENT } from "../store/action";

export interface CounterState {
  count: number;
}

const initialState: CounterState = { count: 0 };

export default function counterReducer(
  state: CounterState = initialState,
  action: CounterAction
): CounterState {
  switch (action.type) {
    case INCREMENT:
      return { count: state.count + 1 };
    case DECREMENT:
      return { count: state.count - 1 };
    default:
      return state;
  }
}
