import { Button, Container, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { studentActions } from "../Store/students.slice";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { fetchUsers } from "../Store/Users.thunk";

const Dashboard = () => {
 const studentsData = useSelector(
  (state) => state.studentReducer.students
);
const {users,loading,error} = useSelector((state)=> state.users);
const dispatch = useDispatch();
const navigate = useNavigate();

const handleDelete = (item) => {
  dispatch(studentActions.deleteStudent(item))
};
const handleUpdate = () => {
navigate('/update')
}
useEffect(()=>{
    dispatch(fetchUsers())
},[dispatch]);

if(loading) return <h3>Loading....</h3>;
if (error) return <h3>{error}</h3>;
  console.log('err',error)
    return (
        <>
            <Container maxWidth="lg" sx={{marginTop:'20px'}}>
                <TableContainer component={Paper}>
                    <Table sx={{ minWidth: 900 }}>
                        <TableHead>
                            <TableRow>
                                <TableCell>S.No</TableCell>
                                <TableCell>User Name</TableCell>
                                <TableCell>Phone Number</TableCell>
                                <TableCell>Email</TableCell>
                                <TableCell>Website</TableCell>
                                <TableCell>Action</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {users && users?.map((element, index) => (
                                <TableRow key={element.id}>
                                    <TableCell>{element.id}</TableCell>
                                    <TableCell>{element.name}</TableCell>
                                    <TableCell>{element.phone}</TableCell>
                                    <TableCell>{element.email}</TableCell>
                                    <TableCell>{element.website}</TableCell>
                                    <TableCell>
                                        <Button variant="contained" color="primary" onClick={handleUpdate}>
                                            Update
                                        </Button>
                                        <Button variant="contained" color="error" onClick={()=>handleDelete(element.id)}>
                                            Delete
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Container>
        </>
    )
}
export default Dashboard;