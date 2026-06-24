import { Grid, Text, Card, Image } from '@nextui-org/react';
const testimonialsAll = require('./testimonialsData.js');
import ScrollFadeComponent from '../ScrollFadeComponent';
import ArticleCard from '../articles/articleCards';

import { articleData } from '../articles/_articleData';


const LearnMoreSection = () => {

  return (
    <Grid.Container id="learnMore_section" justify="center" alignContent='center' css={{padding: '$10'}}>
      <Grid xs={12} justify='center' alignItems='center' direction='column' css={{paddingTop: '$20', paddingBottom: '$10'}}>
        <ScrollFadeComponent delayTime="4">
          <Image
              width='150px'
              height='auto' 
              src="/images/storySpinnerAI_logo_white.svg"
              alt="StorySpinnerAI"
              css={{marginBottom: '$10'}}
            />
        </ScrollFadeComponent>
        <ScrollFadeComponent delayTime="5">
          <Text
            h2
            css={{
              display: 'flex',
              alignItems: 'center',
              color: '$white',
              fontWeight: 'bold',
            }}>
              Learn More
          </Text> 
        </ScrollFadeComponent>
      </Grid>
      <Grid xs={12} justify='center' css={{paddingBottom: '$10'}}>
        <Grid.Container gap={2} className="appMaxWidth" css={{alignItems: 'stretch'}}>
          <Grid xs={12} sm={4}>
            <ScrollFadeComponent delayTime="4" styles={{display: "flex"}}>
              <ArticleCard articleType={"learnMore"} article={articleData.learnMore[0]} maxWord={25} />
            </ScrollFadeComponent>
           </Grid>
           <Grid xs={12} sm={4}>
            <ScrollFadeComponent delayTime="5" styles={{display: "flex"}}>
              <ArticleCard articleType={"learnMore"} article={articleData.learnMore[1]} maxWord={25} />
            </ScrollFadeComponent>
          </Grid>
          <Grid xs={12} sm={4}>
            <ScrollFadeComponent delayTime="6" styles={{display: "flex"}}>
              <ArticleCard articleType={"learnMore"} article={articleData.learnMore[2]} maxWord={25} />
            </ScrollFadeComponent>
          </Grid>
        </Grid.Container>
      </Grid>
      <Grid xs={12} justify='center' css={{paddingTop: '$20', paddingBottom: '$10'}}>
        <ScrollFadeComponent delayTime="4">
          <Text
            h3
            css={{
              display: 'flex',
              alignItems: 'center',
              color: '$white',
              fontWeight: 'bold',
            }}>
              What People Are Saying
              <i className="ri-chat-4-line" style={{padding: '10px', marginTop: '5px'}}></i>
          </Text> 
        </ScrollFadeComponent>
      </Grid>
      <Grid xs={12} css={{paddingBottom: '$20'}}>
        <Grid.Container gap={2} justify="center" alignContent='center'>
          {testimonialsAll.map((testimonial, index) => (
            <Grid xs={10} md={3} lg={2} key={index} justify="center">
              <ScrollFadeComponent delayTime={index + 4} styles={{display: 'flex', alignItems: 'stretch'}}>
                <Card>
                  <Card.Body css={{ px: "$10", pb: '0' }}>
                    <Text
                      h4
                      weight={'bold'}
                      css={{
                        lineHeight: "1.4",
                        fontStyle: 'italic',
                      }}
                      >"{testimonial.review}"</Text>
                  </Card.Body>
                  <Card.Footer css={{ p: "$10" }}>
                    <Text
                    h6
                    css={{
                      display: 'flex',
                      alignItems: 'center',
                    }}
                    >
                      <i className='ri-chat-1-line' style={{padding: '5px'}}></i>
                      {testimonial.name}</Text>
                  </Card.Footer>
                </Card>
              </ScrollFadeComponent>
            </Grid>
          ))}
        </Grid.Container>
      </Grid>
    </Grid.Container>
  );
};

export default LearnMoreSection;
