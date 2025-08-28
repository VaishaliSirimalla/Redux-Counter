// src/store/actions.ts
export const INCREMENT = "INCREMENT";
export const DECREMENT = "DECREMENT";

export type CounterAction = { type: typeof INCREMENT } | { type: typeof DECREMENT };

export const increment = (): CounterAction => ({ type: INCREMENT });
export const decrement = (): CounterAction => ({ type: DECREMENT });
