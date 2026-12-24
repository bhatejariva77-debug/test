
import { useState, useEffect } from 'react';
import './NetworkGuard.css';

function NetworkGuard({ children }) {

  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };

  }, []);

  if (!isOnline) {
    return (
      <main className="network-skeleton container-fluid min-vh-100 bg-white p-3 p-md-4 placeholder-glow">

        {/* Navbar Skeleton */}
        <div className="skeleton-navbar d-flex justify-content-between align-items-center mb-4">
          <span className="placeholder col-2 rounded" />
          <span className="placeholder col-4 rounded" />
          <span className="placeholder col-2 rounded" />
        </div>

        {/* Hero Skeleton */}
        <div className="skeleton-hero placeholder col-12 rounded mb-5" />

        {/* Heading Skeleton */}
        <div className="text-center mb-4">
          <span className="placeholder col-3 skeleton-heading" />
        </div>

        {/* Products Skeleton */}
        <div className="row g-4">

          {[1, 2, 3, 4].map(item => (
            <div className="col-6 col-lg-3" key={item}>

              <div className="placeholder col-12 skeleton-image rounded" />

              <div className="mt-3">
                <span className="placeholder col-9 skeleton-line" />
                <span className="placeholder col-6 skeleton-line mt-2" />
                <span className="placeholder col-5 skeleton-line mt-2" />
              </div>

            </div>
          ))}

        </div>

        {/* Loading Message */}
        <div className="text-center mt-5">
          <div
            className="spinner-border spinner-border-sm text-secondary"
            role="status"
          />

          <p className="loading-message mt-2">
            Waiting for internet connection...
          </p>
        </div>

      </main>
    );
  }

  return children;
}

export default NetworkGuard;
