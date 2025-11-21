import Head from "next/head";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Head>
        <title>Inicio | Mi Sitio Web</title>
        <meta name="description" content="Página principal optimizada con meta tags SEO." />
        <meta property="og:title" content="Inicio | Mi Sitio Web" />
        <meta property="og:description" content="Bienvenido a la página principal." />
      </Head>

      <link rel="stylesheet" href="/styles.css" />

      <div className="hero">
        <h1>Bienvenido a Mi Sitio</h1>
        <p>Una plataforma moderna para aprender, explorar y descubrir contenido de calidad.</p>

        <div className="hero-buttons">
          <Link href="/blog">
            <button className="btn-primary">Ir al Blog</button>
          </Link>

          <Link href="/contacto">
            <button className="btn-secondary">Contacto</button>
          </Link>
        </div>
      </div>
    </>
  );
}
