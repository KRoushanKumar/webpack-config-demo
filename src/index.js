import React from 'react';
import ReactDOM from 'react-dom/client';
import Button from "./component/button/Button";

function Component() {
  return <Button/>;
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Component />);
