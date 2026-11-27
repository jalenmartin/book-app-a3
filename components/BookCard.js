import useSWR from 'swr';
import Error from 'next/error';
import Link from 'next/link';
import { Button, Card } from 'react-bootstrap';

export default function BookCard({ workId }) {
  const { data, error } = useSWR(
    `https://openlibrary.org/works/${workId}.json`
  );

  if (error || !data) {
    return <Error statusCode={404} />;
  }

  return (
    <Card>
      <Card.Img
        variant="top"
        onError={(event) => {
          event.target.onerror = null;
          event.target.src =
            'https://placehold.co/400x600?text=Cover+Not+Available';
        }}
        className="img-fluid w-100"
        src={`https://covers.openlibrary.org/b/id/${data?.covers?.[0]}-M.jpg`}
        alt="Cover Image"
      />
      <Card.Body>
              <Card.Title>{data.title || ''}</Card.Title>
              {/* spec spells this first_published_date but the Open Library field is first_publish_date */}
        <Card.Text>{data.first_publish_date || 'N/A'}</Card.Text>
        <Button as={Link} href={`/works/${workId}`} variant="primary">
          View Details
        </Button>
      </Card.Body>
    </Card>
  );
}