import { Grid, Text, Image } from "@nextui-org/react";
import { useEffect, useState } from "react";
import { getFunctions, httpsCallable } from "firebase/functions";
import { Loading } from "@nextui-org/react";

const StorybookPage = ({type, storybookData, page, pageIndex}) => {

  const [seconds, setSeconds] = useState(null);
  const [regenerationState, setRegenerationState] = useState('default');

  useEffect(() => {

    const isNotValidImage = typeof page.image === "boolean" && page.image === false && type === "visible" || typeof page.image === "object" && !('maxAttemptsReached' in page.image) && type === "visible";
    const maxAttemptsReached = typeof page.image === "object" && page.image.maxAttemptsReached
    
    if (isNotValidImage) {
      setSeconds(3 * (pageIndex + 1));
    }
    if (maxAttemptsReached) {
      setRegenerationState("failed");
    }
  }, []);


  useEffect(() => {
    setTimeout(() => {
      console.log(seconds)
      if (seconds === 0) {
        console.log("now regenerating...");
        setRegenerationState("regenerating");
        imageRegenerationProcess();
      } else if (seconds > 0) {
        if (regenerationState !== "countDown") setRegenerationState("countDown");
        setSeconds(seconds - 1);
      }
    }, 1000) 
  }, [seconds]);
    
  const imageRegenerationProcess = async () => {
    console.log("Regenerating Image...")

    if (seconds === 0) {

      const functions = getFunctions();
      const regenerateImage = httpsCallable(functions, "regenerateImage");

      try {

        let newImageURL = await regenerateImage({storybookData, page, pageIndex});

        console.log("newImageURL", newImageURL)

        //replace image with new image
        if (newImageURL.data.success) {
          console.log('new Image success')
          setRegenerationState("default")
        } else if (newImageURL.data.success === false && page.image.attempts < 3) {
          setSeconds(30);
          setRegenerationState("countDown");
        } else if (newImageURL.data.success === false && page.image.attempts >= 3) {
          setRegenerationState("failed");
        }
        
      } catch (error) {
        console.log('error', error);
        setRegenerationState("cannotConnect");
      }
    }
  };


  const FailedImage = ({regenerationState}) => {

    return (
      <div className="storybookImageFailed">
        {regenerationState === "regenerating" ? (
          <>
            <Loading />
            <h1>Regenerating Image...</h1>
          </>
        ) : null}
          
        {regenerationState === "countDown" ? ( 
          <>
            <h1>Image Failed To Generate</h1>
            <p>Regenerating in {seconds} seconds...</p>
          </>
        )
        : null}
  
        {regenerationState === "failed" ? ( 
          <>
            <h1>Image Failed To Regenerate</h1>
            <p>Several attemps to regenerate have failed.</p>
            <p>We apologize for the inconvenience.</p>
          </>
        )
        : null}

        {regenerationState === "cannotConnect" ? ( 
          <>
            <h1>Cannot connect</h1>
            <p>We are having trouble connecting to our servers, please try reloading this page again later. We apologize for the inconvenience.</p>
          </>
        )
        : null}
      </div>
    )
  }


  return (
    <Grid direction="column" css={{width: '100%'}}>
      <Grid.Container justify="center">
        <Grid xs={12} sm={10} md={8} lg={9} justify="center" className="fade-in-top-1" css={{ w: "100%", h: "auto"}}>
          { page.image && !(typeof page.image === "object") ? (
            <Image
              className="storybookImage"
              src={page.image}
              objectFit="cover"
              width="100%"
              alt="Storybook Image"
              css={{position: 'relative', zIndex: '4'}}
            />
            ) : (
              <FailedImage 
                regenerationState={regenerationState}
              />
            )
          }
        </Grid>
      </Grid.Container>
      <Grid.Container justify="center" css={{py: "$8", px: '$3'}} style={{width: '100%'}}>
        <Grid xs={12}>
          <Text color="$gray400" className={'storybookText'} style={{textAlign: 'center'}}>
            {page.firstSentence + " " + page.secondSentence}
          </Text>
        </Grid>
      </Grid.Container>
    </Grid>
  );
};

export default StorybookPage;

