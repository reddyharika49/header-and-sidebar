import logo from './logo.svg';
import './App.css';
import Header from "../src/Components/HeaderComponents/Header";
import SideBarContainer from "../src/container/SideBar-container/SideBarContainer"
import StudentProfileContainer from './container/StudentContainers/StudentProfileCard';

function App() {
  return (
    <div className="App">
     <Header />

     <aside >
          <SideBarContainer/>
      </aside>
      <div className="main_content">
        <div><h6>Harika</h6></div>
      

        </div>

    </div>
  );
}

export default App;
