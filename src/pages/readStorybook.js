// pages/storyspinnerai.js
import { useRouter } from "next/router";
import withAuth from "../components/withAuth";
import { useState, useEffect, useRef } from "react";
import { db, auth } from "../../firebase";
import { doc, onSnapshot } from "firebase/firestore";
import { Grid, Container } from "@nextui-org/react";

import React from "react";
import Head from 'next/head';
import NavigationApp from "../components/navigationApp";
import Storybook from "../components/storybook/storybook";



const readStorybook = () => {
  const [userData, setUserData] = useState(null);
  const [doesNotExist, setDoesNotExist] = useState(false);
  const [storybookData, setStorybookData] = useState(null);
  
  const router = useRouter();


  // Fetch user data
  useEffect(() => {
    if (router.query.id !== undefined) {
        // References
        const storybookRef = doc(db, "users", auth.currentUser.uid, "completed", router.query.id);
        const userRef = doc(db, "users", auth.currentUser.uid);

        // Get inProgressBooksData
        const storybookUnsub = onSnapshot(storybookRef, (docSnapshot) => {
            if (docSnapshot.exists()) {
                setStorybookData(docSnapshot.data());

            } else {
              setDoesNotExist(true);
            }
        });

        // Get userData
        const userUnsub = onSnapshot(userRef, (docSnapshot) => {
            if (docSnapshot.exists()) {
                setUserData(docSnapshot.data());
            } else {
                setDoesNotExist(true);
            }
        });

        // Cleanup
        return () => {
            // Unsubscribe the listeners
            storybookUnsub();
            userUnsub();
        };
    }
  }, [router.query.id]);


  
  return (
    <div>
      <Head>
        {/* Add the Google Fonts link tag here */}
        <link href="https://fonts.googleapis.com/css2?family=Vollkorn:wght@400;700&display=swap" rel="stylesheet" />
      </Head>

      <NavigationApp userData={userData} />

      <div className="appMaxWidth">
        <Container css={{mt: "$5"}}>
          <Grid.Container style={{minHeight: '88vh', alignContent: 'stretch' }}>
            <Grid xs={12} className={{ alignContent: 'stretch'}}>
             
                <Storybook
                  type="read"
                  storybookData={storybookData}
                  doesNotExist={doesNotExist}
                  pagesPerSection={5}
                  getStorybookPart={null}
                />
                      
            </Grid>
          </Grid.Container>
        </Container>
      </div>
    </div>
  )
}

export default React.memo(withAuth(readStorybook));
