//SelectNarrator.js
import { useState, useEffect } from "react";
import { Grid, Text } from "@nextui-org/react";

import Narrator from "./narrator";
import { narrators } from "./_narrator_data";

const SelectNarrator = ({selectedNarrator, updatedNarratorSelection}) => {

    const [narratorsWithAudio, setNarratorsWithAudio] = useState([]);

    const [currentAudio, setCurrentAudio] = useState(null);
    const [audioOn, setAudioOn] = useState(true);

    const [animateIt, setAnimateIt] = useState(false);
    
    const [adaClicks, setAdaClicks] = useState(0);
    const [barnebyClicks, setBarnebyClicks] = useState(0);
    const [georgeClicks, setGeorgeClicks] = useState(0);
    const [lynnClicks, setLynnClicks] = useState(0);
    const [malaClicks, setMalaClicks] = useState(0);
    const [peterClicks, setPeterClicks] = useState(0);


    useEffect(() => {
        const narratorsCopy = [...narrators];
        narratorsCopy.forEach(narrator => {
          const audioClips = [
            new Audio(`/audio/${narrator.id}_welcome_0.mp3`),
            new Audio(`/audio/${narrator.id}_welcome_1.mp3`),
            new Audio(`/audio/${narrator.id}_welcome_2.mp3`),
          ];

          audioClips.forEach(audioClip => {
            audioClip.load();
          });

          narrator.audioClips = audioClips;
        });
        setNarratorsWithAudio(narratorsCopy);
      }, []);

      

    const handleAdaClick = () => {
        if (adaClicks < 2) {
            setAdaClicks(adaClicks + 1);
        } else {
            setAdaClicks(0);
        }
    }

    const handleBarnebyClick = () => {
        if (barnebyClicks < 2) {
            setBarnebyClicks(barnebyClicks + 1);
        } else {
            setBarnebyClicks(0);
        }
    }

    const handleGeorgeClick = () => {
        if (georgeClicks < 2) {
            setGeorgeClicks(georgeClicks + 1);
        } else {
            setGeorgeClicks(0);
        }
    }

    const handleLynnClicks = () => {
        if (lynnClicks < 2) {
            setLynnClicks(lynnClicks + 1);
        } else {
            setLynnClicks(0);
        }
    }

    const handleMalaClicks = () => {
        if (malaClicks < 2) {
            setMalaClicks(malaClicks + 1);
        } else {
            setMalaClicks(0);
        }
    }

    const handlePeterClicks = () => {
        if (peterClicks < 2) {
            setPeterClicks(peterClicks + 1);
        } else {
            setPeterClicks(0);
        }
    }

    const updateNarrator = (index) => {
        // Update the selected narrator
        updatedNarratorSelection(index);
    
        // Play the audio for the selected narrator

        // If there's a current audio playing, stop it
        if (audioOn && currentAudio) {
            currentAudio.pause();
            currentAudio.currentTime = 0; // Optional, reset audio to start
            }
        
        // Now start the new audio
        const clicks = [adaClicks, barnebyClicks, georgeClicks, lynnClicks, malaClicks, peterClicks];
        const handleClick = [handleAdaClick, handleBarnebyClick, handleGeorgeClick, handleLynnClicks, handleMalaClicks, handlePeterClicks];
        
        if (audioOn) {
            const audioClip = narratorsWithAudio[index].audioClips[clicks[index]];


            const audioDuration = audioClip.duration * 1000;

            setAnimateIt(true);
            setTimeout(() => {
                setAnimateIt(false);
            }, audioDuration)
            
            
            setCurrentAudio(audioClip); // Set the new audio as the current audio
            handleClick[index](); // Increment the click count for the narrator

            audioClip.play();
        }
        
    }

    const handleToggleAudio = () => {
        
        setAudioOn(!audioOn);

        if (audioOn && currentAudio) {
            currentAudio.pause();
            currentAudio.currentTime = 0;
        }
    }


    return (
        <>
            <Grid lg={12} justify="center" css={{marginTop: '$10'}}>
                <Text h5 css={{marginRight: '1rem', color: '$accents6'}}>
                    <em>
                        Choose Your Narrator
                        &nbsp;
                        <i 
                            className={audioOn ? 'mute-button ri-volume-up-fill' : 'mute-button ri-volume-mute-fill'}
                            onClick={() => handleToggleAudio() }
                            ></i>
                    </em>
                </Text>
            </Grid>
            <Grid xs={12} css={{marginBottom: '$10', overflow: 'auto', justifyContent: 'flex-start', '@sm': {justifyContent: 'center'}}}>
                {/* for each item in narrators, list each one */}
                {narrators.map((narrator, index) => (
                    <div onClick={() => updateNarrator(index) } key={index}>
                        <Narrator
                            narratorId={narrator.id}
                            showName={true}
                            selected={selectedNarrator === index}
                            animateIt={selectedNarrator === index && animateIt}
                            />
                    </div>
                ))}
            </Grid>
        </>
    )
};

export default SelectNarrator;