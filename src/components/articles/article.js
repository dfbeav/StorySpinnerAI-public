import { Card, Grid, Text } from '@nextui-org/react';

import ArticlesBreadcrumbs from '../../components/articles/articlesBreadcrumbs';
import MoreArticles from '../../components/articles/moreArticles';
import TitleSection from '../../components/articles/titleSection';

const Article = ({articleData, thisArticle, articleIndex, children}) => {

    return (
        <Grid.Container gap={1} className="appMaxWidth" justify="center" css={{alignItems: 'flex-start'}}>
            <Grid xs={12}>
                <ArticlesBreadcrumbs id={thisArticle.id} articleTitle={thisArticle.title} />
            </Grid>

            <Grid xs={12} sm={9}>
                
                <Card css={{bg: '$white',
                    padding: '$10',
                    '@xs': {
                        padding: '$12'
                    },
                    '@sm': {
                        padding: '$14'
                    },
                    '@md': {
                        padding: '$16'
                    },}}>

                    <TitleSection articleTitle={thisArticle.title} />
                    
                    {children}

                </Card>
            </Grid>
            <Grid xs={12} sm={3}>
                <MoreArticles articleData={articleData} articleType="learnMore" articleIndex={articleIndex} />
            </Grid>
        </Grid.Container>

    )
};

export default Article;