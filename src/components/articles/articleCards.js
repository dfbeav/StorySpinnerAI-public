import { Card, Text, Row, Button, Link } from '@nextui-org/react';

// const article = {
//     title: "How Does StorySpinnerAI work?",
//     article: {
//         textSection: "StorySpinnerAI is a new type of toy, one based on a groundbreaking new technology: generative AI. The specifics are very technical (and we don't even understand them ourselves!), but the gist is that StorySpinnerAI taps into several different special types of computer programs to generate stories, illustration, and narration based on the input you give it."
//     }
// }





const ArticleCard = ({articleType, article, maxWord}) => {

    const truncateText = (text, limit = maxWord) => {
        const words = text.split(' ');
        return words.length > limit ? words.slice(0, limit).join(' ') + '...' : text;
    }

    return (
        <Card css={{ p: "$8", background: '$white'}}>
            <Card.Header css={{paddingBottom: '0'}}>
                <Text h2 css={{color: '$black', marginBottom: '0', marginRight: '$5'}}><i className="ri-article-line"></i></Text>
                <Text h3 css={{color: '$black', marginBottom: '0'}}>{article.title}</Text>
            </Card.Header>
            <Card.Divider />
            <Card.Body css={{ pb: "$10" }}>
                <Text css={{color: '$gray800'}}>
                    {truncateText(article.article[0].textSection)}
                </Text>
            </Card.Body>
            <Card.Divider />
            <Card.Footer>
                <Row justify="flex-end">
                    <Link href={"/articles/" + articleType + '/' + article.id}>
                        <Button size="sm">Read More</Button>
                    </Link>
                </Row>
            </Card.Footer>
        </Card>
    );
};

export default ArticleCard;
