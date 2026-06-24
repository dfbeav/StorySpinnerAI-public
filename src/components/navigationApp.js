// components/navigationApp.js
import { useState, useEffect } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase";
import { useRouter } from "next/router";
import { Navbar, Dropdown, Badge, Text, Button, Link, Image } from '@nextui-org/react';


function CurrentPage({labelName}) {
  return (
    <Text style={{display: 'flex'}}>
      <i className="ri-arrow-right-s-line" style={{marginLeft: '5px'}}></i> &nbsp;{labelName}
    </Text> 
  );
}


function CreditComponent({userData}) {
  return (
    <>
      {userData && userData.credits > 0 ? (
        <div className="navbarCredits">
            <Text b style={{display: 'inline-flex'}}><i className="ri-book-open-line" style={{marginRight: '8px'}}></i> Credits: {userData.credits}</Text>
        </div>
      ) : ( 
        <>
          {userData && windowWidth > 768 ? (
            
            <Link href="/paymentOptions">
              <Button bordered color="success" auto>
                  Buy credits
              </Button>
            </Link>
            
            ) : null}
        </>
        )}
      </>
  )
}



const NavigationApp = ({userData}) => {
  const router = useRouter();

  const [windowWidth, setWindowWidth] = useState(0);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      router.push("/login");
    } catch (err) {
      console.error(err.message);
    }
  };

  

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
        <Navbar.Brand style={{display: 'flex', alignItems:'center'}}>
          <Link href="/storyspinnerai">
            {// If this is desktop, show the full logo. If this is mobile, show the small logo.
              windowWidth > 768 ? (
                <Image
                  src="/images/storySpinnerAI_logo_full_white.svg"
                  width="233px"
                  height="50px"
                  alt="StorySpinnerAI"
                />
              ) : (
                <Image
                  src="/images/storySpinnerAI_logo_full_white.svg"
                  width="222px"
                  height="36px"
                  alt="StorySpinnerAI"
                  css={{paddingRight: '$8'}}
                />
              )
            }
            <Badge size="sm" enableShadow disableOutline color="success">
              Preview
            </Badge>
          </Link>
          
          {windowWidth > 768 ? (
            <>
              {router.pathname == "/paymentOptions" ? (
                <CurrentPage labelName="PAYMENT OPTIONS" />
              ) : null}

              {router.pathname == "/startNew" ? (
                <CurrentPage labelName="START NEW STORY" />
              ) : null}

              {router.pathname == "/createStorybook" ? (
                <CurrentPage labelName="CREATING STORY" />
              ) : null}
              {router.pathname == "/readStorybook" ? (
                <CurrentPage labelName="READ STORYBOOK" />
              ) : null}
            </>
          ) : null}
          
        </Navbar.Brand>
        {/* <Navbar.Content>
          <Navbar.Link href="/startNew">Create New Story</Navbar.Link>
          <Navbar.Link href="/mystories">My Stories</Navbar.Link>
        </Navbar.Content> */}
        <Navbar.Content css={{
            "@xs": {
              w: "12%",
              jc: "flex-end",
            },
          }}
          gap={0}
          >
          {/* Hide if on paymentOptions page */}
          {router.pathname !== "/paymentOptions" ? (

            <Navbar.Content css={{ padding: '0 10px' }}>
            {/* Show credits if user has credits */}

            {windowWidth > 768 ? (
              <CreditComponent
                userData={userData}
              />
            ) : null}
            </Navbar.Content>
          ) : null}
          <Dropdown placement="bottom-right" css={{ padding: '0 10px', marginTop: '7px' }}>
              <Navbar.Item>
                <Dropdown.Trigger>
                  <Text color="$white" style={{fontSize: '2rem'}}>
                    <i className="ri-menu-line cursorPointer" style={{fontSize: '2rem'}}></i>
                  </Text>
                </Dropdown.Trigger>
              </Navbar.Item>
              <Dropdown.Menu
                aria-label="User menu actions"
                color="secondary"
                onAction={(actionKey) => console.log({ actionKey })}
                disabledKeys={["myCredits"]}
              >

                {windowWidth < 768 ? (
                  <Dropdown.Item disabled key="myCredits">
                    <CreditComponent
                        userData={userData}
                      />
                  </Dropdown.Item>
                ) : null}

                <Dropdown.Item color="primary" key="buyCredits">
                  <Text>Buy Credits</Text>
                </Dropdown.Item>
                
                <Dropdown.Item key="account" color="primary" withDivider>
                  <Link href="/accountSettings">
                    <Text>My Account</Text>
                  </Link>
                </Dropdown.Item>

                
                <Dropdown.Item key="logout" withDivider color="secondary" onClick={{handleSignOut}}>
                  <Text>Log Out</Text>
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </Navbar.Content>
    </Navbar>
  );
};

export default NavigationApp;
