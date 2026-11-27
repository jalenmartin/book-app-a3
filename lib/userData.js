import { getToken } from '@/lib/authenticate';

// adds a book to the favourites list, the api sends back the updated list
export async function addToFavourites(id) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/favourites/${id}`, {
    method: 'PUT',
    headers: {
      'content-type': 'application/json',
      Authorization: `JWT ${getToken()}`, // the api checks this to know who the user is
    },
  });

  if (res.status === 200) {
    return res.json();
  } else {
    return []; // empty list if something went wrong
  }
}

// removes a book from the favourites list
export async function removeFromFavourites(id) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/favourites/${id}`, {
    method: 'DELETE',
    headers: {
      'content-type': 'application/json',
      Authorization: `JWT ${getToken()}`,
    },
  });

  if (res.status === 200) {
    return res.json();
  } else {
    return [];
  }
}

// gets the whole favourites list for the logged in user
export async function getFavourites() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/favourites`, {
    method: 'GET',
    headers: {
      'content-type': 'application/json',
      Authorization: `JWT ${getToken()}`,
    },
  });

  if (res.status === 200) {
    return res.json();
  } else {
    return [];
  }
}