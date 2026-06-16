import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface StudentsData {
    id:string,
    studentName:string,
    address:string,
    phoneNumber:string,
    class:string
}
interface StudentState {
    students: StudentsData[]
}

const initialState:StudentState = {
    students:[]
}

const studentSlice = createSlice({
    name:'students',
    initialState:initialState,
    reducers:{
         addStudent: (state, action: PayloadAction<StudentsData>) => {
         state.students.push(action.payload);
         },
         deleteStudent:(state,action)=>{
            state.students = state.students.filter((id)=> id.id !== action.payload)
         }
    }
})
export const studentActions = studentSlice.actions;
export default studentSlice.reducer;