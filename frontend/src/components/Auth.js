import React, { useState } from 'react';
import { Container, Paper, TextField, Button, Typography, Alert } from '@mui/material';
import API from '../api';

const Auth = ({ onLogin }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [form, setForm] = useState({ username: '', password: '' });
    const [err, setErr] = useState('');

    const handle = async (e) => {
        e.preventDefault();
        try {
            const path = isLogin ? '/login' : '/register';
            const { data } = await API.post(path, form);
            if (isLogin) { localStorage.setItem('token', data.token); onLogin(); }
            else { setIsLogin(true); alert("Registered!"); }
        } catch (e) { setErr("Failed to process request"); }
    };

    return (
        <Container maxWidth="xs" sx={{ mt: 8 }}>
            <Paper sx={{ p: 4 }}>
                <Typography variant="h5">{isLogin ? 'Login' : 'Register'}</Typography>
                {err && <Alert severity="error">{err}</Alert>}
                <form onSubmit={handle}>
                    <TextField fullWidth label="Username" margin="normal" onChange={e => setForm({...form, username: e.target.value})} />
                    <TextField fullWidth type="password" label="Password" margin="normal" onChange={e => setForm({...form, password: e.target.value})} />
                    <Button fullWidth variant="contained" type="submit" sx={{ mt: 2 }}>{isLogin ? 'Login' : 'Sign Up'}</Button>
                    <Button fullWidth onClick={() => setIsLogin(!isLogin)}>{isLogin ? 'Create Account' : 'Back to Login'}</Button>
                </form>
            </Paper>
        </Container>
    );
};
export default Auth;