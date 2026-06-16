import { Box, Button, Container, Paper, TextField, Typography } from "@mui/material";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { studentActions } from "../Store/students.slice";
import { useNavigate } from "react-router-dom";

const Add = () => {
  const [formValues,setFormValues] = useState({
    studentName:'',
    phoneNumber:'',
    address:'',
    class:''
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();
    const handleSubmit =(e)=>{
        e.preventDefault();
       const payload = {
        id: Date.now(),
        ...formValues
       }
        console.log(payload)
        dispatch(studentActions.addStudent(payload));
        navigate('/')
    }
    const handleChange = (e) => {
     setFormValues({
    ...formValues,
    [e.target.name]: e.target.value,
  });
    }
    return (
        <Container maxWidth="sm" sx={{ mt: 5 }}>
            <Paper elevation={4} sx={{ p: 4, borderRadius: 3 }}>
                <Typography>Add Student</Typography>

            <Box component="form"
                onSubmit={handleSubmit}
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 3,
                    mt: 2,
                }}>
                <TextField
                    label="Student Name"
                    name="studentname"
                    value={formValues.studentName}
                    onChange={handleChange}
                    name="studentName"
                    fullWidth
                    required
                ></TextField>
                <TextField
                    label="Phone Number"
                    name="phoneNumber"
                     value={formValues.phoneNumber}
                      onChange={handleChange}
                    name="phoneNumber"
                    fullWidth
                    required
                />
                <TextField
                    label="Address"
                    name="address"
                    value={formValues.address}
                     onChange={handleChange}
                    name="address"
                    fullWidth
                    multiline
                    rows={3}
                    required
                />

                <TextField
                    label="Class"
                    name="class"
                    value={formValues.class}
                     onChange={handleChange}
                    name="class"
                    fullWidth
                    required
                />
                <Button
                    type="submit"
                    variant="contained"
                    size="large"
                >
                    Submit
                </Button>
            </Box>
                </Paper>
        </Container>
    )
}
export default Add;