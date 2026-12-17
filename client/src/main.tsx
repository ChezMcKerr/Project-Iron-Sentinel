/*__Imports__*/
//React hooks & types
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
//External components
import App from './App';
//TypeScript types & interfaces
//import thisType from './typeFile';


//StrictMode is a dev mode wrapper. Remove and test for production
createRoot(document.getElementById('root')!).render(
<StrictMode>
<App />
</StrictMode>
);