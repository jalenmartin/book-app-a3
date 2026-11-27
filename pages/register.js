import { useState } from 'react';
import { useRouter } from 'next/router';
import { Form, Button, Alert } from 'react-bootstrap';
import PageHeader from '@/components/PageHeader';
import { registerUser } from '@/lib/authenticate';

export default function Register() {
  const [warning, setWarning] = useState(''); // error message for the alert, empty means no alert
  const [user, setUser] = useState('');
  const [password, setPassword] = useState('');
  const [password2, setPassword2] = useState(''); // the confirm password box
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault(); // stops the page from refreshing on submit

    try {
      await registerUser(user, password, password2); // throws on mismatched passwords or a duplicate user
      router.push('/login'); // no token yet so they have to log in after registering
    } catch (err) {
      setWarning(err.message); // message comes from the api
    }
  }

  return (
    <>
      <PageHeader text="Register" subtext="Register for an account:" />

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
        <Form.Group className="mb-3">
          <Form.Label>Confirm Password:</Form.Label>
          <Form.Control
            type="password"
            value={password2}
            id="password2"
            name="password2"
            onChange={(e) => setPassword2(e.target.value)}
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
          Register
        </Button>
      </Form>
    </>
  );
}