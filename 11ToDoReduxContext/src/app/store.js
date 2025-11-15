import {configureStore} from '@reduxjs/toolkit';
import Todoreducer from '../features/Todo/TodoSlice'
export const store = configureStore({
    reducer:Todoreducer
});