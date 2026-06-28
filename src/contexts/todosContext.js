import { createContext, useContext, useReducer } from "react";
import reducer from "../reducers/todosReducer";

export const TodosContext = createContext([]);
export const DipatchContext = createContext(null);


const TodosProvider = ({children}) => {
    const [todos, dispatch] = useReducer(reducer, [])
    return (
        <TodosContext.Provider value={todos}>
            <DipatchContext.Provider value={dispatch}>
                {children}  
            </DipatchContext.Provider>
        </TodosContext.Provider>
    )
}

export const useTodosDispatch = () => {
    return useContext(DipatchContext)
}

export default TodosProvider;



