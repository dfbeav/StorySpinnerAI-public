import { Grid, Text } from '@nextui-org/react';

const ArticleSection = ({id, article}) => {

  return (
    <div className="appMaxWidth">
        <Grid.Container>
            <Grid xs={12} direction="column">
                {/* for each item in article array, create a new row */}
                {article.map((item, index) => (
                    <>
                        {item.articleImage != null ? (
                            <Image
                                width='100%'
                                height='auto' 
                                src={item.articleImage}
                                alt={id + '_image_' + index}
                            />
                        ) : null }

                        {item.sectionTitle != null ? (
                            <Grid.Container>
                                <Grid xs={12}>
                                    <Grid xs={12}>
                                        <Text
                                            h3
                                            color={'$gray50'}
                                            css={{marginTop: '$5', marginBottom: '$0'}}
                                        >{item.sectionTitle}</Text>
                                    </Grid>
                                </Grid>
                            </Grid.Container>
                        ) : null }

                        {item.textSection != null ? (
                            <Grid.Container>
                                <Grid xs={12}>
                                    <Text
                                        color={'$gray50'}
                                        size={18}
                                        css={{my: '$5'}}
                                    >{item.textSection}</Text>
                                </Grid>
                            </Grid.Container>
                            
                        ) : null }
                    </>
                ))}
            </Grid>
        </Grid.Container>
    </div>
  );
};

export default ArticleSection;
