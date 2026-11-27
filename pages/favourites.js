import { useAtom } from 'jotai';
import { Row, Col } from 'react-bootstrap';
import { favouritesAtom } from '@/store';
import PageHeader from '@/components/PageHeader';
import BookCard from '@/components/BookCard';

export default function Favourites() {
  const [favouritesList] = useAtom(favouritesAtom);

  // the list is undefined until the api responds, so show nothing instead of flashing "Nothing Here"
  if (!favouritesList) return null;

  if (favouritesList.length === 0) { // ensures empty cases are handled
    return (
      <PageHeader text="Nothing Here" subtext="Add a book to your favourites" />
    );
  }

  return (
    <>
      <PageHeader text="Favourites" subtext="Your Favourite Books" />
      <Row className="gy-4">
        {favouritesList.map((workId) => (
          <Col lg={3} md={6} key={workId}>
            <BookCard workId={workId} />
          </Col>
        ))}
      </Row>
    </>
  );
}