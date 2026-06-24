import React from "react";
import { Grid, Text, Tooltip } from "@nextui-org/react";
import Narrator from "../narrators/narrator";

const PageIndicator = ({type, storybookData, selectedPage, animated, muted, selectNewPage, narratorClicked, toggleMute}) => {

    return (
        <Grid.Container justify="center" css={{px: '$10'}}>
            <Grid xs={0} sm={2} md={3} lg={2}></Grid>
            <Grid xs={9} sm={8} md={6} css={{alignItems: 'center', justifyContent: 'flexStart',
                '@xs': {justifyContent: 'center'} }}>


                {'pages' in storybookData && storybookData.pages.map((page, index) => {
                    return (
                        <Tooltip content={'Page '+ (index + 1)} key={index}>
                            <Text
                                color={index === selectedPage ? 'primary' : ''}
                                css={{fontSize: '0.7em',
                                    '@xs': {
                                        fontSize: '1em',
                                    },
                                    '@sm': {
                                        fontSize: '1em',
                                    }}}
                                    >
                                <i
                                    className="ri-checkbox-blank-circle-fill cursorPointer"
                                    style={{margin: '2px'}}
                                    onClick={() => selectNewPage(index)}
                                    ></i>
                            </Text>
                        </Tooltip>
                    )
                })}

                {type === 'create' &&
                    <Tooltip content="Next Step" key={storybookData.pages.length }>
                        <Text color={selectedPage === storybookData.pages.length  ? 'primary' : ''}>
                            <i
                                className="ri-send-plane-2-fill cursorPointer"
                                style={{marginLeft: '12px'}}
                                onClick={() => selectNewPage(storybookData.pages.length )}
                                ></i>
                        </Text>
                    </Tooltip>
                }
                

            </Grid>
            <Grid xs={3} sm={2} md={3} lg={2} alignItems="center">
                <Tooltip content={animated ? "Stop Audio" : "Replay Audio"}>
                    <span onClick={() => narratorClicked()}>
                        <Narrator
                            narratorId={storybookData.narratorId}
                            showName={false}
                            selected={true}
                            animate={animated} />
                    </span>
                </Tooltip>
                <Tooltip content={muted ? "Unmute" : "Mute"} style={{display: 'flex', alignItems: 'center'}}>
                    <Text h3 color={muted ? "gray800" : "primary"} style={{marginBottom: '0', cursor: 'pointer'}}>
                        <i className={muted ? "ri-volume-mute-fill" : "ri-volume-up-line"} onClick={() => toggleMute()}></i>
                    </Text>
                </Tooltip>
            </Grid>
        </Grid.Container>
    )

};

export default PageIndicator;