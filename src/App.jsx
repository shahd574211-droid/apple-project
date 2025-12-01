

import * as Sentry from '@sentry/react';
import Navbar from './component/Navbar';
import Hero from './component/Hero';
import Highlights from './component/hightlights';
import VideoCarosel from './component/VideoCarosel';
import Model from './component/Model';
import Featured from './component/Featured';
import HowItsWork from './component/HowItsWork';
import Footer from './component/Footer';





const App = () => {
  return (
    <main className="bg-black">
       <Navbar/>
      <Hero/>
     <Highlights />
     <VideoCarosel/>
     <Model />
     <Featured />
     <HowItsWork />
     <Footer />
   

    </main>
  )
}

export default App;
