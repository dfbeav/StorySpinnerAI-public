
import { Grid, Text, Button, Spacer } from '@nextui-org/react';
import { TypeAnimation } from 'react-type-animation';
import Link from 'next/link';

const LandingHero = () => {

  return (
    <Grid.Container id="landing_container" justify="center" wrap="wrap" css={{ height: '85vh' }}>
        <Grid xs={12} sm={11} md={8} lg={6} alignItems="center" direction="column" css={{paddingLeft: '$5', paddingRight: '$5', paddingTop: '$20'
        }}>
          
          <Text
            h1
            align="center"
            css={{color: "$white", textShadow: "0 0 20px rgba(0,0,0,0.25)", lineHeight: '1.2',
              fontSize: '2.75rem',
              '@xs': {
                fontSize: '3.5rem',
              },
              '@sm': {
                fontSize: '3.75rem',
              },
              '@md': {
                fontSize: '4rem',
              },
            }}
            >
            Generate<br/> Interactive Storybook <br/>Adventures
          </Text>

          <Spacer y={1} />

          <Text
            h6
            align="center"
            color={'$black'}
            fontWeight="bold"
            style={{fontWeight: 'bold', marginBottom: '10px', fontSize: '1rem', background: 'rgb(255,255,255)', padding: '3px 7px', borderRadius: '50px', marginBottom: '-5px', position: 'relative', zIndex: '10'}}
            >
            <em>Create an illustrated story for...</em>
          </Text>

          <Text
            id="animated_text"
            weight="bold"
            css={{ backgroundColor: 'black', padding: '$5 $10', borderRadius: '50px', width: '100%',
              fontSize: '0.8rem',
              '@xs': {
                fontSize: '1rem',
              },
              '@sm': {
                fontSize: '1.1rem',
              },
              '@md': {
                fontSize: '1.2rem',
              },
            }}
            >
            📖 &nbsp;
            <TypeAnimation
              sequence={[
                // Same String at the start will only be typed once, initially
                'Hammy the hamster becomes a racecar driver',
                1333,
                'A young boy name John finds a time machine',
                1333,
                'Rover the dog becomes a famous pop singer',
                1333,
                'A girl named Sally saves a purple unicorn',
                1333,
                'Midnight the black cat flies to space',
                1333,
              ]}
              speed={50}
              repeat={Infinity}
            />
          </Text>

          <Link href="/#preSignUpForm_section">
            <Button
              color="primary"
              css={{ mt: '$15' }}
              >
              Get Notified of Launch
            </Button>
          </Link>

          
        </Grid>
      </Grid.Container>
  );
};

export default LandingHero;