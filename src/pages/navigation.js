import { useState, useEffect } from 'react';
import { Navbar, Button, Link, Image, Text } from '@nextui-org/react';

const Navigation = () => {
    const [windowWidth, setWindowWidth] = useState(0);

    //Get WindowWidth
    useEffect(() => {
        const handleResize = () => setWindowWidth(window.innerWidth);
        // Trigger the function right away
        handleResize();
        // Subscribe to window resize events
        window.addEventListener('resize', handleResize);
        // Make sure to clean up event listener on component unmount
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <Navbar isBordered>
          <Navbar.Brand>
            <Link href="/">
            {// If this is desktop, show the full logo. If this is mobile, show the small logo.
              windowWidth > 768 ? (
                <Image
                  src="/images/storySpinnerAI_logo_full_white.svg"
                  width="308px"
                  height="50px"
                  alt="StorySpinnerAI"
                />
              ) : (
                <Image
                  src="/images/storySpinnerAI_logo_full_white.svg"
                  width="222px"
                  height="36px"
                  alt="StorySpinnerAI"
                  css={{paddingRight: '$10'}}
                />
              )
            }
            </Link>
          </Navbar.Brand>
          {/* <Navbar.Content>
            <Navbar.Link color="inherit" href="/login">
              Login
            </Navbar.Link>
            <Navbar.Item>
                <Button auto color="primary" href="/signup">
                Sign Up
              </Button>
            </Navbar.Item>
          </Navbar.Content> */}

          <Navbar.Content gap={0}>
            <Navbar.Link href="/#examples_section" hideIn="sm" css={{ padding: '0 10px' }}>
              <Text h4 css={{fontWeight: 'normal', marginBottom: '0'}}>
                Examples
              </Text>
            </Navbar.Link>
            <Navbar.Link href="/#features_section" hideIn="sm" css={{ padding: '0 10px' }}>
              <Text h4 css={{fontWeight: 'normal', marginBottom: '0'}}>
                Features
              </Text>
            </Navbar.Link>
            {/* <Navbar.Link href="#examples">
              Examples
            </Navbar.Link> */}
            <Navbar.Link href="/#learnMore_section" hideIn="sm" css={{ padding: '0 10px' }}>
              <Text h4 css={{fontWeight: 'normal', marginBottom: '0'}}>
                Learn More
              </Text>
            </Navbar.Link>
            <Navbar.Link href="/#pricing_section" hideIn="sm" css={{ padding: '0 10px' }}>
              <Text h4 css={{fontWeight: 'normal', marginBottom: '0'}}>
                Pricing
              </Text>
            </Navbar.Link>
            <Navbar.Item css={{ padding: '0 10px' }}>
                <Link href="/#preSignUpForm_section">
                  <Button auto color="primary">
                    <Text h5 css={{fontWeight: 'normal', marginBottom: '0'}}>
                      Get Updates
                    </Text>
                </Button>
              </Link>
            </Navbar.Item>
          </Navbar.Content>
        </Navbar>
      )
}

export default Navigation;