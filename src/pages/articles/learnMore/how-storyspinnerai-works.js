import Head from 'next/head';

import { Text } from '@nextui-org/react';

import Navigation from '../../navigation';
import Footer from '../../../components/footer/footer';

import { articleData } from '../../../components/articles/_articleData';
import Article from '../../../components/articles/article'
import ArticleFooter from '../../../components/articles/articleFooter'

const articleIndex = 1;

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
          <Text css={{color: 'black'}}>StorySpinnerAI is a <em>new type</em> of toy, one based on a groundbreaking new technology: Generative Artificial Intelligence. The specifics are very technical (and even we don't quite understand them ourselves!), but the gist is that StorySpinnerAI taps into several different special types of computer programs to generate stories, illustration, and narration based on the input you give it.</Text>
          <br /><br />
          <Text h4 css={{color: 'black'}}>Text Generation AI</Text>
          <Text css={{color: 'black'}}>Diving further into this intriguing concept, the first element of the StorySpinnerAI process utilizes generative text AI. Many have heard of ChatGPT, a chatbot powered by OpenAI... we tap into their publicly available GPT4 technology and use it for ourselves. This technology is designed to create new, unique text based on a given prompt, similar to how a writer would pen a story. In our case, the user's choices for the beginning, middle, and end of the story act as the prompts. What's amazing about this type of AI is its capacity to generate coherent, engaging narratives that follow the selected plot structure. Essentially, it's like having a seasoned storyteller craft a tale according to your specific preferences."</Text>
          <br /><br />
          <Text h4 css={{color: 'black'}}>Image Generation AI</Text>
          <Text css={{color: 'black'}}>After the text is formed, it's time for the illustrations. You might wonder, 'How can an AI create visual art?' Well, think of AI as a digital artist trained on an enormous library of images. Through complex algorithms, AI can generate artwork corresponding to each page of the story. The resulting visuals are not only a sight to behold but also in perfect harmony with the unfolding narrative. Hence, every word in the tale is brought to life, creating an immersive storytelling experience.</Text>
          <br /><br />
          <Text h4 css={{color: 'black'}}>Voice Generation AI</Text>
          <Text css={{color: 'black'}}>Next up is the narration. Audio elements bring a special warmth and personality to stories. In StorySpinnerAI, a different type of AI, commonly referred to as Text-to-Speech (TTS) technology, steps in at this stage. The text of your custom story is transformed into spoken words with various voice options to choose from. It's as if a seasoned narrator is sitting right next to you, enlivening the tale with their expressive voice.</Text>
          <br /><br />
          <Text h4 css={{color: 'black'}}>Safety and Age-Appropriateness</Text>
          <Text css={{color: 'black'}}>Now, here's a question we often get asked: 'Can children safely use StorySpinnerAI?' The answer is a resounding yes. Every story crafted through our platform undergoes a thorough age-appropriateness check before it's finalized. This ensures that the stories align with our commitment to creating a fun, engaging, and safe environment for all users.</Text>
          <br /><br />
          <Text h4 css={{color: 'black'}}>The Future of Storytelling</Text>
          <Text css={{color: 'black'}}>By leveraging the power of generative AI, we're offering a whole new way to foster creativity, encourage imagination, and make storytelling more engaging and accessible. Whether you're a parent looking to entertain your child, an educator seeking a unique teaching tool, or simply a fan of good stories, StorySpinnerAI provides a unique, interactive storytelling experience like no other.</Text>
          <br /><br />
          <Text css={{color: 'black'}}>So, are you ready to spin your story? With <a href="/#preSignUpForm_section">StorySpinnerAI</a>, the possibilities are as limitless as your imagination.</Text>
        </Article>

        <ArticleFooter />

        <Footer />

    </>
  );
};

export default ArticlePage;

