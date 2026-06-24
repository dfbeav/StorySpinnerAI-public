import { Grid, Row, Text, Loading, Progress } from "@nextui-org/react";

const LoadingOverlay = ({prompt, loadingPercentage}) => {
    return (
        <Grid xs={12} alignItems="center">
            <Grid.Container>
                <Grid xs={12}>
                    <Row justify="center" className="fade-in-top-0" style={{alignItems: "center"}}>
                        <Text h1 color="gradient" style={{display: 'flex', alignItems: 'center'}}>
                            
                            <Text color="$primary" span style={{marginBottom: '5px'}}>
                                <Loading type="spinner" size="lg" style={{marginRight: '10px'}} />
                                Loading...
                            </Text>
                        </Text>
                    </Row>
                </Grid>
                { prompt && loadingPercentage < 100 ? (
                    
                    <Grid xs={12}>
                        <Grid.Container justify="center" className="fade-in-top-1">
                            <Grid xs={12} sm={10} md={9} lg={8}>
                                <div className="storyDivider"><Text span color="lightGray">FOR</Text></div>
                            </Grid>
                            <Grid xs={12} sm={10} md={9} lg={8} justify="center">
                                <Text h3 color="$gray800"><em>{prompt}</em></Text>
                            </Grid>
                            <Grid xs={12} sm={10} md={9} lg={8}>
                                <div className="storyDivider"></div>
                            </Grid>
                            <Grid xs={10} sm={8} md={7} lg={6} justify="center" style={{marginTop: '3rem'}}>
                                <Progress color="primary" value={loadingPercentage} />
                            </Grid>
                        </Grid.Container>   
                    </Grid>
                ) : null}
            </Grid.Container>
        </Grid>
    )
}

export default LoadingOverlay;