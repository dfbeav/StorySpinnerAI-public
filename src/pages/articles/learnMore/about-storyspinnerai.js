import Head from 'next/head';

import { Text } from '@nextui-org/react';

import Navigation from '../../navigation';
import Footer from '../../../components/footer/footer';

import { articleData } from '../../../components/articles/_articleData';
import Article from '../../../components/articles/article'
import ArticleFooter from '../../../components/articles/articleFooter'

const articleIndex = 0;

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
            At the heart of StorySpinnerAI lies generative AI technology, which enables the platform to generate unique stories based on the input you provide. By making choices for the beginning, middle, and end of your story, you shape the narrative and unleash your imagination. Watch in awe as your selected plot elements come to life through captivating storytelling.
          </Text>
          <br />
          <Text css={{color: 'black'}}>
            But that's not all. StorySpinnerAI takes storytelling to a whole new level by seamlessly integrating AI-generated illustrations. Each page of your story is accompanied by stunning artwork, bringing your words to life with vibrant colors and intricate details. The synergy between the text and illustrations creates a truly immersive reading experience that captivates both children and adults alike.
          </Text>
          <br />
          <Text css={{color: 'black'}}>
            To further enhance the storytelling experience, StorySpinnerAI employs cutting-edge text-to-speech (TTS) technology. Your custom story is transformed into a narrated masterpiece, with various voice options available to suit your preferences. Immerse yourself in the magic of hearing your story unfold through the expressive voices of AI narrators.
          </Text>
          <br />
          <Text css={{color: 'black'}}>
            Safety is paramount at StorySpinnerAI. Every story submitted through the platform undergoes a thorough age-appropriateness check, ensuring that the content remains suitable for all audiences. We prioritize creating a safe and enjoyable environment for users of all ages to explore the wonders of AI storytelling.
          </Text>
          <br />
          <Text css={{color: 'black'}}>
            Whether you're a parent looking to ignite your child's imagination, an educator seeking an innovative teaching tool, or simply a lover of stories, StorySpinnerAI offers a unique and interactive storytelling experience that is bound to leave you spellbound. It's time to unlock the power of AI and embark on a journey where your imagination knows no bounds.
          </Text>
          <br />
          <Text css={{color: 'black'}}>
            Experience the enchantment of StorySpinnerAI and let your stories come to life like never before. Start spinning your tales today!
          </Text>
          <br />
        </Article>

        <ArticleFooter />

        <Footer />

    </>
  );
};

export default ArticlePage;

