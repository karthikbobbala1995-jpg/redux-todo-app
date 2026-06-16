import {
    Box,
    Button,
    Container,
    Link,
    Paper,
    TextField,
    Typography
} from "@mui/material";
import { useEffect, useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";

const Login = () => {
    const navigate = useNavigate()
    const [formValues,setFormValues] = useState({
        userName:'',
        password:''
    });
    const [users,setUsers] = useState(null);
    useEffect(()=>{
     const fetchData = async () => {
        try {
            const response = await fetch('http://localhost:3000/users');
            const data = await response.json();
            setUsers(data)
        } catch(err) {
            console.log(err)
        }
     }
     fetchData();
    },[])
    const handleChange = (e) => {
        // setFormValues((e)=>{
        //     [e.target.name] : e.target.value
        // })
        setFormValues((prev)=>({
            ...prev,
            [e.target.name] : e.target.value
        }))
    }
    const handleSubmit = (e) => {
     e.preventDefault();
     console.log('[29]',formValues)
     const findUser = users.some((user)=> user.userName === formValues.userName && user.password === formValues.password);
     console.log('[44]',findUser)
     if(findUser){
        localStorage.setItem('isLogged',true)
        navigate('/dashboard')
     }
    }
    return (
        <Container maxWidth="sm">
            <Box
                sx={{
                    minHeight: "100vh",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                }}
            >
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
                        gutterBottom
                    >
                        Login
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
                            label="Username"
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
                            name="password"
                            fullWidth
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
                            Login
                        </Button>

                        <Typography variant="body2" sx={{ mt: 1 }}>
                            Not registered?{" "}
                            <Link
                                component={RouterLink}
                                to="/register"
                                underline="hover"
                            >
                                Register here
                            </Link>
                        </Typography>
                    </Box>
                </Paper>
            </Box>
        </Container>
    );
};

export default Login;