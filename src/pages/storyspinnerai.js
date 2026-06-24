// pages/storyspinnerai.js
import { useState, useEffect } from "react";
import { db, auth } from "../../firebase";
import { doc, onSnapshot, collection, getDocs } from "firebase/firestore";

import withAuth from "../components/withAuth";
import NavigationApp from "../components/navigationApp";
import { Text, Card, Grid, Container, Link, Button, Spacer } from "@nextui-org/react";
import { useRouter } from "next/router";

import StorybookCover from "../components/storybookCover";


const StorySpinnerAI = () => {
    const router = useRouter();
    const [userData, setUserData] = useState(null);
    const [completed, setCompleted] = useState(null);
    const [inProgress, setInProgress] = useState([]);


    const userRef = doc(db, "users", auth.currentUser.uid);

    const getInProgressBooksData = async () => {
      // Get all documents in the "inProgress" collection in the user's document
      const inProgressCollectionRef = collection(userRef, 'inProgress');
      const snapshot = await getDocs(inProgressCollectionRef);
      const inProgressData = snapshot.docs.map(doc => doc.data());
      setInProgress(inProgressData); // Set the fetched data to the inProgress state
    };

    const getCompletedBooksData = async () => {
      // Get all documents in the "completed" collection in the user's document
      const completedCollectionRef = collection(userRef, 'completed');
      const snapshot = await getDocs(completedCollectionRef);
      const completedData = snapshot.docs.map(doc => doc.data());
      
      setCompleted(completedData); // Set the fetched data to the inProgress state
    };

    

    useEffect(() => {
      const fetchUserData = () => {
  
        const unsubscribe = onSnapshot(userRef, async (docSnapshot) => {
          if (docSnapshot.exists()) {
            setUserData(docSnapshot.data());
            getCompletedBooksData();
            getInProgressBooksData();
          }
        });
  
        // Cleanup
        return () => {
          unsubscribe();
        };
      };
  
      fetchUserData();
    }, []);

    const bookDeleted = (type, bookId) => {

      if (type === 'create') {
        //Find the book in the inProgress array and remove it
        const newInProgress = inProgress.filter(book => book.id !== bookId);
        setInProgress(newInProgress);
        
      } else if (type === 'read') {
        //Find the book in the completed array and remove it
        const newCompleted = completed.filter(book => book.id !== bookId);
        setCompleted(newCompleted);
      }

    };
    
    
    return (
      <div style={{ minHeight: '100vh' }}>
        <NavigationApp userData={userData} />
        
        <div className="appMaxWidth">

          <Container>

            <a href="/startNew" className="createNewStoryBackground cursorPointer" style={{minWidth: '100%', marginTop: '20px'}}>
              <Grid.Container className="createNewStoryBackgroundEffect">
                  <Grid xs={12} sm={0} justify="center" css={{p: '$15'}} >
                    <Button size="md">
                      <Text b h5 css={{mt: '$1', mb: '0'}}>📖 New Story</Text>
                    </Button>
                  </Grid>
                  <Grid xs={0} sm={12} justify="center" css={{p: '$15'}}>
                    <Button size="lg" css={{alignItems: 'center'}}>
                      <Text b h4 css={{mt: '$1', mb: '0'}}>📖 Start New Story</Text>
                    </Button>
                  </Grid>
              </Grid.Container>
            </a>
            
            
            <Grid.Container gap={2} wrap="wrap">
              <Spacer y={2} />

              <Grid xs={12} justify="center">
                <Text h2 align="center">Read Existing Stories</Text>
              </Grid>
              {completed && completed.length > 0 ? (
                <>
                  {completed.map((book) => ( 

                    <Grid xs={12} sm={6} md={4} key={book.id}>
                      <StorybookCover
                        userId={auth.currentUser.uid}
                        book={book}
                        type="read"
                        bookDeleted={bookDeleted}
                        />
                    </Grid> 

                    ))}
                </>
              ) : null}

              {completed && completed.length === 0 ? (
                <Grid xs={12} justify="center">
                  <Text h5 color="$gray800" style={{textAlign: 'center'}}>
                    You have no stories yet.

                    <br /><br />

                    <Link href="/startNew">
                      <Button size="sm">
                        Create one!
                      </Button>
                    </Link>
                  </Text>
                </Grid>
              ) : null}

              {completed === null ? (
                <Grid xs={12} justify="center" css={{mt: '$15', mb: '$5'}}>
                  <Text i size='$2xl' color="$gray800">Loading...</Text>
                </Grid>
              ) : null}
              
             

              {inProgress.length > 0 ? (
                <>
                  <Grid xs={12} justify="center" css={{mt: '$15', mb: '$5'}}>
                    <Text h2>In-Progress Stories</Text>
                  </Grid>
                  {inProgress.map((book) => ( 

                    <Grid xs={12} sm={6} md={4} key={book.id}>
                      <StorybookCover
                        userId={auth.currentUser.uid}
                        book={book}
                        type="create"
                        bookDeleted={bookDeleted}
                        />
                    </Grid> 

                  ))}
                </>
              ) : null}
              
            </Grid.Container>
          </Container>
        </div>
      </div>
  )
}

export default withAuth(StorySpinnerAI);
