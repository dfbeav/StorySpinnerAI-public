import Head from 'next/head';

import { Text } from '@nextui-org/react';

import Navigation from '../../navigation';
import Footer from '../../../components/footer/footer';

import { articleData } from '../../../components/articles/_articleData';
import Article from '../../../components/articles/article'
import ArticleFooter from '../../../components/articles/articleFooter'

const articleIndex = 3;

const thisArticle = articleData.learnMore[articleIndex];

const ArticlePage = () => {

  return (
    <>
        <Head>
            <title>{'StorySpinnerAI | ' + thisArticle.title}</title>
            <meta name="description" content={"StorySpinnerAI | Learn More - " + thisArticle.title} />
        </Head>


        <Navigation />

        <Article articleData={articleData} thisArticle={thisArticle} articleIndex={articleIndex}>
          <Text css={{color: 'black'}}>
            Welcome to a new world of storytelling made possible by StorySpinnerAI, where groundbreaking artificial intelligence (AI) technology and creative narratives intertwine to bring an immersive, interactive experience to children's books.
          </Text>
          <br />
          <Text css={{color: 'black'}}>
            AI has the power to revolutionize how we tell and interact with stories. With the advent of technologies such as natural language processing and machine learning, we now have the ability to craft customizable, dynamic, and engaging storybooks for children. StorySpinnerAI brings this technology into your child's hands, transforming the way they engage with stories.
          </Text>
          <br />
          <Text css={{color: 'black'}}>
            Our web app allows young readers to become part of the narrative, choosing their own path at key points in the story. This interactive model inspires creativity, imagination, and critical thinking, while making reading a fun, active experience.
          </Text>
          <br />
          <Text css={{color: 'black'}}>
            We are on the brink of a revolution in children's literature. The union of technology and storytelling through StorySpinnerAI offers an interactive, engaging, and safe platform that nurtures a child's love for reading, while respecting the age-appropriate boundaries.
          </Text>
          <br />
          <Text css={{color: 'black'}}>
            Join us in exploring the future of interactive children's books with AI. StorySpinnerAI is here to redefine the storytelling landscape for the younger generation.
          </Text>
          <br />
        </Article>

        <ArticleFooter />

        <Footer />

    </>
  );
};

export default ArticlePage;

