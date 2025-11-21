import Head from "next/head";

export default function Blog() {
  return (
    <>
      <Head>
        <title>Blog | Artículos</title>
        <meta name="description" content="Últimos artículos y contenido actualizado." />
        <meta property="og:title" content="Blog | Artículos" />
        <meta property="og:description" content="Explora las últimas publicaciones." />
      </Head>

      <link rel="stylesheet" href="/styles.css" />

      <div className="blog-container">
        <h1 className="blog-title">Últimos Artículos</h1>

        <div className="blog-grid">
          {[1, 2, 3].map((i) => (
            <div key={i} className="blog-card">
              <h2>Artículo {i}</h2>
              <p>Este es un resumen breve del artículo para dar una idea del contenido.</p>
              <a href="#">Leer más →</a>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
