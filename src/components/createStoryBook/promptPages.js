import React, { useState }  from "react";
import { Card, Grid, Text, Textarea, Button, Modal, Row } from "@nextui-org/react";

import LoadingScreen from "./loadingScreen";


const PromptPages = ({storybookData, storyPageWidth, storyPart, notSuitable, onData}) => {
  const [buttonDisabled, setButtonDisabled] = useState(true);
  const [loadingData, setLoadingData] = useState(false);
  const [suggestions, setSuggestions] = useState(["Loading...", "Loading...", "Loading..."]);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showSurpriseModal, setShowSurpriseModal] = useState(false);
  const [showErrorModal, setshowErrorModal] = useState(false);
  const [promptSelection, setPromptSelection] = useState("");

  const textareaRef = React.useRef(null);

  //When storybookData changes, reset the loadingData state
  React.useEffect(() => {
    if (textareaRef.current) {
      if (storyPart === 'middle' && storybookData.hasOwnProperty('initialPrompt')) {
        setLoadingData(false);
        setSuggestions(storybookData.middleSuggestions)
        if (storybookData.hasOwnProperty('middlePrompt')) {
          textareaRef.current.value = storybookData.middlePrompt;
        }
      } else if (storyPart === 'ending' && storybookData.hasOwnProperty('middlePrompt')) {
        setLoadingData(false);
        setSuggestions(storybookData.endingSuggestions)
        if (storybookData.hasOwnProperty('endingPrompt')) {
          textareaRef.current.value = storybookData.endingPrompt;
        }
      } else if (storyPart === 'title' && storybookData.hasOwnProperty('endingPrompt')) {
        setLoadingData(false);
        setSuggestions(storybookData.titleSuggestions)
      } else {
        setLoadingData(true);
        setSuggestions(["Loading...", "Loading...", "Loading..."]);
      }
    }
  }, [storybookData]);

  //If notSuitable changes, reset the loadingData state
  React.useEffect(() => {
    if (notSuitable) {
      setShowConfirmModal(false);
      setLoadingData(false);
    }
  }, [notSuitable]);

  //If generationFailure is added to storybookData, reset the loadingData state
  React.useEffect(() => {
    if ('generationFailure' in storybookData) {
      setLoadingData(false);
    }

    setShowConfirmModal(false);
  }, [storybookData]);

  //if lodingData changes, reset the buttonDisabled state
  React.useEffect(() => {
    if (textareaRef.current) {
      if (storyPart === 'middle' && 'middlePrompt' in storybookData) {
        textareaRef.current.value = storybookData.middlePrompt;
      } else if (storyPart === 'ending' && 'endingPrompt' in storybookData) {
        textareaRef.current.value = storybookData.endingPrompt;
      } else if (storyPart === 'title' && 'title' in storybookData) {
        textareaRef.current.value = storybookData.title;
      } else {
        textareaRef.current.value = promptSelection;
      }
    }
  }, [loadingData]);

  const setSuggestion = (suggestion) => {
    textareaRef.current.value = suggestion;
    setButtonDisabled(suggestion === "");
  };
  

  const sendDataToParent = React.useCallback(() => {

    if ('generationFailure' in storybookData && storybookData.generationFailure.showFailureMode) {
      storybookData.generationFailure.showFailureMode = false;
    }

    storybookData.currentlyFetchingData = true;
    storybookData.loadingPercentage = 0;

    setLoadingData(true);

    if (textareaRef.current != null && !showSurpriseModal) {
      setPromptSelection(textareaRef.current.value)
      onData(textareaRef.current.value, storyPart);
    } else if (!showSurpriseModal && storybookData.hasOwnProperty('middlePrompt') && !storybookData.hasOwnProperty('endingPrompt')) {
      setPromptSelection(storybookData.middlePrompt)
      onData(storybookData.middlePrompt, storyPart);
    } else if (!showSurpriseModal && storybookData.hasOwnProperty('middlePrompt') && storybookData.hasOwnProperty('endingPrompt')) {
        setPromptSelection(storybookData.endingPrompt)
        onData(storybookData.endingPrompt, storyPart);
    } else if (showSurpriseModal) {
      onData("", storyPart);
    }
  });
  

  const handleTextareaChange = (e) => {
    const value = textareaRef.current.value;
    setButtonDisabled(value === "");
    setPromptSelection(value);
  };
  



  return (
    <div style={{width: storyPageWidth + 'px', display: 'flex', justifyContent: 'center'}}>
      <Card className="fade-in-top-1" css={{ w: "100%", h: "69vh" }} style={{pointerEvents: 'auto', background: "white"}}>

          <Card.Body css={{ flexDirection: 'row', p: "$5", '@xs': { p: "$15"} }}>

            { /* FAILURE STATE */ }
            { !storybookData.currentlyFetchingData && 'generationFailure' in storybookData && storybookData.generationFailure.showFailureMode ? (
              <Grid.Container justifyContent="center" style={{width: '100%'}}>
                <Grid xs={12} justify="center" align="center" direction="column">
                  <Text h2 css={{
                    textGradient: "45deg, $blue600 -20%, $pink600 50%",
                  }}>
                    <i className="ri-error-warning-line"></i>
                  </Text>
                  <Text h2 css={{
                    textGradient: "45deg, $blue600 -20%, $pink600 50%",
                  }}>
                    Failure Generating Storybook
                  </Text>
                  <Text css={{
                    pb: "$15",
                    color: "$gray800",
                  }}>
                    We appologize, but we were unable to generate the next part of the story. Please try again.
                  </Text>
                  <div>
                    <Button
                      size="lg"
                      css={{m: "$3", pl: "$5", pr: "$5"}}
                      onPress={() => {setLoadingData(false); sendDataToParent(true)}}
                      >
                        Try Again
                      </Button>
                    </div>
                </Grid>
              </Grid.Container>
            ) : null}

            { /* LOADING STATE */}
            { storybookData.currentlyFetchingData ? (
              <Grid.Container style={{width: '100%'}}>
                <LoadingScreen 
                  message="Creating Next Part of Story..." 
                  prompt={'endingPrompt' in storybookData ? storybookData.endingPrompt : storybookData.middlePrompt}
                  loadingPercentage={storybookData.hasOwnProperty('loadingPercentage') ? storybookData.loadingPercentage : 0}
                  />
              </Grid.Container>

            ) : null }

            
            { /* PROMPT STATE */}
            {!storybookData.currentlyFetchingData && ('generationFailure' in storybookData ? !storybookData.generationFailure.showFailureMode : true) ? (

              <Grid.Container justify="center" style={{width: '100%'}}>
                <Grid xs={12} justify="center">
                  <Text h2 align="center" css={{
                    textGradient: "45deg, $blue600 -20%, $pink600 50%",
                  }}>
                    { storyPart === 'middle' ?
                        "What Should Happen Next?"
                        : null
                      }
                    { storyPart === 'ending' ?
                      "How should the story end?"
                      : null
                    }
                    { storyPart === 'title' ?
                      "What should the title be?"
                      : null
                    }
                  </Text>  
                </Grid>
                <Grid.Container xs={12} justify="center" css={{my: '$10'}}>
                  
                  <Grid xs={12}>
                    <div style={{display: 'flex', alignItems: 'center', width: '100%', maxWidth: '100%'}}>
                      <Textarea
                        ref={textareaRef}
                        placeholder={storyPart === 'middle' ? `Type a sentence for how the middle section of the story should go...` : `Type a sentence for how the the story should end...`}
                        aria-label={storyPart === 'middle' ? `Type a sentence for how the middle section of the story should go...` : `Type a sentence for how the the story should end...`}
                        minRows="1"
                        maxRows="3"
                        fullWidth={true}
                        size="xl"
                        style={{fontWeight: 'bold', padding: '0.5rem 1rem'}}
                        onChange={handleTextareaChange}
                      />
                    </div>
                  </Grid>
                  <Grid.Container justify="center">
                    <Button
                      size="lg" 
                      css={{m: "$3", pl: "$5", pr: "$5"}}
                      onPress={() => {setLoadingData(false); setShowConfirmModal(true)}}
                      disabled={textareaRef.current && textareaRef.current.value === ""}
                      >
                        { storyPart === 'middle' || storyPart === 'ending' ?
                          "Continue!"
                          : null
                        }
                        { storyPart === 'title' ?
                          "Set Title & Finish"
                          : null
                        }
                      </Button>
                      <Button
                        bordered
                        size="lg" 
                        css={{m: "$3", pl: "$5", pr: "$5"}}
                        onPress={() => {setLoadingData(false); setShowConfirmModal(true); setShowSurpriseModal(true)}}
                      >
                        Surprise Me
                      </Button>
                  </Grid.Container>
                </Grid.Container>
                <Grid xs={12} sm={11} md={10} lg={9} justify="center">
                  <div className="storyDivider">
                    <span><em>Suggestions</em></span>
                  </div>
                </Grid>
                <Grid xs={12} justify="center">
                  <Grid.Container justify="center">
                  {//For each suggestion, render a card with the suggestion text
                      (suggestions.map((suggestion, index) => (
                        <Grid
                          xs={12}
                          md={6}
                          lg={4}
                          key={index} // Use both the index and the unique key for the key
                          className={['fade-in-top-' + index]}
                          style={{ padding: '10px' }}
                        >
                          <Card
                            variant="flat"
                            css={{background: '$gray900'}}
                            isPressable
                            isHoverable
                            onPress={() => setSuggestion(suggestion)}
                            >
                            <Card.Body>
                              <Text
                                align="center"
                                css={{ color: '$gray800' }}
                                style={{ marginBottom: '0', lineHeight: 1.1, fontStyle: 'italic'}}><em>{suggestion}</em></Text>
                            </Card.Body>
                          </Card>
                        </Grid>
                      ))
                  )}
                    </Grid.Container>
                </Grid>
              </Grid.Container>
            ) : null }

          </Card.Body>
      </Card>

      <Modal size="lg" open={showConfirmModal && !notSuitable && !storybookData.currentlyFetchingData}>
        <Modal.Header>
          <Text h3>Confirm Prompt</Text>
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
              {showSurpriseModal ? 'This will generate the next part of the story without any direct input' : `"${textareaRef.current ? textareaRef.current.value : ''}"`}
            </Text>
          </Row>
        </Modal.Body>
        <Modal.Footer>
          <Row justify="center">
            {loadingData ? (
              <Button
                disabled
                size="sm" 
                >
                  Loading...
                </Button>
            ): (
              <>
                <Button
                  onPress={() => {setShowConfirmModal(false); setShowSurpriseModal(false)}}
                  size="sm" 
                  light
                  >
                  Cancel
                </Button>
                <Button
                  onPress={() => sendDataToParent()}
                  size="sm"
                  >Confirm</Button>
              </>
            )}
            
          </Row>
        </Modal.Footer>
      </Modal>

      <Modal size="lg" open={notSuitable}>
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
            <Button size="sm" onPress={() => {setShowStartModal(false)}}>I Understand</Button>
          </Row>
        </Modal.Footer>
      </Modal>
      
      <Modal size="lg" open={showErrorModal}>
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
            <Button size="sm" onPress={() => setshowErrorModal(false)}>Okay</Button>
          </Row>
        </Modal.Footer>
      </Modal>
    </div>

  );
};

export default PromptPages;

