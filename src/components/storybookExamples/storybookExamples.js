import React, { useState, useEffect } from 'react';
import { Grid, Text, Tooltip, Card } from '@nextui-org/react';
import Storybook from '../storybook/storybook';

const storybookExamples = ({exampleStorybooks}) => {

    const [selectedStorybook, setSelectedStorybook] = useState(0);
    const [storybookData, setStorybookData] = useState(null);

    //Map each exampleStorybook property to a single array
    useEffect(() => {
        if (exampleStorybooks) {
            
            const extractInstancesFromObject = (obj) => {
                const instancesArray = [];
              
                for (const key in obj) {
                  if (obj.hasOwnProperty(key) && typeof obj[key] === 'object') {
                    instancesArray.push(obj[key]);
                    obj[key] = null; // Optionally, remove the property from the original object
                  }
                }
              
                return instancesArray;
              }

            const storybookData = extractInstancesFromObject(exampleStorybooks);
            setStorybookData(storybookData);
        }
    }, [exampleStorybooks]);

  return (
    <Grid.Container id="examples_section" justify="center" wrap="wrap" css={{ py: '$15', px: '$5', mt: '-$17' }}>
        <Grid xs={12} justify='center'>
            <Text
            h3
            align="center"
            css={{color: "$black", lineHeight: '1.2', p: '$4', mt: '-$3', background: 'rgb(255,255,255)', padding: '7px 30px', borderRadius: '50px'}}
            >
            <strong><em>You decide the beginning, the middle, and the end!</em></strong>
            </Text>
        </Grid>
        <Grid xs={12} justify='center'>
            <Text h4 b i css={{color: '$white', padding: '3px 20px', mb: '$10'}}>Check Out Some Examples <i className="ri-arrow-down-double-line"></i></Text>
        </Grid>

        <Grid xs={12} justify='center' css={{mb: '50px'}}>
        {/* For each examplestorybook */
            storybookData && storybookData[0] ? (
                storybookData.map((book, index) => {
                    return (
                        <Grid xs={4} sm={3} md={3} lg={2} justify='center' key={index}>
                            <Tooltip content={`Read "${book.title}"`} style={{ width: '100%', cursor: 'pointer' }} onClick={() => setSelectedStorybook(index)}>
                                <Card
                                    css={{ w: "100%", h: "200px" }}
                                    isPressable
                                    isHoverable
                                >
                                    <Card.Body css={{ p: 0 }}>
                                        <Card.Image
                                            src={book.pages[0].image}
                                            width="100%"
                                            height="100%"
                                            objectFit="cover"
                                            alt="Card example background"
                                        />
                                    </Card.Body>
                                </Card>
                            </Tooltip>
                        </Grid>
                    )
                })
            ) : null
        }
        </Grid>

        <Grid xs={12} sm={11} md={10} lg={9} justify='center'>
            <Text h2 align="center">
                {storybookData && storybookData[selectedStorybook] ? storybookData[selectedStorybook].title : 'Loading...'}
            </Text>
        </Grid>
        <Grid xs={12} sm={11} md={10} lg={9} justify='center' wrap='wrap' css={{mb: '-15px', zIndex: '10'}}>
            
            <Text
                h6
                align="center"
                css={{color: "$black", lineHeight: '1.2', p: '$4', background: 'rgb(255,255,255)', padding: '3px 20px', borderRadius: '50px'}}
                >
                <strong><em>Initial Prompt for First Five Pages</em></strong>
            </Text>
        </Grid>
        <Grid xs={12} sm={11} md={10} lg={9} justify='center' wrap='wrap' css={{mb: '$10'}}>
            <Text css={{px: '$10', py: '$2'}} style={{border: '1px solid white', borderRadius: '100px', textAlign: 'center'}}>
                📖 <em>{storybookData && storybookData[selectedStorybook] ? storybookData[selectedStorybook].initialPrompt : ''}</em>
            </Text>
        </Grid>

        <Grid xs={12} sm={11} md={10} lg={9}>
            <Storybook
                type="read"
                storybookData={storybookData && storybookData[selectedStorybook] ? storybookData[selectedStorybook]: null}
                doesNotExist={false}
                pagesPerSection={5}
                getStorybookPart={null}
            />
        </Grid>
      </Grid.Container>
  );
};

export default storybookExamples;