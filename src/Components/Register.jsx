import { Box, Button, Container, Paper, TextField, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
    const navigate = useNavigate();
 const [formValues,setFormValues] = useState({
    firstName:'',
    lastName:'',
    userName:'',
    password:''
 });

 const handleChange = e => {

    setFormValues((prev) => {
        const updatedValues = {
            ...prev,
            [e.target.name]: e.target.value
        };

        return {
            ...updatedValues,
            userName: updatedValues.firstName + updatedValues.lastName
        };
    });
 }
 const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(formValues)
    const response = await fetch('http://localhost:3000/users',{
        method:'POST',
        headers:{
            'Content-Type':'application/json'
        },
        body:JSON.stringify(formValues)
    });
    const data = await response.json();
    setFormValues({
        firstName:'',
        lastName:'',
        userName:'',
        password:''
    })
    setTimeout(()=>{
      navigate('/login')
    },1000)

 }
    return (
        <>
            <Container maxWidth="sm">
                <Box sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    minHeight: '100vh',
                    justifyContent: "center",
                    alignItems: "center",
                }}>
                    <Paper
                        elevation={3}
                        sx={{
                            width: "100%",
                            p: 4,
                            borderRadius: 2,
                        }}
                    >
                        <Typography
                            variant="h5"
                            fontWeight="bold"
                            gutterBottom>
                            Register
                        </Typography>
                        <Box
                            component="form"
                            sx={{
                                display: "flex",
                                flexDirection: "column",
                                gap: 2,
                                mt: 2,
                            }}
                        >
                            <TextField
                                label="First Name"
                                variant="outlined"
                                fullWidth
                                name="firstName"
                                value={formValues.firstName}
                                onChange={handleChange}
                            />
                               <TextField
                                label="Last Name"
                                variant="outlined"
                                fullWidth
                                name="lastName"
                                value={formValues.lastName}
                                onChange={handleChange}
                            />
                               <TextField
                                label="User Name"
                                variant="outlined"
                                fullWidth
                                name="userName"
                                value={formValues.userName}
                                onChange={handleChange}
                            />
                            <TextField
                                label="Password"
                                type="password"
                                variant="outlined"
                                fullWidth
                                name="password"
                                value={formValues.password}
                                onChange={handleChange}
                            />

                            <Button
                                type="submit"
                                variant="contained"
                                sx={{
                                    alignSelf: "flex-start",
                                    mt: 1,
                                }}
                                onClick={handleSubmit}
                            >
                                Register
                            </Button>


                        </Box>
                    </Paper>

                </Box>
            </Container>
        </>
    )
}
export default Register;