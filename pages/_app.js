import '../styles/globals.css';
import Layout from '../components/Layout';

export default function App({ Component, pageProps }) {
  return (
    <div className="relative">
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </div>
  );
}