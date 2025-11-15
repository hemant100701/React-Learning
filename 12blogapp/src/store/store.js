import {configureStore} from '@reduxjs/toolkit';
import Authslice from './authSlice'

export const store = configureStore({
    reducer:{
        auth:Authslice
    }
});

export default store;