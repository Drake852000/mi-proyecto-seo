import Head from "next/head";

export default function Contacto() {
  return (
    <>
      <Head>
        <title>Contacto | Escríbenos</title>
        <meta name="description" content="Ponte en contacto con nosotros." />
        <meta property="og:title" content="Contacto | Escríbenos" />
        <meta property="og:description" content="Envíanos tus dudas o consultas." />
      </Head>

      <link rel="stylesheet" href="/styles.css" />

      <div className="contact-wrapper">
        <div className="contact-card">
          <h1>Contáctanos</h1>

          <input type="text" placeholder="Tu nombre" />
          <input type="email" placeholder="Tu correo" />
          <textarea rows="4" placeholder="Escribe tu mensaje"></textarea>

          <button>Enviar mensaje</button>
        </div>
      </div>
    </>
  );
}
