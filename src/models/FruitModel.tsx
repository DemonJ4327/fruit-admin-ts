import { createContext, useContext, useReducer } from "react";
import type { ReactNode } from "react";

export {}; // ← 必须放在 import 后面

// 1. interface
export interface Fruit {
  id: number;
  name: string;
}

// ----------------------------
// 2. 状态类型
// ----------------------------
interface FruitState {
  list: Fruit[];
}

// ----------------------------
// 3. Action 类型
// ----------------------------
type FruitAction =
  | { type: "add"; payload: string }
  | { type: "delete"; payload: number };

// ----------------------------
// 4. 初始状态
// ----------------------------
const initialState: FruitState = {
  list: [
    { id: 1, name: "🍎 Apple" },
    { id: 2, name: "🍌 Banana" },
    { id: 3, name: "🍊 Orange" },
  ],
};

// ----------------------------
// 5. Reducer
// ----------------------------
function fruitReducer(state: FruitState, action: FruitAction): FruitState {
  switch (action.type) {
    case "add":
      return {
        ...state,
        list: [...state.list, { id: Date.now(), name: action.payload }],
      };

    case "delete":
      return {
        ...state,
        list: state.list.filter((f) => f.id !== action.payload),
      };

    default:
      return state;
  }
}

// ----------------------------
// 6. Context 类型
// ----------------------------
interface FruitContextType {
  list: Fruit[];
  add: (name: string) => void;
  remove: (id: number) => void;
}

// ----------------------------
// 7. 创建 Context
// ----------------------------
const FruitContext = createContext<FruitContextType | null>(null);

// ----------------------------
// 8. Provider（全局状态提供者）
// ----------------------------
export function FruitProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(fruitReducer, initialState);

  const add = (name: string) => dispatch({ type: "add", payload: name });
  const remove = (id: number) => dispatch({ type: "delete", payload: id });

  return (
    <FruitContext.Provider value={{ list: state.list, add, remove }}>
      {children}
    </FruitContext.Provider>
  );
}

// ----------------------------
// 9. Hook —— 让页面使用模型
// ----------------------------
export function useFruitModel() {
  const ctx = useContext(FruitContext);
  if (!ctx) throw new Error("useFruitModel must be used inside FruitProvider");
  return ctx;
}