import React, { useState } from "react";
import { TextField, Button, Box, Typography, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!username || !password) {
            setError("Please fill in all fields.");
            return;
        }

        try {
            // ✅ API CALL: forumLogin.php
            const response = await fetch("http://hyeumine.com/forumLogin.php", {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                },
                body: new URLSearchParams({
                    username: username,
                    password: password,
                }),
            });

            const text = await response.text(); // <- get raw text first
            console.log("Raw login response:", text);

            let data;

            try {
                data = JSON.parse(text);
            } catch {
                data = text;
            }

            if (
                !data ||
                data === false ||
                data === "false" ||
                !data.success ||
                !data.user ||
                !data.user.id
            ) {
                setError("Invalid username or password.");
                return;
            }

            setError("");
            alert("Login successful!");
            localStorage.setItem("user", JSON.stringify(data.user));
            navigate("/forum");
        } catch (err) {
            console.error("Error during login:", err);
            setError("An error occurred. Please try again.");
        }
    };




    return (
        <Box
            sx={{
                height: "100vh",
                width: "100vw",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                bgcolor: "#1b1b1c",
            }}
        >
            <Paper
                elevation={3}
                sx={{
                    p: 4,
                    width: "100%",
                    maxWidth: 400,
                    textAlign: "center",
                    borderRadius: 3,
                    bgcolor: "#262829",
                }}
            >
                <Typography variant="h5" mb={2} sx={{color:'white'}}>
                    Login
                </Typography>

                <form onSubmit={handleSubmit}>
                    <TextField
                        fullWidth
                        label="Username"
                        InputLabelProps= {{
                            style: {color: '#747474ff'},
                        }}
                        variant="outlined"
                        margin="normal"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        sx={{
                            bgcolor:"#323233",
                            "& .MuiInputBase-input": { color: "white" },
                            "& .MuiOutlinedInput-notchedOutline": { borderColor: "#555" },
                            "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#777" },
                            "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "#bbb" },
                            "& .MuiInputBase-input::placeholder": { color: "#aaa" },                            
                        }}

                    />

                    <TextField
                        fullWidth
                        label="Password"
                        InputLabelProps= {{
                            style: {color: '#747474ff'},
                        }}
                        type="password"
                        variant="outlined"
                        margin="normal"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}

                        sx={{
                            bgcolor:"#323233",
                            "& .MuiInputBase-input": { color: "white" },
                            "& .MuiOutlinedInput-notchedOutline": { borderColor: "#555" },
                            "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#777" },
                            "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "#bbb" },
                            "& .MuiInputBase-input::placeholder": { color: "#aaa" },                            
                        }}                        
                    />

                    {error && (
                        <Typography color="error" variant="body2" mt={1}>
                            {error}
                        </Typography>
                    )}

                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        fullWidth
                        sx={{ mt: 3, py: 1 }}
                    >
                        LOGIN
                    </Button>

                    <Button
                        variant="outlined"
                        color="primary"
                        fullWidth
                        sx={{ mt: 2, py: 1 }}
                        onClick={() => navigate("/register")}
                    >
                        REGISTER
                    </Button>

                </form>
            </Paper>
        </Box>
    );
}
