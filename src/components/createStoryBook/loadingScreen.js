// components/loadingScreen.js
import { Grid, Row, Text, Loading, Progress, Button } from '@nextui-org/react';
import { useState } from 'react';

const LoadingScreen = ({message, prompt, loadingPercentage, generationFailure, regenerateStorybookPart}) => {

  const [loadingRegeneration, setloadingRegeneration] = useState(false);


  return (
    <Grid xs={12} alignItems="center">
      <Grid.Container>
        <Grid xs={12}>
          <Row id="theThing" justify="center"  className="fade-in-top-0" style={{alignItems: "center"}}>
            {
              generationFailure && generationFailure.showFailureMode && generationFailure.stage === 'beginning' ? (
                <Text h1 color="gradient" style={{display: 'flex', alignItems: 'center', marginBottom: '5px'}}>
                  Storybook Generation Failed
                </Text>
              ) : (
                <Text h1 color="gradient" style={{display: 'flex', alignItems: 'center'}}>
                  <Loading type="spinner" color="$gray800" size="lg" style={{marginRight: '10px'}} />
                  <Text color="$gray800" span style={{marginBottom: '5px'}}>{ message }</Text>
                </Text>
            )}
              
          </Row>
        </Grid>
        <Grid xs={12}>
          <Grid.Container justify="center" className="fade-in-top-1">
              <Grid xs={12} sm={10} md={9} lg={8}>
                  <div className="storyDivider"><Text span color="$gray400">FOR</Text></div>
              </Grid>
              <Grid xs={12} sm={10} md={9} lg={8} justify="center">
                  <Text h3 color="$gray800" align="center" css={{mt: '$5', textAlign: 'center'}}><em>{prompt}</em></Text>
              </Grid>
              <Grid xs={12} sm={10} md={9} lg={8}>
                  <div className="storyDivider"></div>
              </Grid>
              <br />
              <Grid xs={12} sm={10} md={9} lg={8}>
                <Text color="$gray800" align="center" css={{mt: '$5', textAlign: 'center', width: '100%'}}>
                <i className="ri-time-line"></i>
                <em>This may take up to a minute...</em></Text>
              </Grid>

              <Grid xs={10} sm={8} md={7} lg={6} justify="center" style={{marginTop: '3rem'}}>
                {
                  generationFailure && generationFailure.showFailureMode && generationFailure.stage === 'beginning' ? (

                    <>
                      { !loadingRegeneration ? (
                        <Button color="secondary" auto onPress={() => {regenerateStorybookPart('beginning'); setloadingRegeneration(true)}}>Try Again</Button>
                        ) : (
                          <Button color="secondary" auto disabled>Trying Again...</Button>
                        )}
                    </>
                    
                    
                  
                  ) : (
                    <Progress color="primary" value={loadingPercentage} />
                  )
                }
              </Grid>
              
              
          </Grid.Container>
        </Grid>
      </Grid.Container>
    </Grid> 
  )
};

export default LoadingScreen;
