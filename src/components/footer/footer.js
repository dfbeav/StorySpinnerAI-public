import { Grid, Text, Link, Button, Input, Image } from '@nextui-org/react';

const currentYear = new Date().getFullYear();

import { articleData } from '../articles/_articleData';

const Footer = () => {
  return (
    <Grid css={{bg: '$gray50'}}>
        <div style={{height: '3px', w: '100%', background: 'white', marginBottom: '15px'}}></div>
    
        <div className="appMaxWidth">
            <Grid.Container id="footer" css={{padding: '0 $10 $10', color: '#fff'}}>
                <Grid xs={12} sm={6} md={6} lg={3} css={{padding: '20px'}} direction='column' >
                    <img
                        width='250px'
                        src="/images/storySpinnerAI_logo_full_white.svg"
                        alt="StorySpinnerAI"
                        style={{marginBottom: '15px'}}
                        />
                    <Text h5>
                    Bringing the most advanced AI to the next generation of storytellers.
                    </Text>
                    {/* <Text>
                        A product of Cerebral Machines, LLC
                    </Text> */}
                </Grid>

                <Grid xs={12} sm={6} md={6} lg={3} css={{padding: '20px'}} direction='column'>
                    <Text h3>Quick Links</Text>
                    <Link href={"/"} css={{color: '$white'}}>Home</Link>
                    {/* <Link css={{color: '$white'}}>Storybook Examples</Link> */}
                    <Link href={"/#features_section"} css={{color: '$white'}}>Features</Link>
                    <Link href={"/#preSignUpForm_section"} css={{color: '$white'}}>Sign Up For Updates</Link>
                    <Text css={{color: '$white'}}><em>contact@storyspinnerai.com</em></Text>
                </Grid>

                <Grid xs={12} sm={6} md={6} lg={3} css={{padding: '20px'}} direction='column'>
                    <Text h3>Learn More</Text>
                    <Link href={"/articles/learnMore/" + articleData.learnMore[0].id} css={{color: '$white'}}>{articleData.learnMore[0].title}</Link>
                    <Link href={"/articles/learnMore/" + articleData.learnMore[1].id} css={{color: '$white'}}>{articleData.learnMore[1].title}</Link>
                    <Link href={"/articles/learnMore/" + articleData.learnMore[2].id} css={{color: '$white'}}>{articleData.learnMore[2].title}</Link>
                    <Link href="/articlesList" css={{color: '$white'}}><strong>View All Articles <i className="ri-arrow-drop-right-line" style={{marginTop: '2px'}}></i></strong></Link>
                </Grid>

                <Grid xs={12} sm={6} md={6} lg={3} css={{padding: '20px'}} direction='column'>
                    <Text h3>Follow Us</Text>
                    <Link href="https://www.facebook.com/StorySpinnerAI" css={{color: '$white'}}><i className="ri-facebook-fill"></i> &nbsp;Facebook</Link>
                    <Link href="https://twitter.com/StorySpinner_AI" css={{color: '$white'}}><i className="ri-twitter-fill"></i> &nbsp;Twitter</Link>
                    {/* <Link href="#" css={{color: '$white'}}><i className="ri-instagram-fill"></i> &nbsp;Instagram</Link> */}
                    <Link href="https://www.youtube.com/channel/UCX4fXXke-b3nSq3f8Is-9AA" css={{color: '$white'}}><i className="ri-youtube-fill"></i> &nbsp;YouTube</Link>
                </Grid>

                <Grid xs={12} justify="center" alignContent='center' css={{margin: '50px 0 0 0'}}>
                    <Text>
                    © {currentYear} StorySpinnerAI. All Rights Reserved.
                    </Text>
                </Grid>
            </Grid.Container>
        </div>
    </Grid>
  );
};

export default Footer;
