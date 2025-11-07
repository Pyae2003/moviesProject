import { Route, Routes } from 'react-router';
import './App.css';
import Header from './components/Header';
import Home from './components/Home';
import Detail from './components/Detail';
import Error from './components/Error';



function App() {
  return (
    <>
      <Header/>
       
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/home' element={<Home/>}></Route>
        <Route path='movies/detail/:id' element={<Detail/>}></Route>
        <Route path='*' element={<Error/>} />
      </Routes>
    </>
  );
}

export default App;
