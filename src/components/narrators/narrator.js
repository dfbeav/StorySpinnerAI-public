//narrator.js
import { Grid, Text } from "@nextui-org/react";

import RobotSprite from "./robotSprite";

const Narrator = ({narratorId, showName, selected, animateIt}) => {

    const textCSS = () => {
        if (selected) {
            return {
                color: '#0072F5',
                padding: '0 $5'
            }
        } else {
            return {
                color: '$accents8',
                padding: '0 $5'
            }
        }
    }
    const width = () => {
        if (showName) {
            return '150px';
        } else {
            return 'auto';
        }
    }

    const narratorName = narratorId.charAt(0).toUpperCase() + narratorId.substring(1);


    return (
        
        <div className={selected ? 'narratorPill selected' : 'narratorPill'} css={{width: width}}>

            <RobotSprite imagePath={'/images/robots/character_'+ narratorId +'.jpg'} animate={animateIt} />

            { showName ? (
                <Text b css={textCSS()}>{narratorName}</Text>
            ) : null}

        </div>
    )
};

export default Narrator;