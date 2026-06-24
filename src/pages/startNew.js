// pages/storyspinnerai.js
import React from "react";
import withAuth from "../components/withAuth";

import { useState, useEffect} from "react";
import { db, auth } from "../../firebase";
import { doc, onSnapshot } from "firebase/firestore";
import { getFunctions, httpsCallable } from "firebase/functions";

import NavigationApp from "../components/navigationApp";
import { Text, Card, Grid, Container, Textarea, Button, Spacer, Modal, Row, Divider, Loading, Checkbox, Tooltip } from "@nextui-org/react";
import { useRouter } from "next/router";

import  SelectNarrator from "../components/narrators/selectNarrator";
import { narrators } from "../components/narrators/_narrator_data";

const startNewStory = () => {
  const router = useRouter();

  const [userData, setUserData] = useState(null);
  const [userInput, setUserInput] = useState({
    prompt: '',
  });
  const [storySuggestions, setStorySuggestions] = useState({
    storyBeginning: [],
  });
  const [selectedNarrator, setSelectedNarrator] = useState(null);
  const [showStartModal, setShowStartModal] = useState(false);
  const [showNoCreditsModal, setShowNoCreditsModal] = useState(false);
  const [showNotSuitableModal, setShowNotSuitableModal] = useState(false);
  const [showOtherErrorModal, setShowOtherErrorModal] = useState(false);
  const [rhymeSelected, setRhymeSelected] = useState(false);
  const [error, setError] = useState(null);

  const [randomStorySuggestions, setRandomStorySuggestions] = useState([]);
  const [loadingNewBook, setLoadingNewBook] = useState(false);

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

    const fetchStorySuggests = () => {
      const appRef = doc(db, "appData", "preDesignedPrompts");
      const unsubscribe = onSnapshot(appRef, async (docSnapshot) => {
        if (docSnapshot.exists()) {
          const fetchedSuggestions = docSnapshot.data();
          setStorySuggestions(fetchedSuggestions);
        }
      });
    
      // Cleanup
      return () => {
        unsubscribe();
      };
    };
    
    fetchStorySuggests();
    
  }, []);


  useEffect(() => {
    if (storySuggestions && storySuggestions.storyBeginning) {
      setRandomStorySuggestions(getRandomSubarray(storySuggestions.storyBeginning, 3));
    }
  }, [storySuggestions]);

  const [uniqueKey, setUniqueKey] = useState(0);

  useEffect(() => {
    // Update the unique key whenever randomStorySuggestions changes
    setUniqueKey(prevKey => prevKey + 1);
  }, [randomStorySuggestions]);


  const createNewStory = async (prompt) => {

    setLoadingNewBook(true);

    const functions = getFunctions();
    const processNewBookEntry = httpsCallable(functions, "processNewBookEntry");

    try {
      const result = await processNewBookEntry({ userPrompt: prompt, narratorId: narrators[selectedNarrator].id, voiceId: narrators[selectedNarrator].voice_id, rhymeSelected: rhymeSelected });

      if (result.data.newBook) {
        router.push(`/createStorybook?id=${result.data.newBook.id}`);

      } else if (result.data.error === 'notSuitable') {
        setShowStartModal(false);
        setShowNotSuitableModal(true);
        setLoadingNewBook(false)

      } else {
        setShowStartModal(false);
        setError(result.data.error);
        setShowOtherErrorModal(true);
      }
    } catch (error) {
      setError(error);
      setShowOtherErrorModal(true);
      setLoadingNewBook(false);
      console.error(error);
    }
  };


  const getRandomSubarray = (arr, size) => {
    const shuffled = arr.slice(0);
    for (let i = arr.length - 1; i > 0; i--) {
      const rand = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[rand]] = [shuffled[rand], shuffled[i]];
    }
    return shuffled.slice(0, size);
  };

  const updateRandomSuggestions = () => {
    setRandomStorySuggestions(getRandomSubarray(storySuggestions.storyBeginning, 3));
  };

  const textareaRef = React.useRef(null);

  const storyStarted = () => {
    if (textareaRef.current.value) {
      setUserInput({prompt: textareaRef.current.value});

      if (userData.credits > 0) {
        setShowStartModal(true);
      } else {
        setShowNoCreditsModal(true);
      }
    }
  };

  const setSelectedSuggestion = (suggestion) => {
    setUserInput({ prompt: suggestion })
    textareaRef.current.value = suggestion;
  }

  const handleNarratorSelection = (index) => {
    setSelectedNarrator(index);
  };

  

  
  return (
    <div>
      <NavigationApp userData={userData} />
      <div className="appMaxWidth">
      <Container>
        <Grid.Container style={{minHeight: '88vh', alignContent: 'stretch' }}>
          <Grid xs={12} className={{ alignContent: 'stretch'}}>
            <Card id="storyContainer" className='redDressBackground' css={{marginTop: '$5', marginbottom: '$10', paddingLeft: '$2', paddingRight: '$2', '@xs': {paddingLeft: '$5', paddingRight: '$5'}}}>
              <Card.Body>
                <Grid.Container justify="center" style={{width: '100%'}}>
                  <Grid xs={12} justify="center">
                    <Spacer y={1} />
                  </Grid>
                  <Grid xs={12} justify="center">
                    <Text h1 align="center" css={{
                      textGradient: "45deg, $blue600 -20%, $pink600 50%", fontSize: '1.5rem',
                      '@xs': { fontSize: '2rem' }, '@sm': { fontSize: '3rem' },
                    }}>Start A New Storybook</Text>
                  </Grid> 
                  <Grid xs={12} justify="center">
                    <Spacer y={1} />
                  </Grid>
                  <Grid.Container xs={12} justify="center" style={{margin: '$10 0'}}>
                    <Grid xs={12} justify="center">
                      <Text h5 css={{marginRight: '1rem', color: '$accents6'}}><em>Choose Your Story Concept</em></Text>
                    </Grid>
                    <Grid xs={12} sm={10} md={8} lg={6}>
                      <div style={{display: 'flex', alignItems: 'center', width: '100%'}}>
                        <Textarea
                          ref={textareaRef}
                          placeholder="Type anything to begin generating your story..."
                          aria-label="Type your story concept here..."
                          minRows="1"
                          maxRows="6"
                          fullWidth={true}
                          size="xl"
                          style={{fontWeight: 'bold', padding: '0.5rem 1rem'}}
                        />
                      </div>
                    </Grid>
                    <Grid xs={12} justify="center" css={{mt: '$2', p: '$5'}}>
                      <Text i color='$gray800' size="small" css={{px: '$10', py: '$1', px:'$5', border: '1px solid $gray800', borderRadius: '100px', textAlign: 'center', display: 'inline-block'}}>
                        <strong>Tip:</strong> Be descriptive of the character! "Midnight was a female black cat who..."
                      </Text>
                    </Grid>

                    <Grid xs={12} justify="center">
                      <Spacer y={1} />
                    </Grid>
                    
                    {/* Narrator Selection */}
                    <SelectNarrator 
                        selectedNarrator={selectedNarrator} 
                        updatedNarratorSelection={handleNarratorSelection} 
                    />

                    
                    <Grid xs={12} sm={10} md={9} lg={8} justify="center">
                      <Tooltip content="Make each page rhyme for extra fun!">
                        <Checkbox isselected={{rhymeSelected}} onChange={setRhymeSelected} color="primary" size="lg">
                          <Text h5 css={{marginRight: '1rem', marginBottom: '0', color: '$accents6'}}>
                            <em>Make It Rhyme</em>
                          </Text>
                        </Checkbox>
                      </Tooltip>
                    </Grid>

                    <Grid xs={12} justify="center">
                      <Spacer y={1} />
                    </Grid>

                    <Grid xs={12} sm={10} md={9} lg={8} justify="center">
                      <Button
                        size="xl" 
                        style={{marginTop: '10px', paddingLeft: '20px', paddingRight: '20px'}}
                        onPress={storyStarted}
                        disabled={selectedNarrator === null ? true : false}
                        >
                          {
                            selectedNarrator === null ? (<em>Select a narrator to begin...</em>) : (<>
                              Start&nbsp;
                                { rhymeSelected ? (
                                  <span>
                                    Rhyming&nbsp;
                                  </span>
                                ) : null }
                              Story!
                            </>)
                          }
                        </Button>
                    </Grid>

                    <Grid xs={12} justify="center">
                      <Spacer y={1} />
                    </Grid>

                  </Grid.Container>


                  <Grid xs={12} sm={11} md={10} lg={9} justify="center">
                    <div className="storyDivider">
                      <span><em>Suggestions</em></span>
                    </div>
                  </Grid>
                  <Grid xs={12} sm={11} md={10} lg={9} justify="center">
                    <Grid.Container id="storySuggestions" justify="center" style={{alignItems: 'flex-end'}}>
                      <Grid.Container justify="center" >
                        {randomStorySuggestions && randomStorySuggestions.map((suggestion, index) => (
                          <Grid
                            xs={12}
                            md={6}
                            lg={4}
                            key={`${index}-${uniqueKey}`} // Use both the index and the unique key for the key
                            className={['fade-in-top-' + index]}
                            style={{ padding: '10px' }}
                          >
                            <Card
                              variant="flat"
                              style={{ background: '#e6e6e6' }}
                              isPressable
                              isHoverable
                              onPress={() => setSelectedSuggestion(suggestion)}
                            >
                              <Card.Header style={{ paddingBottom: '0' }}>
                                <Text
                                  h4
                                  css={{ color: '$gray800' }}
                                  style={{ marginBottom: '0' }}
                                >
                                  Story Suggestion #{index + 1}
                                </Text>
                              </Card.Header>
                              <Card.Body>
                                <Grid.Container>
                                  <Grid xs={12}>
                                    <Text
                                      h5
                                      weight="normal"
                                      css={{ color: '$gray800' }}
                                    >
                                      <em>{suggestion}</em>
                                    </Text>
                                  </Grid>
                                </Grid.Container>
                              </Card.Body>
                            </Card>
                          </Grid>
                        ))}
                      </Grid.Container>

                      <Grid xs={12} justify="center">
                        <Button
                          color="secondary"
                          bordered
                          rounded
                          onPress={updateRandomSuggestions}
                          auto
                          style={{alignItems: 'center'}}
                          >
                          More &nbsp;
                          <i className="ri-restart-line"></i>
                        </Button>
                      </Grid>
                    </Grid.Container>
                  </Grid>
                  <Grid xs={12} sm={11} md={10} lg={9} justify="center">
                    <div className="storyDivider"></div>
                  </Grid>
                </Grid.Container>
              </Card.Body>
            </Card>
          </Grid>
        </Grid.Container>
      </Container>

      

      <Modal size="lg" open={showStartModal}>
        <Modal.Header>
          <Text h3>🧙 Start A Story!</Text>
        </Modal.Header>
        <Modal.Body style={{ paddingTop: 0 }}>
          <Row style={{ textAlign: 'center' }}>
            <Text
              span
              style={{
                marginBottom: '0',
                textAlign: 'center',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexWrap: 'wrap',
              }}
            >
              <Text span style={{ width: '100%', textAlign: 'center' }}>
                This will consume&nbsp;
                <u>
                  <Text span b>
                    1 credit
                  </Text>
                </u>
                &nbsp;from your account.
              </Text>
              <Text
                style={{
                  width: '100%',
                  textAlign: 'center',
                  fontWeight: 'normal',
                }}
              >
                {' '}
                You have{' '}
                {userData ?
                  <Text span b>
                    {userData.credits}
                  </Text>
                : null}
                &nbsp;credits remaining.
              </Text>
              <Text
                style={{
                  width: '100%',
                  textAlign: 'center',
                  fontWeight: 'normal',
                  marginTop: '2rem'
                }}
                css={{color: '$gray800'}}
                >This will start a story for the following:
                </Text>
                <Divider style={{marginTop: '5px', marginBottom: '5px'}}></Divider>
                <Text
                  h4
                  b
                  i
                  style={{
                    width: '100%',
                    textAlign: 'enter',
                    fontWeight: 'normal',
                  }}
                >{userInput.prompt}
                </Text>
                <Divider></Divider>
            </Text>
          </Row>
        </Modal.Body>
        <Modal.Footer>
          <Row justify="center">
          { !loadingNewBook ? 
            <Button
              onPress={() => setShowStartModal(false)}
              size="sm" 
              light
              >
              Cancel
            </Button>
            : null
            }
            {
              !loadingNewBook ? (
              <Button
                onPress={() => createNewStory(userInput.prompt)}
                size="sm"
                >Confirm</Button>
            ) : (
              <Button
                disabled
                size="sm"
                >
                <Loading type="spinner" color="currentColor" size="sm" style={{marginRight: '4px'}} />
                Loading...
              </Button>
            )}
          </Row>
        </Modal.Footer>
      </Modal>


      <Modal size="lg" open={showNoCreditsModal}>
        <Modal.Header>
          <Text h3>😶 Not Enough Story Credits</Text>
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
              You do not have any credits remaining. You can purchase credits by clicking the button below.
            </Text>
          </Row>
        </Modal.Body>
        <Modal.Footer>
          <Row justify="center">
            <Button
              onPress={() => setShowNoCreditsModal(false)}
              size="sm"
              light
              >
              Cancel
            </Button>
            <Button size="sm" onPress={() => router.push("/paymentOptions")}>Buy Credits</Button>
          </Row>
        </Modal.Footer>
      </Modal>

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
            <Button size="sm" onPress={() => {setShowNotSuitableModal(false); setShowStartModal(false)}}>I Understand</Button>
          </Row>
        </Modal.Footer>
      </Modal>

      <Modal size="lg" open={showOtherErrorModal}>
        <Modal.Header>
          <Text h3>Error</Text>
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
              There was an error. Please try again.
            </Text>
          </Row>
        </Modal.Body>
        <Modal.Footer>
          <Row justify="center">
            <Button size="sm" onPress={() => setShowOtherErrorModal(false)}>Okay</Button>
          </Row>
        </Modal.Footer>
      </Modal>
      </div>
    </div>
  )
}

export default withAuth(startNewStory);
