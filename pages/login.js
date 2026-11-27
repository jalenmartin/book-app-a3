import { useState } from 'react';
import { useRouter } from 'next/router';
import { useAtom } from 'jotai';
import { Form, Button, Alert } from 'react-bootstrap';
import PageHeader from '@/components/PageHeader';
import { authenticateUser } from '@/lib/authenticate';
import { getFavourites } from '@/lib/userData';
import { favouritesAtom } from '@/store';

export default function Login() {
  const [warning, setWarning] = useState(''); // error message for the alert, empty means no alert
  const [user, setUser] = useState('');
  const [password, setPassword] = useState('');
  const [favouritesList, setFavouritesList] = useAtom(favouritesAtom);
  const router = useRouter();

  // pulls this users favourites from the api and puts them in the atom
  async function updateAtom() {
    setFavouritesList(await getFavourites());
  }

  async function handleSubmit(e) {
    e.preventDefault(); // stops the page from refreshing on submit

    try {
      await authenticateUser(user, password); // throws if the login fails, so it jumps to catch
      await updateAtom(); // needs to finish before redirecting so the favourites are ready
      router.push('/');
    } catch (err) {
      setWarning(err.message); // message comes from the api, ie: unable to find user
    }
  }

  return (
    <>
      <PageHeader text="Login" subtext="Enter your login information below:" />

      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>User:</Form.Label>
          <Form.Control
            type="text"
            value={user}
            id="userName"
            name="userName"
            onChange={(e) => setUser(e.target.value)}
          />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Password:</Form.Label>
          <Form.Control
            type="password"
            value={password}
            id="password"
            name="password"
            onChange={(e) => setPassword(e.target.value)}
          />
        </Form.Group>

        {/* only shows if there is an error */}
        {warning && (
          <>
            <br />
            <Alert variant="danger">{warning}</Alert>
          </>
        )}

        <br />
        <Button variant="primary" className="pull-right" type="submit">
          Login
        </Button>
      </Form>
    </>
  );
}