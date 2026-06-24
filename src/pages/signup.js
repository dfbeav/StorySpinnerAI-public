import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase";
import { Button, Input, Grid, Text, Card, Container, Link } from '@nextui-org/react';
import Navigation from './navigation';
import { useRouter } from 'next/router'


const SignUp = () => {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const isValidEmail = (email) => {
    const emailRegex = /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/;
    return emailRegex.test(email);
  };

  const isValidPassword = (password) => {
    // Minimum 8 characters, at least one letter and one number
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[\x20-\x7E]{8,}$/;
    return passwordRegex.test(password);
  };

  const handleSignUp = async (e) => {
    //remove any errors
    setError(null);

    e.preventDefault();
    if (!isValidEmail(email)) {
      setError("Invalid email address");
      return;
    }

    if (!isValidPassword(password)) {
      setError("Invalid password. Must be at least 8 characters, including one letter and one number.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      setSuccess(true);
      setTimeout(() => {
        router.push("/paymentOptions");
      }, 5000);
    } catch (error) {
      console.error("Error creating user:", error);
      //Remove 'firebase' from error message
      let errorMessage = error.message.replace("Firebase: ", "");
      setError(errorMessage);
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
        {success ? (

          <Grid xs={12} alignItems="center" direction="column">
            <Grid xs={12}>
              <Text h2>🎉 Successfully signed up!</Text>
            </Grid>
            <Grid xs={12} direction="column" alignItems="center">
              <Text h5>You will now be automatically redirected to the payment options page. </Text>
              <Text h6>Or <Link href="/paymentOptions">click here</Link></Text>
            </Grid>
          </Grid>

        ) : (

          <Grid xs={12} sm={6} md={4} lg={3} wrap="wrap">
            <Grid>
              <Grid.Container>
                <Grid xs={12} justify="center">
                  <Text>Gain Access to a Preview of</Text>
                </Grid>
                <Grid xs={12} justify="center">
                  <Text h3>StorySpinnerAI</Text>
                </Grid>
              </Grid.Container>
              
              <Grid.Container>
                <Grid xs={12}>
                  <Card.Divider></Card.Divider>
                </Grid>
              </Grid.Container>

              <Grid.Container>
                <Grid xs={12}>
                  <form onSubmit={handleSignUp}>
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
                    <Input
                      label="Confirm Password"
                      type="password"
                      placeholder="Confirm Password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      css={{ width: '100%', padding: '1rem' }}
                    />
                    <Grid align="center">
                      {error && <Text color="error">{error}</Text>}
                    </Grid>
                    <Button type="submit" css={{ width: '100%', marginTop: '2rem' }}>Sign Up</Button>
                  </form>
                </Grid>
              </Grid.Container>
              <Text css={{textAlign: 'center'}}>
                <Link href="/login" css={{mt: '$5'}}>
                  Already have an account? Log in instead...
                </Link>
              </Text>
            </Grid>
          </Grid>
        )}
        </Container>
    </>
  );
};

export default SignUp;
