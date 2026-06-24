import { Card, Text, Link} from '@nextui-org/react';

const MoreArticles = ({articleData, articleType, articleIndex}) => {

    return (
        <Card css={{padding: '$5'}}>
            <Card.Header>
                <Text h3 css={{marginBottom: '0'}}>More Articles</Text>
            </Card.Header>
            <Card.Body>

                {articleData[articleType].map((item, index) => (
                    <span key={index}>
                        {articleIndex === index ? null : (
                            
                            <Link href={"/articlesList/" + articleType + "/" + item.id} css={{color: 'white', marginBottom: '$8', display: 'flex', alignItems: 'start'}}>
                                <i className="ri-article-line"></i>
                                <Text b css={{fontWeight: 'normal', marginBottom: '0', marginLeft: '$3'}}>{item.title}</Text>
                            </Link>
                            
                        )}
                    </span>
                ))}
                
            </Card.Body>
        </Card>

        );
    };

export default MoreArticles;
