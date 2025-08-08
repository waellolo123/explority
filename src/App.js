
import './App.css';
import './index.css';
import { Routes, Route } from 'react-router-dom';
import Ecosystem from './pages/ecosystem/Ecosystem';
import Explority from './pages/explority/Explority';
import MarsBase from './pages/marsBase/MarsBase';
import MarsMission from './pages/marsMission/MarsMission';
import NftArt from './pages/nftArt/NftArt';
import RoadMaps from './pages/roadMaps/RoadMaps';
import SpacePay from './pages/spacePay/SpacePay';
import Staking from './pages/staking/Staking';
import TalkingElon from './pages/talkingElon/TalkingElon';
import Welcome from './pages/welcome/Welcome';
import WhitePaper from './pages/whitePaper/WhitePaper';
import BackTo from './components/back-to-top/BackTo';
import ScrollToTop from './components/ScrollToTop';


function App() {
  return (
    <div className="App">
          <ScrollToTop />
        <Routes>
          <Route path='/' element={<Welcome />} />
          <Route path='/ecosystem' element={<Ecosystem />} />
          <Route path='/Explority' element={<Explority />} />
          <Route path='/marsBase' element={<MarsBase />} />
          <Route path='/marsMission' element={<MarsMission />} />
          <Route path='/nftArt' element={<NftArt />} />
          <Route path='/roadMaps' element={<RoadMaps />} />
          <Route path='/spacePay' element={<SpacePay />} />
          <Route path='/staking' element={<Staking />} />
          <Route path='/talkingElon' element={<TalkingElon />} />
          <Route path='/whitePaper' element={<WhitePaper />} />
        </Routes>
         <BackTo />
       
    </div>
  );
}

export default App;
