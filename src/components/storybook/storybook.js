import { useEffect, useState, useRef } from 'react';
import { Grid, Text, Row, Loading, Button } from '@nextui-org/react';
import { getFunctions, httpsCallable } from "firebase/functions";
import StorybookPage from "./storybookPage";
import PageIndicator from "./pageIndicator";
import PromptPages from "../createStoryBook/promptPages";
import LoadingScreen from "../createStoryBook/loadingScreen";


const Storybook = ({type, storybookData, doesNotExist, isCompleted, regenerateStorybook, notSuitable, getStorybookPart, bookId}) => {

    const [storyPageWidth, setStoryPageWidth] = useState(0);
    const [beginningSpace, setBeginningSpace] = useState(0);
    const [pagePaddingTop, setPagePaddingTop] = useState(0);
    const [pageIndicatorHeight, setpageIndicatorHeight] = useState(0);
    const [sliderWidth, setSliderWidth] = useState(0);
    const [selectedPage, setSelectedPage] = useState(0);
    const [animated, setAnimated] = useState(false);
    const [muted, setMute] = useState(false);
    const [storyContainerCardWidth, setStoryContainerCardWidth] = useState(0);
    const [nextArrow, setNextArrow] = useState(true);
    const [prevArrow, setPrevArrow] = useState(true);
    const [numberOfPages, setNumberOfPages] = useState(0);
    const [generationFailure, setGenerationFailure] = useState(false);
    const [storybookStep, setStorybookStep] = useState(0);
    const [storyInitialized, setStoryInitialized] = useState(false);
    const [previousNumberOfPages, setPreviousNumberOfPages] = useState(null);


    const pageViewPlaceholder = useRef(null);
    const storyContainer = useRef(null);
    const pageIndicatorContainer = useRef(null);


    useEffect(() => {
        if ( storybookData && storybookData.pages && storybookData.pages.length) {

            if (type === "create") {
                setNumberOfPages(storybookData.pages.length);

                if (storybookData.storyPart === "beginning") {
                  setStorybookStep(1);
                } else if (storybookData.storyPart === "middle") {
                  setStorybookStep(2);
                } else if (storybookData.storyPart === "ending") {
                  setStorybookStep(3);
                }

            } else {
                setNumberOfPages(storybookData.pages.length - 1);
            }
        }

        if (storybookData && 'generationFailure' in storybookData) {
          setGenerationFailure(storybookData.generationFailure);
        }

    }, [storybookData]);


    


    

    useEffect(() => {
      let resizeObserver = new ResizeObserver(entries => {
        for (let entry of entries) {
          let style = window.getComputedStyle(entry.target);
      
          let contentWidth = entry.contentRect.width;


          //Calculate the space between the story container and the page view placeholder
          let storyContainerWidth = storyContainer.current.getBoundingClientRect().width;
          let pageViewPlaceholderWidth = pageViewPlaceholder.current ? pageViewPlaceholder.current.getBoundingClientRect().width : 0;
          let difference = storyContainerWidth - pageViewPlaceholderWidth;
          setBeginningSpace((difference/2));


      
          if (entry.target === pageViewPlaceholder.current) {
            setStoryPageWidth(contentWidth);

            

            //Get height of page indicator
            let height = pageIndicatorContainer.current.getBoundingClientRect().height;
            let paddingTop = pageIndicatorContainer.current.getBoundingClientRect().top - storyContainer.current.getBoundingClientRect().top;
            setpageIndicatorHeight(height);

            setPagePaddingTop(paddingTop)
            
          } else if (entry.target === storyContainer.current) {
            setStoryContainerCardWidth(entry.contentRect.width);
            const totalsliderWidth = contentWidth && storybookData.pages ?
                ((contentWidth * (storybookData.pages.length + 1)) + (difference/2) + (2*storybookData.pages.length)) + 'px'
                : 20000 +'px';

            setSliderWidth(totalsliderWidth);
          }
          
        }
      });
      
      
      if (pageViewPlaceholder.current && storyContainer.current && pageIndicatorContainer.current) {
        resizeObserver.observe(pageViewPlaceholder.current);
        resizeObserver.observe(storyContainer.current);
        resizeObserver.observe(pageIndicatorContainer.current);
      }
    
      return () => {
        resizeObserver.disconnect();
      };
    }, [storybookData, pageViewPlaceholder.current, storyContainer.current, pageIndicatorContainer.current]);
      



    //Controls MP3 file
    let audioRef = useRef(null);

    const playPageAudio = (selectedPage) => {
      audioRef.current = new Audio(storybookData.pages[selectedPage].narration);
            audioRef.onloadedmetadata = function() {
                setAnimated(true);
                setTimeout(() => {
                setAnimated(false);
                }, audioRef.duration * 1000);
            };
    }

    // play mp3 file for each page automatically
    useEffect(() => {
        if (storybookData && storybookData.pages && storybookData.pages.length > 0 && selectedPage < storybookData.pages.length) {
            // If there is already an audio playing, stop it.
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current.currentTime = 0;
            }

            playPageAudio(selectedPage)

            // Assign the current audio to the reference.
            if (!muted && selectedPage !== 0) {
                audioRef.current.play();
            }
            
            if (storybookData.pages[selectedPage].narration === "") {
                setAnimated(false);
            }

            if (selectedPage < numberOfPages) {
                setNextArrow(true);
            } else {
                setNextArrow(false);
            }

            if (selectedPage > 0) {
                setPrevArrow(true);
            } else {
                setPrevArrow(false);
            }
        }
    }, [selectedPage]);


    //Play Audio of first new page when new pages are added
    // useEffect(() => {
    //   if (storybookData.pages.length === previousNumberOfPages + 1) {
    //     playPageAudio();
    //     setPreviousNumberOfPages(storybookData.pages.length);
    //   }
    // }, [storybookData]);


    const toggleMute = () => {
        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current.currentTime = 0;
        }
        setMute(!muted);
      }
      
      const narratorClicked = () => {
        // Check if audio is playing
        if (audioRef.current === null && !muted) {
          audioRef.current = new Audio(storybookData.pages[selectedPage].narration);
          audioRef.current.play();
      
          setAnimated(true);
          audioRef.current.onloadedmetadata = function() {
            setTimeout(() => {
              setAnimated(false);
            }, audioRef.current.duration * 1000);
          };
        } 
        // Check if audio is paused instead
        else if (audioRef.current.currentTime > 0 && !muted) {  
          audioRef.current.pause();
          audioRef.current.currentTime = 0;
          setAnimated(false);
          audioRef.current.onloadedmetadata = function() {
            setTimeout(() => {
              setAnimated(false);
            }, audioRef.current.duration * 1000);
          };
        }
        // If neither, start playing
        else if (!muted) {
          audioRef.current.play();
          setAnimated(true);
          audioRef.current.onloadedmetadata = function() {
            setTimeout(() => {
              setAnimated(false);
            }, audioRef.current.duration * 1000);
          };
        } 
    }


    const storyPart = () => {
      if ('pages' in storybookData) {
        if (storybookData.pages.length === (storybookData.pages.length/storybookStep)) {
          return "middle";
        } else if (storybookData.pages.length === (storybookData.pages.length/storybookStep)) {
          return "ending";
        } else if (storybookData.pages.length === (storybookData.pages.length/storybookStep)) {
          return "title";
        } else {
          return "loading"
        }
      } else {
        return "loading"
      }
    }




    const nextPage = () => {
        //stop audio
        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current.currentTime = 0;
          setAnimated(false);
        }
    
        //Check if there is a next page. One additional page is accounted for for prompting/finish pages not included in the arrays

        if (selectedPage < numberOfPages) {
          setSelectedPage(selectedPage + 1);
        }

      }
    
      const previousPage = () => {
        if (selectedPage > 0) {
          setSelectedPage(selectedPage - 1);
        }
      }

    //Play first page
    const playStory = () => {
        audioRef.current = new Audio(storybookData.pages[0].narration);
        audioRef.current.play();
        setAnimated(true);
        audioRef.current.onloadedmetadata = function() {
          setTimeout(() => {
            setAnimated(false);
          }, audioRef.current.duration * 1000);
        };
      }

    const handlePlayMuted = () => {
      setMute(true);
      setStoryInitialized(true)
    }

    const handlePlayUnmuted = () => {
      
      setMute(false);
      setStoryInitialized(true);
      setTimeout(() => {
        playStory();
      }, 1000);
    }

  return (
    <div id="storyContainer" ref={storyContainer} style={{width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'stretch', position: 'relative', paddingBottom: '4vw'}}>
    {storybookData && storybookData.initialPrompt ? (
        <div style={{width: '100%', display: 'flex'}}>


            {///////////////////////////
            //Step 1: Generating Beginning
            ////////////////////////////
              !storybookData.hasOwnProperty('pages') && storybookData.hasOwnProperty('initialPrompt') || generationFailure && generationFailure.stage === 'beginning' && generationFailure.showFailureMode ? (

                <Grid xs={12} alignItems="center" style={{flexWrap: "wrap"}}>
                  <LoadingScreen 
                    message="Creating Story Beginning..." 
                    prompt={storybookData.initialPrompt}
                    loadingPercentage={storybookData.hasOwnProperty('loadingPercentage') ? storybookData.loadingPercentage : 0}
                    generationFailure={ generationFailure }
                    regenerateStorybookPart={regenerateStorybook}
                    />
                </Grid>

              ) : null}
              
              {'pages' in storybookData && 'initialPrompt' in storybookData && !(generationFailure) || generationFailure && generationFailure.stage != 'beginning' ? (

                ///////////////////////////
                //Step 2: Read Beginning
                //////////////////////////

                <Grid.Container style={{width: '100%', display: 'flex', flexWrap: 'wrap'}}>
                  {/* Storybook Initialization */
                  
                  !storyInitialized && !doesNotExist && 'pages' in storybookData ? (  
                    <Grid.Container id="initialAction" xs={12} wrap="wrap" direction='row' css={{position: 'absolute', zIndex: '3', top: '0', left: '0', h: '100%', w: '100%', padding: '15px', background: 'rgba(0 0 0 / 70%)'}}>
                      <Grid  xs={12} justify="center" alignItems='center'>
                        <Grid xs={12} sm={9} md={5} lg={3} justify="center" alignItems='center' align="center">
                          <Text h2>
                            {'title' in storybookData ? storybookData.title : storybookData.initialPrompt}
                          </Text>
                        </Grid>
                      </Grid>
                      <Grid xs={12} justify="center" alignItems='flex-start' css={{flexWrap: 'wrap'}}>
                        <span>
                          <Button css={{m: '$2'}} icon={<i className="ri-volume-down-fill"></i>} onPress={() => handlePlayUnmuted()}>
                            Play with Narration
                          </Button>
                          <Button bordered css={{m: '$2', background: '$white'}} icon={<i className="ri-volume-mute-fill"></i>} onPress={() => handlePlayMuted()}>
                            <strong>Play Muted</strong>
                          </Button>
                          </span>
                      </Grid>
                    </Grid.Container>
                  ) : null}
                  <Grid xs={12} css={{position: 'relative', zIndex: '2'}}>
                    <Grid.Container justify="center" className='fade-in-top-1'>
                      <Grid
                        className="pageIndicators"
                        ref={pageIndicatorContainer}
                        xs={12}
                        justify="center"
                        style={{width: storyPageWidth}}
                        >
                            {/* Page Indicator */}
                            <PageIndicator 
                            type={type}
                            storybookData={storybookData}
                            selectedPage={selectedPage}
                            animated={animated}
                            muted={muted}
                            selectNewPage={setSelectedPage}
                            narratorClicked={narratorClicked}
                            toggleMute={toggleMute}
                            />
                            
                        </Grid>
                      </Grid.Container>
                    </Grid>
                    <Grid xs={12} style={{alignSelf: 'flex-start'}}>
                      <Grid.Container className="pageSection">
                        {/* Viewport Layout */}
                        <Grid xs={12} justify="center" style={{flexWrap: 'wrap'}}>
                            <Grid xs={0} md={0} lg={1} justify="flex-end" alignItems="center" css={{p: "$15"}}>
                              {/* Mobile Previous Button */}
                              <Text color="$primary" h1 onClick={previousPage} className={prevArrow ? null : 'fadedOpacity' }>
                                  <i className="ri-arrow-left-s-line cursorPointer"></i>
                              </Text>
                            </Grid>
                            <Grid id="pageViewPlaceholder" ref={pageViewPlaceholder} xs={11} sm={9} md={8} lg={8} justify="center" style={{paddingTop: pagePaddingTop}}>
                              {/** 
                               *
                               Invisible PLACEHOLDER for Page 
                              
                              */
                              'pages' in storybookData && storybookData.pages[selectedPage] && selectedPage <= numberOfPages ? (
                              <span style={{opacity: '0', width: '100%', position: 'relative'}}>

                                  <StorybookPage 
                                      type="placeholder"
                                      storybookData={storybookData}
                                      page={storybookData.pages[selectedPage]}
                                      pageIndex={selectedPage}
                                  />

                                  {/* Page Touch Controls */}
                                  <Grid.Container id="TouchControls" style={{position: 'absolute', top: '0', left: '0', width: '100%', height: pageViewPlaceholder.current ? pageViewPlaceholder.current.getBoundingClientRect().height : 0}}>
                                    <Grid xs={6} onClick={previousPage}></Grid>
                                    <Grid xs={6} onClick={nextPage}></Grid>
                                  </Grid.Container>

                              </span>
                              ) : null }

                              {/* Prompt Pages */}
                              {type === 'create' && selectedPage === numberOfPages ? (
                                <div className="storybookPage" 
                                style={{
                                    width: storyPageWidth + 'px',
                                    opacity: 0,
                                    transition: "all 0.5s ease-in-out",
                                    }}>
                                
                                    <PromptPages
                                    storybookData={storybookData}
                                    storyPageWidth={storyPageWidth}
                                    storyPart={storyPart ? storyPart() : null}
                                    onData={getStorybookPart}
                                    />
                                    
                                </div>
                              ) : null}
                            </Grid>

                            
                        
                            <Grid xs={0} sm={0} md={0} lg={1} justify="flex-start" alignItems="center" css={{p: "$15"}}>
                              {/* Desktop Next Button */}
                              <Text color="$primary" h1 onClick={nextPage} className={nextArrow ? 'pageChangeBtn' : 'fadedOpacity pageChangeBtn'}>
                                  <i className="ri-arrow-right-s-line cursorPointer"></i>
                              </Text>
                            </Grid>
                            {/* Mobile Prev/Next Buttons */}
                            <Grid xs={12} md={12} lg={0}>
                              <Grid.Container justify="center" className="fade-in-top-1">
                                  <Grid xs={6} justify="center" alignItems="center">
                                  <Text color="$primary" h1 onClick={previousPage} className={prevArrow ? null : 'prevOpacity'}>
                                      <i className="ri-arrow-left-s-line cursorPointer"></i>
                                  </Text>
                                  </Grid>
                                  <Grid xs={6} justify="center" alignItems="center">
                                      <Text color="$primary" h1 onClick={nextPage} className={nextArrow ? null : 'fadedOpacity'}>
                                      <i className="ri-arrow-right-s-line cursorPointer"></i>
                                      </Text>
                                  </Grid>
                              </Grid.Container>
                            </Grid>
                        </Grid>
                      </Grid.Container>
                    </Grid>
                    


                        
                    {/* Page */}
                    <Grid.Container id="pageContainer"
                        style={{
                        width: sliderWidth,
                        paddingLeft: beginningSpace,
                        transform: 'translateX(' + (storyPageWidth * selectedPage * -1) + 'px)',
                        transition: 'all 0.5s ease-in-out'
                        }}>

                        <Grid.Container justify="center" className='fade-in-top-1'>
                          <Grid 
                            style={{height: pageIndicatorHeight}}
                            >
                              {/* Page Indicator Placeolder */}
                                  
                            </Grid>
                        </Grid.Container>

                        {'pages' in storybookData && storybookData.pages.map((page, index) => {
                        if (page !== undefined) {
                            return (
                                <div className="storybookPage pageSection" key={index} 
                                    style={{
                                    width: storyPageWidth + 'px',
                                    opacity: selectedPage === index ? 1 : 0.67,
                                    transform: selectedPage === index ? 'scale(1)' : 'scale(0.9)',
                                    transition: "all 0.5s ease-in-out",
                                    paddingTop: pagePaddingTop
                                    }}>
                                    <StorybookPage 
                                      type="visible"
                                      storybookData={storybookData}
                                      page={page}
                                      pageIndex={index}
                                    />
                                </div>
                            )} else {
                                return (
                                    <Text key={index}>Loading...</Text>
                                )
                            } 
                            })
                        }
                        
                        {/* Prompt Pages */}
                        {type === 'create' ? (
                            <div className="storybookPage" 
                            style={{
                                width: storyPageWidth + 'px',
                                opacity: 'pages' in storybookData && selectedPage === storybookData.pages.length ? 1 : 0.67,
                                transform: 'pages' in storybookData && selectedPage === storybookData.pages.length ? 'scale(1)' : 'scale(0.9)',
                                transition: "all 0.5s ease-in-out",
                                }}>
                            
                                <PromptPages
                                  storybookData={storybookData}
                                  storyPageWidth={storyPageWidth}
                                  storyPart={storybookData.storyPart ? storybookData.storyPart : null}
                                  notSuitable={notSuitable}
                                  onData={getStorybookPart}
                                />
                                
                            </div>
                    ) : null}
                            
                  </Grid.Container>
                </Grid.Container>
              ) : null }

            </div>
            ) : ( /* Loading User Data */
            <>
            { doesNotExist || isCompleted ? (
              <>
                { //Error: No Story Found
                
                doesNotExist ? (
                  <Grid xs={12} alignItems="center">
                    <Grid.Container justify="center" className="fade-in-top-1">
                        <Grid xs={12} sm={10} md={9} lg={8} justify="center">
                          <Text h3 color="$gray800">A book with this ID does not exist</Text>
                        </Grid>
                        <Row justify="center">
                          <Button bordered auto onClick={() => window.location.href = "/storyspinnerai"}>Go Home</Button>
                        </Row>
                    </Grid.Container>
                  </Grid>
                ) : null }
                { isCompleted ? (
                  <Grid xs={12} alignItems="center">
                    <Grid.Container justify="center" className="fade-in-top-1">
                        <Grid xs={12} sm={10} md={9} lg={8} justify="center">
                          <Text h3 color="$gray800">This book is completed!</Text>
                        </Grid>
                        <Row justify="center">
                          <Button bordered auto onClick={() => window.location.href = `/readStorybook?id=${bookId}`}>Read Book</Button>
                        </Row>
                    </Grid.Container>
                  </Grid>
                ) : null }
              </>
            ) : (
                //Loading User Data
                <Row justify="center" className="fade-in-top-0" style={{alignItems: "center"}}>
                  <Text h1 color="gradient" style={{display: 'flex', alignItems: 'center'}}>
                      <Loading type="spinner" color="currentColor" size="lg" style={{marginRight: '10px'}} />
                      <Text color="inherit" span style={{marginBottom: '5px'}}>Loading...</Text>
                  </Text>
                </Row>
            )}
        </>
        )}
    </div>
  );
};

export default Storybook;
