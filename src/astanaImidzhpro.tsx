import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import AstanaImidzhproApp from './AstanaImidzhproApp.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AstanaImidzhproApp />
  </StrictMode>
);
