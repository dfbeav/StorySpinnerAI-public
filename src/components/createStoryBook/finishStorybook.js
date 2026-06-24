import React, { useState }  from "react";
import { Card, Grid, Text, Textarea, Button } from "@nextui-org/react";

import { getFunctions, httpsCallable } from "firebase/functions";

import LoadingOverlay from "../loadingOverlay";


const FinishStorybook = ({storybookData, storyPageWidth, storyTitle, onData}) => {
  const [buttonDisabled, setButtonDisabled] = useState(true);
  const textareaRef = React.useRef(null);

  const setSuggestion = (suggestion) => {
    textareaRef.current.value = suggestion;
    setButtonDisabled(suggestion === ""); // Update the button's disabled state
  };
  

  const saveStoryAsFinished = async (title) => {

    const functions = getFunctions();
    const processBookFinished = httpsCallable(functions, "processBookFinished");

    try {
      const result = await processBookFinished({ prompt });

      if (result.data.newBook) {
        router.push(`/readStorybook?id=${result.data.newBook.id}`);

      } else if (result.data.error === 'notSuitable') {
        console.error(result.data);
        setShowStartModal(false);
        setShowNotSuitableModal(true);

      } else {
        setShowStartModal(false);
        console.log(result.data.error);
        setShowOtherErrorModal(true);
      }
    } catch (error) {
      console.log(error);
      setShowOtherErrorModal(true);
    }
  };
  

  const handleTextareaChange = (e) => {
    const value = e.target.value;
    setButtonDisabled(value === "");
  };
  



  return (
    <div style={{width: storyPageWidth + 'px', display: 'flex', justifyContent: 'center'}}>
      <Card className="fade-in-top-1" css={{ w: "100%", h: "69vh" }} style={{pointerEvents: 'auto', background: "white"}}>
        <LoadingOverlay />
        <Card.Body css={{ p: "$15" }}>
          <Grid.Container justify="center" style={{width: '100%'}}>
            <Grid xs={12} justify="center">
              <Text h1 css={{
                textGradient: "45deg, $blue600 -20%, $pink600 50%",
                mt: "$5"
              }}>THE END</Text>  
            </Grid>
            <Grid.Container xs={12} justify="center" style={{margin: '5vh 0'}}>
              <Grid xs={12}>
                <div style={{display: 'flex', alignItems: 'center', width: '100%'}}>
                <Textarea
                  ref={textareaRef}
                  placeholder="Choose the Title of your storybook..."
                  aria-label="Choose the Title of your storybook..."
                  minRows="1"
                  maxRows="3"
                  fullWidth={true}
                  size="xl"
                  style={{fontWeight: 'bold', padding: '0.5rem 1rem'}}
                  onChange={handleTextareaChange}
                />
                </div>
              </Grid>
              <Grid xs={12} sm={10} md={9} lg={8} justify="center">
                <Button
                  size="lg" 
                  css={{m: "$3", pl: "$5", pr: "$5"}}
                  onPress={saveStoryAsFinished}
                  disabled={buttonDisabled}
                  >
                    Set Title and Finish...
                  </Button>
                  <Button
                    bordered
                    size="lg" 
                    css={{m: "$3", pl: "$5", pr: "$5"}}
                    onPress=""
                  >
                    Surprise Me
                  </Button>
              </Grid>
            </Grid.Container>
            <Grid xs={12} sm={11} md={10} lg={9} justify="center">
              <div className="storyDivider">
                <span><em>Suggestions</em></span>
              </div>
            </Grid>
            <Grid xs={12} justify="center">
              <Grid.Container>
              {//For each suggestion, render a card with the suggestion text
                storybookData.titleSuggestions.map((suggestion, index) => (
                    <Grid
                      xs={12}
                      md={6}
                      lg={4}
                      key={index} // Use both the index and the unique key for the key
                      className={['fade-in-top-' + index]}
                      style={{ padding: '10px' }}
                    >
                      <Card
                        key={index}
                        variant="flat"
                        style={{ background: '#e6e6e6' }}
                        isPressable
                        isHoverable
                        onPress={() => setSuggestion(suggestion)}
                        >
                        <Card.Body>
                          <Text
                            css={{ color: '$gray800' }}
                            style={{ marginBottom: '0', lineHeight: 1.1, fontStyle: 'italic'}}><em>{suggestion}</em></Text>
                        </Card.Body>
                      </Card>
                    </Grid>
                  ))
                }
                </Grid.Container>
            </Grid>
          </Grid.Container>
        </Card.Body>
      </Card>
    </div>
  );
};

export default FinishStorybook;

