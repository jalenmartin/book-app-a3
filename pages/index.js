/**************************************************************************
*******
* WEB422 – Assignment 3
*
* I declare that this assignment is my own work in accordance with Seneca's
* Academic Integrity Policy:
* https://www.senecapolytechnic.ca/about/policies/academic-integrity-policy.html
*
* Name: Jalen Martin         Student ID: 188557235         Date: November 27, 2026
* Vercel App Link: https://book-app-a3.vercel.app
********************************************************************************/

import { useRouter } from 'next/router';
import { useForm } from 'react-hook-form';
import { Form, Button } from 'react-bootstrap';
import PageHeader from '@/components/PageHeader';

export default function Home() {
  const router = useRouter(); 
  // connects input to the form, the errors holds failed validation
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // runs if validation passes
  function submitForm(data) {
    router.push({
      pathname: '/books',
      query: Object.fromEntries(
        Object.entries(data).filter(([key, value]) => value !== '')
      ),
    });
  }

  return (
    <>
      <PageHeader text="Search" subtext="Search the Open Library catalogue" />
      <Form onSubmit={handleSubmit(submitForm)}>
        <Form.Group className="mb-3">
          <Form.Label>Author</Form.Label>
          <Form.Control
            type="text"
            className={errors.author ? 'is-invalid' : ''}
            {...register('author', { required: true })}
          />
          {errors.author && (
            <Form.Control.Feedback type="invalid">
              Author is required
            </Form.Control.Feedback>
          )}
        </Form.Group>
        {/* the names (like the title or subject) must match the spec, these are the search parameters */}
        <Form.Group className="mb-3">
          <Form.Label>Title</Form.Label>
          <Form.Control type="text" {...register('title')} />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Subject</Form.Label>
          <Form.Control type="text" {...register('subject')} />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Language</Form.Label>
          <Form.Control type="text" {...register('language')} />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>First Publish Year</Form.Label>
          <Form.Control type="text" {...register('first_publish_year')} />
        </Form.Group>
        <Button variant="primary" type="submit">
          Search
        </Button>
      </Form>
    </>
  );
}