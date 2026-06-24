import { Grid, Spacer } from '@nextui-org/react';
import Feature from "./feature";
import ScrollFadeComponent from '../ScrollFadeComponent';

const FeaturesList = () => {

  return (
    <Grid xs={12} direction="column" align="left">
      <ScrollFadeComponent delayTime="2">
        <Feature
          className="fade-in-bottom delay-animation-1"
          icon="ri-book-open-line"
          title="Any Story You Can Dream Up"
          description="You choose the basic ideas for the beginning, middle, and end of your story, the AI will write the rest in seconds. Select from AI generated options or write your own... Let your imagination run wild!"
          />
      </ScrollFadeComponent>
      <ScrollFadeComponent delayTime="2">
        <Feature
        className="fade-in-bottom delay-animation-2"
          icon="ri-image-line"
          title="Automatic Illustrations"
          description="Our AI will automatically generate matching illustrations for each page of your story using AI magic."
          />
      </ScrollFadeComponent>
      <ScrollFadeComponent delayTime="3"> 
        <Feature
        className="fade-in-bottom delay-animation-3"
          icon="ri-speak-fill"
          title="Professional-Quality Narration"
          description="Your entire story will be narrated beginning to end by advanced AI. You'll be amazed it's not a professional voice actor!"
          />
      </ScrollFadeComponent>
    </Grid>
  );
};

export default FeaturesList;
