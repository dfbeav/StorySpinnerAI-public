import { Grid, Text } from '@nextui-org/react';

const Feature = ({className, icon, title, description}) => {

  return (
    <Grid
      className={className}
      css={{display: 'flex', margin: '$5', paddingBottom: '$5'}}
      direction='column'
      >
      <Grid.Container>
        <Grid xs={12}>
          <Text
            h3
            css={{marginBottom: '0', lineHeight: '1.5'}}
          >
            <i className={icon} style={{transform: 'rotate(-15deg)', display: 'inline-block', marginRight: '10px'}}></i>
          </Text>
          <Text
            h4
            css={{marginBottom: '0', lineHeight: '1.5'}}
            >
            {title}
          </Text>
        </Grid>
      </Grid.Container>
      <Text
        css={{paddingLeft: '$7'}}
        >
        {description}
      </Text>
    </Grid>
  );
};

export default Feature;
