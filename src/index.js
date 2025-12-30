import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { createClient } from '@supabase/supabase-js';
import { SessionContextProvider } from '@supabase/auth-helpers-react';

const supabase = createClient(
  "https://nfgeamawarpmtgcbkmdu.supabase.co",//project URL
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5mZ2VhbWF3YXJwbXRnY2JrbWR1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU3ODk4NTYsImV4cCI6MjA4MTM2NTg1Nn0.c5LHrMP0oQqILGofAgANDYdMIM097-4rmMCkN36ajBM" //API key
);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <SessionContextProvider supabaseClient={supabase}>
      <App />
    </SessionContextProvider>
  </React.StrictMode>
);


reportWebVitals();

// install:
// npm install @supabase/supabase-js@2.39.7 @supabase/auth-helpers-react@0.4.2
// npm install react-datetime-picker date-fns react-calendar

