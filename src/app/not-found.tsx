import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="unslate_co--section" style={{ minHeight: '70vh' }}>
      <div className="container text-center" style={{ paddingTop: '160px' }}>
        <h1 className="heading" style={{ fontSize: '4rem' }}>
          404
        </h1>
        <h2 className="subheading">This page could not be found.</h2>
        <p style={{ marginTop: '24px' }}>
          <Link href="/" className="btn btn-outline-pill btn-custom-light">
            Back to Home
          </Link>
        </p>
      </div>
    </main>
  );
}
