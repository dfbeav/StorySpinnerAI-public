import Head from 'next/head';

import { Text } from '@nextui-org/react';

import Navigation from '../../navigation';
import Footer from '../../../components/footer/footer';

import { articleData } from '../../../components/articles/_articleData';
import Article from '../../../components/articles/article'
import ArticleFooter from '../../../components/articles/articleFooter';

const articleIndex = 4;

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
            Hold on tight, folks, the world is changing quickly and the children of today will grow up in a world vastly different from ours. The breakthrough technologies behind generative AI will be a part of their everyday lives, and it's our job to prepare them for this new reality. That's why we're so excited about StorySpinnerAI, a web app that introduces kids to the wonders of creative AI in a fun, safe, and engaging way.
          </Text>
          <br />
          <Text css={{color: 'black'}}>
            In this thrilling new world, our pint-sized readers become the heroes of their own tales. Creative AI waves its magic wand, and voila! Kids aren't just reading stories, they're designing them, making creative choices, and learning a whole bunch along the way.
          </Text>
          <br />
          <Text css={{color: 'black'}}>
            'But wait,' you may say, 'is all this tech wizardry safe for my kiddo?' You bet it is! At StorySpinnerAI, safety is king. We check each request for age-appropriateness, so that your experience is always family friendly.
          </Text>
          <br />
          <Text css={{color: 'black'}}>
            "And the cherry on top? Introducing kids to creative AI is like giving them a golden ticket to the future! They'll get cozy with new technology, preparing them to conquer the tech-filled tomorrows. Plus, becoming familair with AI's capabilities in such a playful setting could even ignite a passion for STEM fields. What applications will they dream when they realize what's possible?"
          </Text>
          <br />
          <Text css={{color: 'black'}}>
            So, buckle up for an exciting ride as we embrace AI in children's toys! Apps like StorySpinnerAI are just the beginning of a fun-filled, tech-tastic voyage. Together, we'll empower our young explorers to not just use these tools, but understand and appreciate the magic that powers them. Let's turn the page and start this exciting adventure!"
          </Text>
        </Article>

        <ArticleFooter />

        <Footer />

    </>
  );
};

export default ArticlePage;

