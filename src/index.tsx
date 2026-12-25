import { StrictMode} from 'react';
import { render } from 'react-dom';
import App from './components/App.js';
import './printing.css';

render(
  <StrictMode>
    <App />
  </StrictMode>,
  document.querySelector('#root'),
);
