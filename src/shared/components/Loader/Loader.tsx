import { useEffect, useState } from 'react';

export default function Loader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setHidden(true), 2000);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <div id="loader" className={hidden ? 'hide' : ''}>
      <div className="loader-mango">🥭</div>
      <div className="loader-text">Abdullah Mango Farm</div>
      <div className="loader-bar">
        <div className="loader-progress" />
      </div>
    </div>
  );
}

