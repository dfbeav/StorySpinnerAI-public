import { Grid, Text } from '@nextui-org/react';

const ArticlesBreadcrumbs = ({id, articleTitle}) => {

    return (
        <Grid.Container>
            <Grid xs={12}>
                <Text>
                    <a href="/">Home</a> / <a href="/articlesList">Articles</a> / <strong><a href={"/articles/" + id}>{articleTitle}</a></strong>
                </Text>
            </Grid>
        </Grid.Container>
    );
};

export default ArticlesBreadcrumbs;
