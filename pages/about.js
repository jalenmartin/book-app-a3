import Link from 'next/link';
import { Card } from 'react-bootstrap';
import BookDetails from '@/components/BookDetails';
import PageHeader from '@/components/PageHeader';

export default function About(props) {
  return (
    <>
      <PageHeader text="About the Developer : Jalen Martin" />
      <p>
        Hey, I'm Jalen, a student at Seneca Polytechnic in the Computer Programming
        &amp; Analysis program.
      </p>
      <p>
        The book I picked is Diary of a Wimpy Kid: Cabin Fever by Jeff Kinney.
        Here is the <Link href="/works/OL16224122W">work page</Link>.
      </p> 
      <BookDetails book={props.book} workId="OL16224122W" showFavouriteBtn={false} />
    </>
  );
}
// When the file gets build, this fetches the  book data,
export function getStaticProps() {
  return fetch('https://openlibrary.org/works/OL16224122W.json')
    .then((res) => res.json())
    .then((data) => {
      return { props: { book: data } };
    });
}