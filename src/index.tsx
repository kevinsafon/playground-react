import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import NewBook from './components/NewBook';
import Books from './components/Books';
import { BrowserRouter, Route, Routes } from "react-router";

const rootEl = document.getElementById('root');
if (rootEl) {
  const root = ReactDOM.createRoot(rootEl);
  root.render(
    <React.StrictMode>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/new" element={<NewBook />} />
          <Route path="/books" element={<Books />} />
        </Routes>
      </BrowserRouter>
    </React.StrictMode>,
  );
}
