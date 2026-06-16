import { configureStore } from "@reduxjs/toolkit";
import studentReducer from './students.slice';
import UsersReducer from './Users.slice';
import TodosReducer from './todos.slice'
const Store = configureStore({
    reducer:{
        studentReducer:studentReducer,
        users: UsersReducer,
        todosReducer:TodosReducer
    }
})
export  default Store