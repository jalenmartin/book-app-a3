import 'bootstrap/dist/css/bootstrap.min.css';
import '../styles/globals.css';
import Layout from '@/components/Layout';
import RouteGuard from '@/components/RouteGuard';
import { SWRConfig } from 'swr';

const fetcher = async (...args) => {
  const response = await fetch(...args);
  if (!response.ok) {
    throw new Error(`Request failed with status: ${response.status}`);
  }
  return response.json();
};

// Runs on every page
export default function App({ Component, pageProps }) { // component = current page, pageProps = the props for that page
  return (
    <SWRConfig value={{ fetcher }}>
      <RouteGuard> {/* wraps everything so it can block pages if youre not logged in */}
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </RouteGuard>
    </SWRConfig>
  );
}