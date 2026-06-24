import Head from 'next/head';

import { Grid, Text, Spacer, Image} from '@nextui-org/react';
import Navigation from './navigation';
import Footer from '../components/footer/footer';

import { articleData } from '../components/articles/_articleData';
import ArticleCard from '../components/articles/articleCards';
import ArticlesBreadcrumbs from '../components/articles/articlesBreadcrumbs';

const ArticlePage = () => {

  return (
    <>
        <Head>
            <title>StorySpinnerAI | Articles</title>
            <meta name="description" content="All Articles" />
        </Head>


        <Navigation />

        <div className="appMaxWidth">

          <Grid.Container gap={1}>

            <Spacer/>

            <Grid xs={12} css={{padding: '$10'}} direction='column'>

              <ArticlesBreadcrumbs />

              <Grid.Container>
                <Spacer />
                <Grid xs={12}>
                  <Text h2 >Learn More</Text>
                </Grid>
              </Grid.Container>
            </Grid>

            <Grid>
              <Grid.Container gap={2}>
                  {articleData.learnMore.map((article, index) => (
                    <Grid xs={12} sm={6} md={4} lg={3}>
                      <ArticleCard key={index} articleType={'learnMore'} article={article} maxWord={32} />
                    </Grid>
                  ))}
                </Grid.Container>
            </Grid>
          </Grid.Container>

          <Spacer y={5}/>

          <Grid.Container gap={2} css={{marginBottom: '$3'}}>
            <Image
                  width='auto'
                  height='auto' 
                  src="/images/footer_image_cave_dog.jpg"
                  alt="Cave Dog Footer Illustration"
                  aria-label='Cave Dog Footer Illustration'
                />
          </Grid.Container>
        </div>

        <Footer />

    </>
  );
};

export default ArticlePage;

