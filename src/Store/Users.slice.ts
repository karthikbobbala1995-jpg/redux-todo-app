import { createSlice } from "@reduxjs/toolkit";
import { fetchUsers } from "./Users.thunk";

const initialState:any = {
    users:[],
    loading:false,
    error:null

}
const UsersSlice = createSlice({
    name:'Users',
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder.addCase(fetchUsers.pending,(state)=>{
            state.loading = true
        }),
        builder.addCase(fetchUsers.fulfilled,(state,action)=>{
        state.loading = false,
        state.users = action.payload;
        }),
        builder.addCase(fetchUsers.rejected,(state,action)=>{
            state.loading = false,
            state.error = action.error.message
        })
    }
})
export default UsersSlice.reducer;