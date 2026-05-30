/**
 * Root application component.
 * Provides the page layout and renders the interactive Review carousel.
 */
import React from 'react';
import Review from './Review';

function App() {
  return (
    <main>
      <section className='container'>
        {/* Page heading with decorative underline */}
        <div className='title'>
          <h2>our reviews</h2>
          <div className='underline'></div>
        </div>
        {/* Review carousel: prev/next navigation and random "surprise me" */}
        <Review />
      </section>
    </main>
  );
}

export default App;
