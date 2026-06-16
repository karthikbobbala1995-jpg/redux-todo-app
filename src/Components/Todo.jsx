import { useDispatch, useSelector } from "react-redux";
import { FetchTodos } from "../Store/todos.slice";

const Todo = () => {
    const dispatch = useDispatch();
    const state = useSelector(state => state.todosReducer);

    if(state.loading){
        return (
            <>
            <div style={{display:'flex',justifyContent:'center',marginTop:'30px'}}>
                <h4>Loading....</h4>
            </div>
            </>
        )
    }
    return (
        <>
        <div style={{display:'flex',justifyContent:'center',marginTop:'50px'}}>
        <button onClick={(e)=> dispatch(FetchTodos())}>Fetch todos</button>
        </div>
            <div style={{marginTop:'40px',display:'flex',flexDirection:'column',alignItems:'center'}}>
            {
                state.data && state?.data?.todos?.map((e)=> <li>{e?.todo}</li>)
            }
           </div>
           </>
    )
}
export default Todo;