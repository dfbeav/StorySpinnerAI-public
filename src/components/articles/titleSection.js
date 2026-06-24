import { Grid, Text} from '@nextui-org/react';

const TitleSection = ({articleTitle}) => {

    return (
        <Grid.Container css={{paddingBottom: '$15'}}>
            <Grid xs={12}>
                <Text h1 color={'$gray50'} css={{ fontSize: '2rem',
                    '@xs': {
                        fontSize: '2.25rem'
                    },
                    '@sm': {
                        fontSize: '2.75rem'
                    },
                    '@md': {
                        fontSize: '3rem'
                    }}}>
                    <strong>{articleTitle}</strong>
                </Text>
            </Grid>
        </Grid.Container>
    );
};

export default TitleSection;
