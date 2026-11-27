// To be used for displaying details of the selected book 

import { useState, useEffect } from 'react';
import { useAtom } from 'jotai';
import { favouritesAtom } from '@/store';
import { addToFavourites, removeFromFavourites } from '@/lib/userData'; // these talk to my user api now instead of just changing the atom
import { Button, Col, Container, Row } from 'react-bootstrap';

export default function BookDetails({ book, workId, showFavouriteBtn = true }) {
  const [favouritesList, setFavouritesList] = useAtom(favouritesAtom);
  const [showAdded, setShowAdded] = useState(false); // starts false now, the useEffect below figures out if its already a favourite

  // the list comes from the api so it can change after the page loads, this keeps the button in sync
  useEffect(() => {
    setShowAdded(favouritesList?.includes(workId)); // ?. because the list is undefined for a sec before it loads
  }, [favouritesList]);

  // async now since add/remove call the api, and they return the updated list
  async function favouritesClicked() {
    if (showAdded) { 
      setFavouritesList(await removeFromFavourites(workId));
    } else {
      setFavouritesList(await addToFavourites(workId)); // no need to setShowAdded here, the useEffect does it when the list updates
    }
  }

  return (
    <Container>
      <Row>
        <Col lg="4">
          <img
            onError={(event) => {
              event.target.onerror = null; // Remove the event handler to prevent infinite loop
              event.target.src =
                'https://placehold.co/400x600?text=Cover+Not+Available';
            }}
            className="img-fluid w-100"
            src={`https://covers.openlibrary.org/b/id/${book?.covers?.[0]}-L.jpg`}
            alt="Cover Image"
          />
          <br />
          <br />
        </Col>
        <Col lg="8">
          <h3>{book.title}</h3> {/* description is missing on some books.. is either a string or an object with .value */}
          {book.description && ( 
            <p>
              {typeof book.description === 'string'
                ? book.description
                : book.description.value}
            </p>
          )}
          <br /> 
          {/* the following only show when the book actually has that data */}
          {book.subject_people && (
            <>
              <h5>Characters</h5>
              {book.subject_people.join(', ')}
              <br />
              <br />
            </>
          )}
          {book.subject_places && (
            <>
              <h5>Settings</h5>
              {book.subject_places.join(', ')}
              <br />
              <br />
            </>
          )}
          {book.links && (
            <>
              <h5>More Information</h5>
              {book.links.map((link, index) => (
                <span key={index}>
                  <a href={link.url} target="_blank">
                    {link.title}
                  </a>
                  <br />
                </span>
              ))}
              <br />
            </>
          )}
          {showFavouriteBtn && (
            <Button
              variant={showAdded ? 'primary' : 'outline-primary'}
              onClick={favouritesClicked}
            >
              {showAdded ? '+ Favourite (added)' : '+ Favourite'}
            </Button>
          )}
        </Col>
      </Row>
    </Container>
  );
}