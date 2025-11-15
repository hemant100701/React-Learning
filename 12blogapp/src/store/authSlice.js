import { createSlice} from '@reduxjs/toolkit';
import { react } from 'react';

const initialState = {
    status:false,
    userdata : null
}

const Authslice = createSlice(
    {
        name:'auth',
        initialState,
        reducers:{
            login:(state,actions)=>{
                state.status  = true;
                state.userdata = actions.payload;
            },
            logout:(state)=>
            {
                state.status = false;
                state.userdata = null;
            }
        }
    }
)

export const {login,logout} = Authslice.actions;
export default Authslice.reducer;
