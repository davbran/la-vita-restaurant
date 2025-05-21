import { useEffect } from 'react';

export default function ReservationButton() {

     useEffect(() => {
    // Load GloriaFood script
    const script = document.createElement('script');
    script.src = 'https://www.fbgcdn.com/embedder/js/ewm2.js';
    script.defer = true;
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Cleanup script on component unmount
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div className="text-center mb-8">
        <button
            className="bg-coral hover:bg-primary-600 text-white px-8 py-3 rounded-full transition-colors duration-300"
            data-glf-cuid="61385332-fb03-4254-a8c8-fb0330a0c315"
            data-glf-ruid="61594ceb-8ebc-4999-a68d-49e4234fb719"
            data-glf-reservation="true"
        >
            Book a Table
        </button>
    </div>
  );
}