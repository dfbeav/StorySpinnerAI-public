// pages/paymentOptions.js
import { useState, useEffect } from "react";
import { db, auth } from "../../firebase";
import { doc, onSnapshot } from "firebase/firestore";
import { getFunctions, httpsCallable } from "firebase/functions";
import { useRouter } from 'next/router'
import { Text, Grid, Row, Button, Container, Spacer, Input, Modal, Card } from "@nextui-org/react";
import withAuth from "../components/withAuth";
import NavigationApp from "../components/navigationApp";
import PriceCards from '../components/pricing/priceCards';

const paymentOptions = () => {

  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const fetchUserData = () => {
      const userRef = doc(db, "users", auth.currentUser.uid);
      const unsubscribe = onSnapshot(userRef, async (docSnapshot) => {
        if (docSnapshot.exists()) {
          setUserData(docSnapshot.data());
        }
      });
  
      // Cleanup
      return () => {
        unsubscribe();
      };
    };
  
    fetchUserData();

  }, []);

  const [showModal, setShowModal] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ text: "Submit", disabled: false, status: false });

  const router = useRouter()

  // Update the handleSubmitAccessCode function
  const handleSubmitAccessCode = async (accessCode) => {
    setSubmitStatus({ text: "Searching...", disabled: true, status: false });

    const functions = getFunctions();
    const validateAccessCode = httpsCallable(functions, "validateAccessCode");

    try {
      const result = await validateAccessCode({ accessCode });

      if (result.data.valid) {
        setSubmitStatus({ text: "Redirecting in 5s", disabled: true, status: true, response: result.data.accessCode });
        setValidationStatus({ color: "$success", message: "Valid Code", icon: 'ri-checkbox-blank-circle-fill' });

        
        setTimeout(() => {
          //redirec to main app page
          router.push("/storyspinnerai");
        }, 5000);
        
      } else {
        setSubmitStatus({ text: "Submit", disabled: false, status: false });
        setValidationStatus({ color: "$error", message: "Invalid Code", icon: 'ri-checkbox-blank-circle-fill' });

      }
    } catch (error) {
      console.error("Error submitting access code:", error);
      setSubmitStatus({ text: "Submit", disabled: false, status: false });
      setValidationStatus({ color: "$error", message: "Error occurred", icon: 'ri-checkbox-blank-circle-fill'});
    }
  };

  // Add a new state variable to store the validation status
  const [validationStatus, setValidationStatus] = useState({ color: "$gray600", message: "Code Verified", icon: 'ri-checkbox-blank-circle-line' });  

  return (
    <>
      <NavigationApp userData={userData} />
    
      <div className="appMaxWidth">
        <Container style={{
            minHeight: '80vh',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Grid xs={12} wrap="wrap" justify="center">
            <Grid>
              <Grid.Container>
                <Grid xs={12} justify="center">
                  <Text h1 style={{marginBottom: '0'}}>📖</Text>
                </Grid>
                <Grid xs={12} justify="center">
                  <Text h2 style={{marginBottom: '25px'}}>Purchase Storybook Credits</Text>
                </Grid>
              </Grid.Container>

              {/* PRICE CARDS */}
              <PriceCards />

              <Spacer y={2}></Spacer>
              
              <Grid.Container>
                <Grid xs={12} style={{display: 'inline-flex'}}>
                    <Card.Divider>OR</Card.Divider>
                </Grid>
              </Grid.Container>

              <Spacer y={2}></Spacer>

              <Grid.Container>
                <Grid xs={12} justify="center">
                    <Button
                      bordered onClick={() => setShowModal((prevState) => !prevState)}>Enter Access Code &gt;</Button>
                </Grid>
              </Grid.Container>

              <Modal open={showModal} onClose={() => setShowModal(false)}>
                <Modal.Header>
                  <Text h3>
                    Enter Access Code
                  </Text>
                  </Modal.Header>
                <Modal.Body style={{paddingTop: 0}}>
                  <Row style={{alignItems: 'center', justifyContent: 'center' }}>
                      <Text
                        h5
                        size="1rem"
                        color={validationStatus.color}
                        style={{marginBottom: '0', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                      >
                        <i className={validationStatus.icon} style={{fontSize: '80%', marginRight: '5px'}}></i>
                        {validationStatus.message}
                      </Text>
                  </Row>
                  <Row>
                    <Input
                      id="access-code-input"
                      size="lg" 
                      bordered
                      placeholder="Enter your access code"
                      width="100%"
                    />
                  </Row>
                  {submitStatus.status ? (
                    <Row style={{justifyContent: 'center'}}>
                      <Text h5 className="fade-in-top-0" style={{marginTop: '10px', marginBottom: '0',}}>Credits: { submitStatus.response.credits } 🎉</Text>
                    </Row> 
                  ) : null }
                </Modal.Body>
                <Modal.Footer>
                  <Row justify="center">
                    <Button
                      size="sm"
                      disabled={submitStatus.disabled}
                      onClick={() => {
                        const inputElement = document.querySelector("#access-code-input");
                        handleSubmitAccessCode(inputElement.value);
                      }}
                    >
                      {submitStatus.text === "Searching..." && (
                        <i className="ri-loader-4-line rotate-center" style={{fontSize: '90%', marginRight: '5px'}}></i>
                      )}
                      {submitStatus.text}
                    </Button>
                  </Row>
                </Modal.Footer>
              </Modal>
            </Grid>
          </Grid>
        </Container>
      </div>
    </>
  );
};

export default withAuth(paymentOptions);
