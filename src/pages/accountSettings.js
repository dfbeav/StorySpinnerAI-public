// pages/storyspinnerai.js
import { useState, useEffect } from "react";
import { db, auth } from "../../firebase";
import { doc, onSnapshot } from "firebase/firestore";

import withAuth from "../components/withAuth";
import NavigationApp from "../components/navigationApp";
import { Grid, Container } from "@nextui-org/react";
import { useRouter } from "next/router";

const AccountSettings = () => {
    const router = useRouter();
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
    
    
    return (
      <div style={{ minHeight: '100vh' }}>
        <NavigationApp userData={userData} />
        
        <Container>

          <Grid.Container gap={4} wrap="wrap">
            
            
            
          </Grid.Container>
        </Container>
      </div>
  )
}

export default withAuth(AccountSettings);
