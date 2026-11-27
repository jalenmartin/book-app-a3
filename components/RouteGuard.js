import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import { useAtom } from 'jotai';
import { favouritesAtom } from '@/store';
import { isAuthenticated } from '@/lib/authenticate';
import { getFavourites } from '@/lib/userData';

// pages you can see without logging in, "/" isn't here anymore so the search page needs a login now
const PUBLIC_PATHS = ['/login', '/register', '/about', '/_error'];

export default function RouteGuard(props) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false); // stays false until authCheck says its ok
  const [favouritesList, setFavouritesList] = useAtom(favouritesAtom);

  // same as the one in login.js, gets the favourites from the api and puts them in the atom
  async function updateAtom() {
    setFavouritesList(await getFavourites());
  }

  useEffect(() => {
    updateAtom(); // runs on a refresh too, so the favourites dont disappear

    // on initial load - run auth check
    authCheck(router.pathname);

    // on route change complete - run auth check
    router.events.on('routeChangeComplete', authCheck);

    // unsubscribe from events in useEffect return function
    return () => {
      router.events.off('routeChangeComplete', authCheck);
    };
  }, []);

  function authCheck(url) {
    // redirect to login page if accessing a private page and not logged in
    const path = url.split('?')[0];
    if (!isAuthenticated() && !PUBLIC_PATHS.includes(path)) {
      setAuthorized(false);
      router.push('/login');
    } else {
      setAuthorized(true);
    }
  }

  return <>{authorized && props.children}</>;
}