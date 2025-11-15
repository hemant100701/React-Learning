import {React, createContext,useContext,useState} from 'react'

export const ToDoContext = createContext(
    {
        ToDos:[{
            id:'',
            ToDo:'Write ToDo...',
            Completed: false
        }],
        AddToDo: (ToDo)=>{},
        UpdateToDo:(id,ToDo)=>{},
        DeleteToDo:(id)=>{},
        toggleComplete:(id)=>{}
    }
)

export const ToDoContextProvider = ToDoContext.Provider;

export const useToDo = ()=>{
    return (useContext(ToDoContext));
}