import { useState } from "react";

import { db }  from '../../../firebase';

import { doc, getDoc, setDoc } from "firebase/firestore";

import { Grid, Text, Input, Button, Image, Modal, Row } from '@nextui-org/react';
import ScrollFadeComponent from '../ScrollFadeComponent';

const PreSignUpForm = () => {

  const [email, setEmail] = useState('');
  const [open, setOpen] = useState(false);
  const [alert, setAlert] = useState(false);

  const isEmailValid = (email) => {
    // Using simple validation for brevity.
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return regex.test(email);
  }
  
  const handleSignUp = async () => {
    if (!isEmailValid(email)) {
      setAlert('Invalid email!');
      setOpen(true);
      return;
    }
    
    const userRef = doc(db, 'preLaunchSignUps', email);
    const docSnap = await getDoc(userRef);
  
    if (docSnap.exists()) {
      setAlert('You have already signed up for updates!');
      setOpen(true)
    } else {
      try {
        await setDoc(userRef, {
          email: email,
          timestamp: new Date()
        });
  
        setAlert('You are signed up for updates!');
        setOpen(true)
      } catch (error) {
          setAlert('Error writing document: ', error);
          setOpen(true)
      }
    }
  };
  

  return (
    
      <Grid.Container id='preSignUpForm_section'>
          <div className='appMaxWidth'>
          <Grid.Container justify="center" alignContent='center' alignItems='center' direction='column' css={{padding: '$20 $10', minHeight: '75vh'}}>
            <Grid xs={12} align='center' css={{paddingTop: '$20'}} direction='column'>
              <ScrollFadeComponent delayTime="4">
                <Image
                    src="/images/storySpinnerAI_logo_full_white.svg"
                    alt="StorySpinnerAI"
                    css={{mb: '$10'}}
                    width={'300px'}
                  />
                </ScrollFadeComponent>
                <ScrollFadeComponent delayTime="5">
                  <div style={{height: '1px', width: '80%', backgroundColor: 'white', marginBottom: '30px', marginTop: '15px'}}></div>
                </ScrollFadeComponent>
              <ScrollFadeComponent delayTime="6">
                <Text
                  h2
                  css={{
                    display: 'flex',
                    alignItems: 'center',
                    color: '$white',
                    fontWeight: 'bold',
                    mb: '$12'
                  }}>
                    Be notified when we launch!
                </Text> 
              </ScrollFadeComponent>
            </Grid>
            <Grid xs={9} sm={7} md={5} lg={3} css={{paddingBottom: '$20', width: "100%"}} justify='center' direction='column'>
              <ScrollFadeComponent delayTime="4" styles={{width: '100%'}}>
                <Input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} css={{width: '100%'}} aria-label="Email Input" />
              </ScrollFadeComponent>
              <ScrollFadeComponent delayTime="5" styles={{width: '100%'}}>
                <Button
                  color="primary"
                  onPress={handleSignUp}
                  css={{ marginTop: '15px', width: '100%' }}
                  >
                  Sign Up For Updates
                </Button>
              </ScrollFadeComponent>
            </Grid>
          </Grid.Container>
        </div>

        {/* Modal for successful email submit */}

        <Modal size="sm" open={open}>
          <Modal.Header>
            <Text h3>Message</Text>
          </Modal.Header>
          <Modal.Body>
            <Grid.Container justify="center">
              <Text b>{alert ? alert : ''}</Text>
            </Grid.Container>
          </Modal.Body>
          <Modal.Footer>
            <Row justify="center">
              <Button size="sm" onPress={() => setOpen(false)}>Close</Button>
            </Row>
          </Modal.Footer>
        </Modal>
        
      </Grid.Container>
  );
};

export default PreSignUpForm;
