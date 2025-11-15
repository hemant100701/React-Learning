import { createSlice,nanoid } from "@reduxjs/toolkit";

const initialState = {
    todos:[{id:'123',text:'Hello World'}]  // here state represent the current values in the todos.
};
const TodoSlice = createSlice({
    name:'Todo',
    initialState,
    reducers:{
        addTodo:(state,action)=>{
            const Todo = {id:nanoid(),text:action.payload}; //action.payload represents the data you pass when you dispatch an action.
            state.todos.push(Todo);
        },
        removeTodo:(state,action)=>{
            state.todos = state.todos.filter((todo)=>todo.id!==action.payload);
        }
    }
})
export const {addTodo,removeTodo} = TodoSlice.actions;
export default TodoSlice.reducer;