// login.js

import { useState } from "react";
import { useRouter } from "next/router";
import { signInWithEmailAndPassword, sendPasswordResetEmail } from "firebase/auth";
import { app, auth } from "../../firebase";
import { Button, Container, Input, Grid, Text, Card, Link } from '@nextui-org/react';

import Navigation from './navigation';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const router = useRouter();


  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      
      router.push("/storyspinnerai");

    } catch (err) {
      err.message = err.message.replace("Firebase: ", "");
      setError(err.message);
    }
  };


  const handleForgotPassword = async (e) => {
    e.preventDefault();
    try {
      await sendPasswordResetEmail(auth, email);
      setError("Password reset link has been sent to your email.");
    } catch (err) {
      //remove "Firebase:" from error message
      err.message = err.message.replace("Firebase: ", "");
      setError(err.message);
    }
  };


  return (
    <>
      <Navigation />

      <Container style={{
          minHeight: '80vh',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}>

        <Grid xs={12} sm={6} md={4} lg={3} direction="column">
          <Grid xs={12} wrap="wrap">
            <Grid.Container>
              <Grid xs={12} justify="center">
                <Text h3>Login</Text>
              </Grid>
            </Grid.Container>
          </Grid>
          <Grid xs={12} wrap="wrap">
            <Grid.Container>
              <Grid xs={12}>
                <Card.Divider></Card.Divider>
              </Grid>
            </Grid.Container>
          </Grid>
          <Grid xs={12} wrap="wrap">
            <Grid.Container>
              <Grid xs={12}>
                <form onSubmit={handleLogin}>
                  <Input
                    label="Email"
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    css={{ width: '100%', padding: '1rem' }}
                  />
                  <Input
                    label="Password"
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    css={{ width: '100%', padding: '1rem' }}
                  />
                  {error && <Text bold css={{w: '100%', textAlign: 'center'}} color="error">{error}</Text>}
                  <Button type="submit" css={{ width: '100%', marginTop: '2rem' }}>Login</Button>
                </form>
              </Grid>
            </Grid.Container>
          </Grid>
          <Grid xs={12} wrap="wrap" justify="center">
            <Text>
              <Link href="#" onClick={handleForgotPassword} css={{mt: '$5'}}>
                Forgot your password?
              </Link>
            </Text>
          </Grid>
        </Grid>
      </Container>
    </>
  );
};

export default Login;