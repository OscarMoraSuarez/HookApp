import {Routes,Route,Navigate,Link} from 'react-router-dom'

import { HomePage } from './HomePage'
import { AboutPage } from './AboutPage'
import { LoginPage } from './LoginPage'
import { NavBar } from "./NavBar";
import { UserProvider } from './Context/UserProvider';

export const MainApp = () => {
  return (

    <UserProvider>
      <h1 className='text-center text-warning'>MainApp</h1>
      <div >
      <NavBar/>
      
      </div>
      <hr />
      <Routes>
          <Route path='/' element={<HomePage/>}/>
          <Route path='Login' element={<LoginPage />} />
          <Route path='About' element={<AboutPage />} />
          {/* <Route path='/*' element={<LoginPage />}  */}
          <Route path='/*' element={<Navigate to='/about'/>} />      
          
      </Routes>
    </UserProvider>


    
  )
}
