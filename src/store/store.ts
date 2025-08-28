// src/store/store.ts
import { createStore } from "redux";
import counterReducer from "../store/reducer";

export const store = createStore(counterReducer);

// handy type for mapStateToProps
export type RootState = ReturnType<typeof store.getState>;
