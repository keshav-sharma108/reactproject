import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Merge from './componenttt/merge.jsx'
import Dash from './componenttt/dash.jsx'
import Inputc from './componenttt/list.jsx'
import Inputp from './componenttt/listd.jsx'
import Counter from './componenttt/hook.jsx';
import FocusInput from './componenttt/ref.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FocusInput />
    <Counter />
  </StrictMode>
)
  