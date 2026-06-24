import { Grid, Text, Image } from '@nextui-org/react';
import ScrollFadeComponent from '../ScrollFadeComponent';
import PriceCards from '../pricing/priceCards';

const PricingSection = (pricingData) => {

  return (
    <div className="appMaxWidth">
      <Grid.Container id="pricing_section" justify="center" alignContent='center' css={{padding: '$20 $10'}}>
        <Grid xs={12} justify='center' css={{paddingTop: '$10', paddingBottom: '$10'}}>
          <ScrollFadeComponent delayTime="4">
            <Text
              h2
              css={{
                display: 'flex',
                alignItems: 'center',
                color: '$white',
                fontWeight: 'bold',
              }}>
                Pricing
            </Text> 
          </ScrollFadeComponent>
        </Grid>
        <Grid id="landingPagePricing" xs={12} css={{'@xs': {pb: '$0', marginBottom: '$10'}, '@md': {pb: '$20', marginBottom: '$10'}}} direction='column'>
          
          {/* PRICE CARDS */}
          <PriceCards pricingData={pricingData} />

          <ScrollFadeComponent delayTime="5" id="landingPagePricingArt">
            <Image
              width='300px'
              height='189px' 
              src="/images/storybookAI_biplane_cat.png"
              alt="Cat Pilot Illustration"
              className='desktop'
            />
          </ScrollFadeComponent>

          <ScrollFadeComponent delayTime="5">
            <Image
              width='300px'
              height='189px' 
              src="/images/storybookAI_biplane_cat.png"
              alt="Cat Pilot Illustration"
              className='mobile'
            />
          </ScrollFadeComponent>
        </Grid>
      </Grid.Container>
    </div>
  );
};

export default PricingSection;
