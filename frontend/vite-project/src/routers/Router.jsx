import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import REG from '../pages/REG.jsx'
import Navbar from '../components/Navigation.jsx'
import Footer from '../components/Footer.jsx'
import Signup from '../pages/Signup.jsx'
import Addtocart from '../pages/addtocart.jsx'
import Profile from '../pages/Profile.jsx'
import Home from '../pages/Home.jsx'
import Imginfo from '../pages/imginfo.jsx'
import Cart from '../pages/cart.jsx'
import Billing from '../pages/billing.jsx'
import Mobile from '../pages/mobile.jsx'
import Allmobileinfo from '../pages/Allmobileinfo.jsx'
import Laptop from '../pages/laptop.jsx'
import Alllap from '../pages/Alllap.jsx'
import Airbudes from '../pages/Airbudes.jsx'
import Watches from '../pages/watches.jsx'
import Tv from '../pages/tv.jsx'
import Ads from '../pages/Ads.jsx'
import Lanches from '../pages/Lanches.jsx'
function AppRouter() {
  return (
    <div>
   <Router>
        <Navbar />
        <div style={{ paddingTop: "70px" }}></div>
        <Routes>
    
          <Route path="/REG" element={<REG/>} />
           <Route path="/Signup" element={<Signup/>} />
          <Route path="/Addtocart" element={<Addtocart/>} />
           <Route path="/Profile" element={<Profile/>} />
           <Route path="/" element={<Home/>} />
                <Route path="/Imginfo" element={<Imginfo/>} />
                 <Route path="/Cart" element={<Cart/>} />
                   <Route path="/Billing" element={<Billing/>} />
                    <Route path="/Mobile" element={<Mobile/>} />
                       <Route path="/Allmobileinfo" element={<Allmobileinfo/>} />
                         <Route path="/Laptop" element={<Laptop/>} />
                           <Route path="/Alllap" element={<Alllap/>} />
                           <Route path="/Airbudes" element={<Airbudes/>} />
                           <Route path="/Watches" element={<Watches/>} />
                             <Route path="/Tv" element={<Tv/>} />
                               <Route path="/Ads" element={<Ads/>} />
                                   <Route path="/Lanches" element={<Lanches/>} />
                               

           </Routes>
           </Router>
           <Footer/>
    </div>
  )
}

export default AppRouter
