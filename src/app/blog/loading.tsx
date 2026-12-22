import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export default function BlogLoading() {
  return (
    <>
      <Header />
      <main id="main" className="page-hero">
        <div className="container">
          <div className="skeleton" style={{ height: '2rem', width: '16rem', marginBottom: '1rem' }} />
          <div className="skeleton" style={{ height: '3.2rem', maxWidth: '34rem', marginBottom: '2rem' }} />
          <div className="blog-grid">
            {[0, 1, 2].map((key) => (
              <div key={key} className="post-card" aria-hidden="true">
                <div className="skeleton" style={{ aspectRatio: '16 / 10', borderRadius: 0 }} />
                <div className="post-card__body">
                  <div className="skeleton" style={{ height: '1.2rem', width: '8rem' }} />
                  <div className="skeleton" style={{ height: '2.2rem', width: '100%' }} />
                  <div className="skeleton" style={{ height: '3rem', width: '92%' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
