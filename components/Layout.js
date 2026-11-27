// Main navigation should be at the top of the page, followed by the content underneath in a container

import { Container } from 'react-bootstrap';
import MainNav from './MainNav';

// Wraps each page 
export default function Layout(props) {
  return (
    <>
      <MainNav /> {/* navbar is fixed to the top of my page*/}
      <br />
      <Container>
        {props.children}
      </Container>
      <br />
    </>
  );
}