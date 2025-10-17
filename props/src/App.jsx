import React from 'react';
import Card from './Card';

const App = () => {
  return (
    <div>
      <h1>Props.children Demo</h1>

      <Card>
        <h2>Welcome!</h2>
        <p>This is wrapped inside the Card component.</p>
      </Card>

      <Card>
        <button>Click Me</button>
      </Card>

      <Card>
        <ul>
          <li>Reusable</li>
          <li>Flexible</li>
          <li>Stylish</li>
        </ul>
      </Card>
    </div>
  );
};

export default App;
