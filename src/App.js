import logo from './logo.svg';
import './App.css';
import CakeCantainer from './components/CakeCantainer';
import { Provider } from 'react-redux';
import store from './redux/store';
import HooksCakeCantainer from './components/HooksCakeCantainer';

function App() {
  return (
    <Provider  store={store}>
     <div className="App">
      <HooksCakeCantainer />
       <CakeCantainer />
     </div>
    </Provider>
  );
}

export default App;
