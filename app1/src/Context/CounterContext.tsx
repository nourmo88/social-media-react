import { createContext, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";

interface CounterContextType {
    counter: number;
    setCounter: Dispatch<SetStateAction<number>>;
}

export const CounterContext = createContext<CounterContextType>({
    counter: 0,
    setCounter: () => { }
});

interface CounterContextProviderProps {
    children: ReactNode;
}

export default function CounterContextProvider({ children }:CounterContextProviderProps) {
    const [counter, setCounter] = useState<number>(0);

    return <CounterContext.Provider value={{ counter, setCounter }}>
        {children}
    </CounterContext.Provider>

}