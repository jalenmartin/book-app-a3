import { Card } from 'react-bootstrap';

// Reusable component for the top header section of every page
export default function PageHeader({ text, subtext }) { // text & subtext do the same job as props.text + props.subtext from assignment 1
  return (
    <>
      <Card className="bg-light">
        <Card.Body>
          <h1>{text}</h1>
          {subtext && <p className="lead mb-0">{subtext}</p>} {/* subtext only rendered if it was passed */}
        </Card.Body>
      </Card>
      <br />
    </>
  );
}