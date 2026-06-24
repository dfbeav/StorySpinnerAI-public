import { Grid, Text } from '@nextui-org/react';

const ExamplesSection = () => {

  return (
    <Grid.Container id="examples_container" className="landing_page_sections" justify="center">
        <Grid xs={12} justify='center'>
            <Text h1 css={{lineHeight: '1'}}>Examples</Text>
        </Grid>

        <Grid xs={12}>

        </Grid>
        
    </Grid.Container>
  );
};

export default ExamplesSection;
