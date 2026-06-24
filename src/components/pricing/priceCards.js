// components/PriceCards.js

import { Grid, Card, Text, Row, Button } from "@nextui-org/react";
import ScrollFadeComponent from '../ScrollFadeComponent';

const PriceCards = (pricingData) => {

  return (
    <Grid.Container gap={2} justify="center">
    {
      Object.entries(pricingData).map(([key, value], index) => (
        <Grid xs={12} sm={4} md={3} lg={3} justify="center" key={index}>
          <ScrollFadeComponent delayTime={index + 3} styles={{display: 'flex', alignItems: 'stretch'}}>
            <Card>
              <Card.Header style={{justifyContent: 'center'}}>
                <Text h2 b>{value.title}</Text>
              </Card.Header>
              <Card.Divider />  
              <Card.Body css={{ py: "$10" }} style={{textAlign: 'center'}}>
                <Text h2 color={value.color}>${value.price}</Text>
                <Text h4 css={{mb: "0"}}>
                  <i className="ri-book-open-line"></i>
                </Text>
                <Text h4>
                  {value.credits} Storybooks
                </Text>
                <Text >
                  {value.description}
                </Text>
              </Card.Body>
              <Card.Divider />
              <Card.Footer>
                <Row justify="center">
                  <Button size="sm" disabled>Coming Soon!</Button>
                </Row>
              </Card.Footer>
            </Card>
          </ScrollFadeComponent>
        </Grid>
      ))
    }
    </Grid.Container>
  );
};

export default PriceCards;
