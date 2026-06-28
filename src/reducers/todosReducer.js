import { v4 as uuidv4 } from "uuid";



export default function reducer(CurrentTodos, action) {
    switch(action.type){
        case  "added" : {
            const newTodo = {
                id: uuidv4(),
                title: action.payload.newTitle,
                details: "",
                isCompleted: false,
            };
            
            const updatedTodos = [...CurrentTodos, newTodo];
            localStorage.setItem("todos", JSON.stringify(updatedTodos));
            return (updatedTodos) ;
            };
        case "deleted" : {
            const updatedTodos = CurrentTodos.filter((t) => {
			    return t.id != action.payload.id;
            });
            localStorage.setItem("todos", JSON.stringify(updatedTodos));
            return updatedTodos
            }
            //عشان تعرف الغلط فين 
        default: {
            throw Error(`unknown Action  =>  ${action.type}`) 
        }

        case "updated" : {
            const updatedTodos = CurrentTodos.map((t) => {
			if (t.id == action.payload.id) {
				return {
					...t,
					title: action.payload.title,
					details: action.payload.details,
				};
			} else {
				return t;
			}
		})

		localStorage.setItem("todos", JSON.stringify(updatedTodos));
		return updatedTodos
        }

        case "get" : {
        const storageTodos = JSON.parse(localStorage.getItem("todos")) ?? [];
		return storageTodos
	    }

        case "toggleCompleted" :{
        const updatedTodos = CurrentTodos.map((t) => {
			if (t.id == action.payload.id) {
                const updatedTodo = {
                    ...t, isCompleted: !t.isCompleted
                }
                return updatedTodo
            }
			return t;
		});
		localStorage.setItem("todos", JSON.stringify(updatedTodos));
        return updatedTodos
	}
    }
    return []
}