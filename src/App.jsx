import React from 'react';
import './App.css';

// Child Component: Header (Receives surname)
const Header = (props) => {
  return (
    <h1 className="header">
      {props.surname}
    </h1>
  );
};

// Child Component: Box (Receives subject code)
const Box = (props) => {
  return (
    <div className="box">
      {props.subjectCode}
    </div>
  );
};

// Parent Component: App
function App() {
  const data = {
    surname: "Bradley Manalese", // Update this with your surname
    subjectCode: "C-PEITEL3"
  };

  return (
    <div className="app-container">
      <Header surname={data.surname} />
      <Box subjectCode={data.subjectCode} />
    </div>
  );
}

export default App;