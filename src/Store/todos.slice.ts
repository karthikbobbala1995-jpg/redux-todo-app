import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";


export const  FetchTodos = createAsyncThunk('fetchTodos',async () => {
    const response = await fetch('https://dummyjson.com/todos');
    const data = await response.json();
    return data;
})
const TodoSlice = createSlice({
    name:'todos',
    initialState:{
        loading:false,
        data:[],
        isError:false
    },
    reducers:{},
    extraReducers:(builder)=>{
     builder.addCase(FetchTodos.pending , (state,action)=>{
        state.loading = true
     }),
     builder.addCase(FetchTodos.fulfilled,(state,action)=>{
        state.loading = false;
        state.data = action.payload;
     }),
     builder.addCase(FetchTodos.rejected,(state,action)=>{
        state.isError = true
     })
    }
})
export default TodoSlice.reducer