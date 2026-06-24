import { Grid, Text, Image } from '@nextui-org/react';
import FeaturesList from "./featuresList";
import ScrollFadeComponent from '../ScrollFadeComponent';

const FeaturesSection = () => {

  return (
    <Grid.Container id="features_section">
      <Grid xs={12} justify='center'>
        <Grid css={{maxWidth: '1400px!important'}}>
          <Grid.Container>
            <Grid xs={12} sm={5} justify='center' css={{alignItems: 'center', padding: '$15',}}>
              <Grid xs={12} direction="column" css={{maxWidth: '450px!important'}}>

                <ScrollFadeComponent delayTime="1">
                  <Text h1>Features</Text>
                </ScrollFadeComponent>

                <Grid xs={12}>
                  <FeaturesList />
                </Grid>
              </Grid>
            </Grid>
            <Grid xs={12} sm={7}>
              <Grid xs={12} css={{margin: '$15'}} id="featuresArt">
              <ScrollFadeComponent delayTime="5">
                <Image
                  width='100%'
                  height='auto' 
                  src="/images/bg_space_jellies.png"
                  alt="Space Jellies"
                />
                </ScrollFadeComponent>
              </Grid>
            </Grid>
            </Grid.Container>
          </Grid>
      </Grid>
    </Grid.Container>
  );
};

export default FeaturesSection;
