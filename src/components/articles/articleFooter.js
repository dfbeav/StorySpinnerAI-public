import { Card, Grid, Button } from '@nextui-org/react';


const ArticleFooter = () => {

    return (
        <div className="appMaxWidth">
            <Grid.Container gap={2}>
                <Grid xs={12} css={{marginBottom: '$10'}}>
                    <Card>
                        <Card.Body css={{ py: "$10", flexDirection: 'row', justifyContent: 'center' }}>
                            <Button color="gradient" href="/#preSignUpForm_section">
                                Sign Up To Be Notified Of Launch
                            </Button>
                        </Card.Body>
                    </Card>
                </Grid>
            </Grid.Container>
        </div>
    );
};

export default ArticleFooter;
