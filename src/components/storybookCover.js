const { db } = require("../../firebase");
import { getStorage, ref, deleteObject } from "firebase/storage";
import { collection, doc, deleteDoc } from 'firebase/firestore';

import { Card, Col, Row, Dropdown, Button, Text, Link, Badge, Grid, Tooltip, Loading, Modal } from "@nextui-org/react";
import { useState, useEffect, useRef } from "react";


const StorybookCover = ({userId, book, type, bookDeleted}) => {

    const storyBookCard = useRef(null);

    const [cardWidth, setCartWidth] = useState(0);
    const [loadingDelete, setLoadingDelete] = useState(false);
    const [showDeleteError, setShowDeleteError] = useState(false);
    const [showConfirmModal, setShowConfirmModal] = useState(false);

    const link = type === "create" ? `/createStorybook?id=${book.id}` : `/readStorybook?id=${book.id}`;

    const processedTitle = (title) => {
        return title
    }

    //get width of card
    useEffect(() => {
        setCartWidth(storyBookCard.current.offsetWidth);
    }, []);


    const deleteBook = async () => {

        setLoadingDelete(true);
        setShowDeleteError(false);

        const storage = getStorage();
      
        try {
        
            // Use Promise.all to wait for all deletions to complete
            if ('pages' in book) {
                await Promise.all(book.pages.map(async (page) => {
                    if (page.image) {
                        try {
                            const imageRef = ref(storage, page.image);
                            await deleteObject(imageRef);
                        } catch (error) {
                            console.error("Error deleting file:", error);
                            setLoadingDelete(false);
                            setShowDeleteError(true);
                        }
                    }

                    if (page.narration) {

                        try {
                            const narrationRef = ref(storage, page.narration);
                            if (narrationRef) {
                                await deleteObject(narrationRef);
                            }
                        } catch (error) {
                            console.error("Error deleting file:", error);
                            setLoadingDelete(false);
                            setShowDeleteError(true);
                        }
                    }

                }));
            }

            const userCollection = collection(db, "users");
            const userDoc = doc(userCollection, userId);
            const bookCollection = collection(userDoc, type === 'create' ? 'inProgress' : 'completed');
            const bookRef = doc(bookCollection, book.id);
    
            await deleteDoc(bookRef);

            bookDeleted(type, book.id);
    
            setLoadingDelete(false);
            setShowDeleteError(false);

          } catch (error) {
                console.error("Error processing new book entry:", error);
                setLoadingDelete(false);
                setShowDeleteError(true);
          }
      }


    return (
        <>
            <Tooltip content={type === 'create' ? book.initialPrompt : book.title} style={{ width: '100%' }}>
                <Card className="storyBookCard" css={{ w: "100%", h: cardWidth }} ref={storyBookCard}>
                    { loadingDelete || showDeleteError ? (
                        <Grid.Container justify="center" align="center" alignItems="center" css={{w: '100%', h: '100%'}}>
                            <Grid>
                                { loadingDelete ? (
                                    <Loading color="error" textColor="error">
                                        Deleting...
                                    </Loading>
                                ) : null}
                                { showDeleteError ? (
                                    <>
                                        <Text h3 color="error">
                                            Error deleting storybook
                                        </Text>
                                        <Button auto onPress={() => {setShowDeleteError(false); deleteBook()}}>
                                            Try Again
                                        </Button>
                                    </>
                                ) : null
                                }
                                
                            </Grid>
                        </Grid.Container>
                    ) : (
                        <>
                        <Card.Header css={{ position: "absolute", zIndex: 1, top: 5 }}>
                            <Grid.Container>
                                
                                { type === 'create' ? (
                                    <Grid css={{w:'100%', mb: '$5'}}>
                                        <Badge
                                            isSquared
                                            variant="flat"
                                            color="success"
                                            size="lg"
                                            css={{border: 'none'}}
                                            ><em>In Progress...</em></Badge>
                                    </Grid>
                                    ) : null
                                }
                                
                                <Grid>
                                { book.hasOwnProperty('initialPrompt') && book.hasOwnProperty('title') ? (
                                    <Text h2 color="white" style={{textShadow: "1px 1px 5px rgba(0,0,0,1)", lineHeight: "1.1"}}>
                                        <em>{ processedTitle(book.title) }</em>
                                    </Text>
                                ) : null}
                                { book.hasOwnProperty('initialPrompt') && !book.hasOwnProperty('title') ? (
                                    <Text h3 color="white" style={{textShadow: "1px 1px 5px rgba(0,0,0,1)", lineHeight: "1.1"}}>
                                        <em>{ processedTitle(book.initialPrompt) }</em>
                                    </Text>
                                ) : null}
                                { !book.hasOwnProperty('initialPrompt') && !book.hasOwnProperty('title') ? (
                                    <Text h3 color="white" style={{textShadow: "1px 1px 5px rgba(0,0,0,1)", lineHeight: "1.1"}}>
                                        Untitled Story
                                    </Text>
                                ) : null}
                                </Grid>
                            </Grid.Container>
                            </Card.Header>
                            <Card.Body css={{ p: 0 }}>
                                    { book.hasOwnProperty('pages') ? (
                                        <Card.Image
                                            src={book.pages[0].image ? book.pages[0].image : ""}
                                            width="100%"
                                            height="100%"
                                            objectFit="cover"
                                            alt="Card example background"
                                        />
                                    ) : null}
                            </Card.Body>
                            <Card.Footer
                            isBlurred
                            css={{
                                position: "absolute",
                                bgBlur: "#ffffff66",
                                borderTop: "$borderWeights$light solid rgba(255, 255, 255, 0.2)",
                                bottom: 0,
                                zIndex: 1,
                            }}
                            >
                            <Row>
                                <Col>
                                <Row justify="space-between" align="center">
                                    
                                    <Link href={link}>
                                        { type === "read" ? (
                                            <>
                                                <Grid xs={0} sm={12} css={{p: '$0'}}>
                                                    <Button size="lg" flat auto rounded color="primary">
                                                        <strong>Read Storybook</strong> &nbsp; 📚
                                                    </Button>
                                                </Grid>
                                                <Grid xs={12} sm={0} css={{p: '$0'}}>
                                                    <Button size="md" flat auto rounded color="primary">
                                                        <strong>Read Storybook</strong> &nbsp; 📚
                                                    </Button>
                                                </Grid>
                                            </>
                                        ) : null }
                                        { type === "create" ? (
                                            <>
                                                <Grid xs={0} sm={12} css={{p: '$0'}}>
                                                    <Button size="lg" flat auto rounded color="secondary">
                                                        <strong>Continue Creating</strong> &nbsp; 📝
                                                    </Button>
                                                </Grid>
                                                <Grid xs={12} sm={0} css={{p: '$0'}}>
                                                    <Button size="md" flat auto rounded color="secondary">
                                                        <strong>Continue Creating</strong> &nbsp; 📝
                                                    </Button>
                                                </Grid>
                                            </>
                                        ) : null }
                                    </Link>

                                    <Dropdown placement="bottom-left">
                                        <Dropdown.Button flat color="secondary"><i className="ri-settings-3-fill"></i></Dropdown.Button>
                                        <Dropdown.Menu aria-label="Static Actions">
                                            { type === "read" ? (
                                                <Dropdown.Item key="new">Save Book As Video</Dropdown.Item>
                                            ) : null}
                                            { type === "read" ? (
                                                    <Dropdown.Item key="edit">Edit Title</Dropdown.Item>
                                            ) : null}
                                            <Dropdown.Item key="delete" color="error" textValue="Delete Book">
                                                <Button size="sm" color="error" css={{w: '100%'}} onClick={() => {setShowConfirmModal(true)}}>Delete Book</Button>
                                            </Dropdown.Item>
                                        </Dropdown.Menu>
                                    </Dropdown>
                                </Row>
                                </Col>
                            </Row>
                        </Card.Footer>
                    </>
                    )}
                </Card>
            </Tooltip>

            <Modal size="lg" open={showConfirmModal}>
                <Modal.Header>
                    <Text h3>Are you sure?</Text>
                </Modal.Header>
                <Modal.Body style={{ paddingTop: 0 }}>
                    <Row style={{ textAlign: 'center' }}>
                        <Text
                        style={{
                            marginBottom: '0',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                        >
                        Are you sure you want to perminantly delete this storybook? This action cannot be undone.
                        </Text>
                    </Row>
                </Modal.Body>
                <Modal.Footer>
                    <Row justify="center">
                        <Button
                            onPress={() => {setShowConfirmModal(false)}}
                            size="sm" 
                            light
                        >
                        Cancel
                        </Button>
                        <Button
                            onPress={() => {deleteBook(); setShowConfirmModal(false)}}
                            size="sm"
                            color="error"
                        >Confirm</Button>
                    </Row>
                </Modal.Footer>
            </Modal>
        </>
    )
};

export default StorybookCover;