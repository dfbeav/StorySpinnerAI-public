// pages/storyspinnerai.js
import { db, auth, functions }from "../../firebase";

import { useRouter } from "next/router";
import { Text, Grid, Container, Button, Row, Modal } from "@nextui-org/react";
import { useState, useEffect } from "react";
import { httpsCallable } from "firebase/functions";
import { doc, onSnapshot } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";

import React from "react";
import Head from 'next/head';
import NavigationApp from "../components/navigationApp";
import Storybook from "../components/storybook/storybook";


const createStorybook = () => {
  const [userData, setUserData] = useState(null);
  const [doesNotExist, setDoesNotExist] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [storybookData, setStorybookData] = useState(null);
  const [showNotSuitableModal, setShowNotSuitableModal] = useState(false);
  
  const router = useRouter();

  // Fetch user data
  useEffect(() => {
    const mainUnsubscribe = onAuthStateChanged(auth, (user) => {
      if (user && router.query.id !== undefined && auth.currentUser) {
        // References
        const storybookRef = doc(db, "users", auth.currentUser.uid.toString(), "inProgress", router.query.id.toString());
        const userRef = doc(db, "users", auth.currentUser.uid.toString());

        // Get inProgressBooksData
        const storybookUnsub = onSnapshot(storybookRef, async (docSnapshot) => {
            if (docSnapshot.exists()) {

              let bookData = docSnapshot.data();
                
              setStorybookData(bookData);

              if (!bookData.processing && !('pages' in bookData)) {
                const startStoryBeginning = httpsCallable(functions, "startStoryBeginning");

                try {
                  //processNextBookPart(prompt, bookId)
                  const storyData = await startStoryBeginning({bookData});

                  if (storyData.success) {
                    setStorybookData(storyData.data);
                  } else {
                    console.log("error", storyData.error);
                    
                  }

                } catch (error) {
                  console.log('error', error);
                }
              }

            } else {

              const storybookRef2 = doc(db, "users", auth.currentUser.uid.toString(), "completed", router.query.id.toString());

              // Get inProgressBooksData
              onSnapshot(storybookRef2, (docSnapshot2) => {
                  if (docSnapshot2.exists()) {
                      //redirect to readStorybook
                      router.push(`/readStorybook?id=${router.query.id}`);
                  } else {
                    setDoesNotExist(true);
                  }
              });

          }
        });

        // Get userData
        const userUnsub = onSnapshot(userRef, (docSnapshot) => {
            if (docSnapshot.exists()) {
                setUserData(docSnapshot.data());
            }
        });

        // Cleanup
        return () => {
            // Unsubscribe the listeners
            storybookUnsub();
            userUnsub();
        };
      }
    });
    // Cleanup
    return () => mainUnsubscribe();

  }, [router.query.id]);
   



  //Send Prompt to OpenAI
  const getStoryPart = async (prompt) => {

    if (storybookData.storyPart === 'middle') {
      storybookData.middlePrompt = prompt;
    } else if (storybookData.storyPart === 'ending') {
      storybookData.endingPrompt = prompt;
    } else if (storybookData.storyPart === 'title') {
      storybookData.title = prompt;
    }

    //Middle
    //Send for Next Story Part
    const processNextBookPart = httpsCallable(functions, "processNextBookPart");

    try {
      
      //processNextBookPart(prompt, bookId)
      const storyData = await processNextBookPart(storybookData, router.query.id);

      //if story is completed
      if (storyData.data.success === true && !('completed' in storyData.data) || storyData.data.success === "true" && ('completed' in storyData.data)) {
        //Set storybookData
        setStorybookData(storyData.data.completedStorybook);

      } else if (storyData.data.error === "notSuitable") {
        //showNotSuitableModal
        setShowNotSuitableModal(true);
      }

    } catch (error) {
      console.log('error', error);
    }
  }


const regenerateStorybook = async (storybookPart) => {
  //Send for Text
  const regenerateStorybook = httpsCallable(functions, "regenerateStorybook");
  const userId = auth.currentUser.uid;

  try {
    const storybook = await regenerateStorybook({storybookPart, userId, storybookData})

    if (storybook.data) {
      setStorybookData(storybook.data);
    }

  } catch (error) {
    console.log("error", error);
  }
}

  
  return (
    <div>
      <Head>
        {/* Add the Google Fonts link tag here */}
        <link href="https://fonts.googleapis.com/css2?family=Vollkorn:wght@400;700&display=swap" rel="stylesheet" />
      </Head>

      <NavigationApp userData={userData} />

      <div className="appMaxWidth">
        <Container className="mobilePaddingRemove" css={{mt: "$5"}}>
          <Grid.Container style={{minHeight: '88vh', alignContent: 'stretch' }} css={{mb: '$15'}}>
            <Grid xs={12} className={{ alignContent: 'stretch'}}>
             
                <Storybook
                  type="create"
                  storybookData={storybookData}
                  doesNotExist={doesNotExist}
                  isCompleted={isCompleted}
                  getStorybookPart={getStoryPart}
                  regenerateStorybook={regenerateStorybook}
                  notSuitable={showNotSuitableModal}
                  bookId={router.query.id}
                  userData={userData}
                />
                      
            </Grid>
          </Grid.Container>
        </Container>
      </div>

      <Modal size="lg" open={showNotSuitableModal}>
        <Modal.Header>
          <Text h3>Prompt Not Suitable</Text>
        </Modal.Header>
        <Modal.Body style={{ paddingTop: 0 }}>
          <Row style={{ textAlign: 'center' }}>
            <Text
              style={{
                marginBottom: '0',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              This Prompt isn't suitable for a children's storybook. Please choose another prompt.
            </Text>
          </Row>
        </Modal.Body>
        <Modal.Footer>
          <Row justify="center">
            <Button size="sm" onPress={() => setShowNotSuitableModal(false)}>I Understand</Button>
          </Row>
        </Modal.Footer>
      </Modal>
      
    </div>
  )
}

export default React.memo(createStorybook);
