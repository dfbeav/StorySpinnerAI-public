import { useState, useEffect, useRef } from "react";


const RobotSprite = ({ imagePath, animate }) => {

    const narratorElement = useRef(null);

    const [spritePosition, setSpritePosition] = useState(0);
    const [intervalTime, setIntervalTime] = useState(getRandomInt(100, 400));
    const [classes, setClasses] = useState('narratorSprite');
    const [spriteWidth, setSpriteWidth] = useState(0);

    function getRandomInt(min, max) {
        min = Math.ceil(min);
        max = Math.floor(max);
        return Math.floor(Math.random() * (max - min + 1)) + min; 
    }

    useEffect(() => {
        //Get width of sprite
        const spriteWidth = narratorElement.current.offsetWidth;
        setSpriteWidth(spriteWidth);

        let timer;
        if (animate) {
            timer = setInterval(() => {
                setSpritePosition(prevPosition => prevPosition === 0 ? -1 * (spriteWidth) : 0);
                if (spritePosition === 0) {
                    setIntervalTime(getRandomInt(100, 400));
                } else {
                    setIntervalTime(100);
                }
            }, intervalTime);
        } else {
            setSpritePosition(0);
        }

        return () => {
            if (timer) {
                clearInterval(timer);
            }
        };
    }, [animate, spritePosition, intervalTime]);

    const handleClick = () => {
        setClasses('narratorSprite bounce-in-bck')

        setTimeout(() => {
            setClasses('narratorSprite')
        }, 1000)
    }

    const spriteStyle = {
        background: `url('${imagePath}') ${spritePosition}px center / 200% no-repeat`,
        transition: '0s',
        borderRadius: '100%',
    };

    return <div ref={narratorElement} style={spriteStyle} className={classes} onClick={handleClick}></div>;
}

export default RobotSprite;
