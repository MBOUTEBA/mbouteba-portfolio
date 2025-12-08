import '../styles/globals.css';
    import Head from 'next/head';
    import Header from '../components/header'
    import Footer from '../components/footer'
    import { JsonLd, getOrganizationSchema } from "../components/schema.js"

    export default function App({ Component, pageProps }) {
      return (
      <>
        <Head>
          <title>Portfolio</title>
          <meta name="description" content="Professional portfolio website for a BTS SIO SISR student specializing in systems, networks, and cybersecurity, showcasing technical skills, projects, and professional experience." />
        </Head>
        <JsonLd data={getOrganizationSchema()} />
        <Header/>
        <Component {...pageProps} />
        <Footer/>
      </>
        );
    }