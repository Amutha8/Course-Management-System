import Course from "./Component/Course";
import { Home } from "./Component/Home";

import Register from "./Component/Register";
import { Route, Routes } from "react-router-dom";
import ViewCourse from "./Component/Viewcourse";
import Coursecard from "./Component/Coursecard";
import { Login } from "./Component/Login";
import { Navigation } from "./Component/Navigation";
import { Dashboard } from "./Component/Dashboard";
import { Adminnavigation } from "./AdminFolder/Adminnavigation";
import { AuthenticationProvider } from "./Component/Authcontext";
import Enrolluser from "./Component/Enrolluser";
import Registeruser from "./Component/Registeruser";
import { Navigationn } from "./Component/Navigationn";
import { Admincourse } from "./AdminFolder/Admincourse";
import { Adminaction } from "./AdminFolder/Adminaction";
import { Adminuser } from "./AdminFolder/Adminuser";
import { Adminenroll } from "./AdminFolder/Adminenroll";
import { Admindashboard } from "./AdminFolder/Admindashboard";
import { Contact } from "./Component/Contact";
import { About } from "./Component/About";
import GetContent from "./Component/GetContent";
import { Admin } from "./AdminFolder/Admin";

import Notifications from "./Component/Notifications";
import Profile from "./Component/Profile";
import Chat from "./Component/Chat";
import { Practice } from "./Component/Practice";


function App() {
  return (
    <>
    
      <AuthenticationProvider>
        <Routes>
          <Route path="/Chat" element={<Chat />} />
          <Route path="/Notifications" element={<Notifications />} />
          <Route path="/" element={<Home />}></Route>
          <Route path="/Register" element={<Register />}></Route>
          <Route path="/Login" element={<Login />}></Route>
          <Route path="/About" element={<About />}></Route>
<Route path="/practice" element={<Practice/>} />
          <Route path="/Home" element={<Home />} />
          <Route path="/Profile" element={<Profile />}></Route>
          <Route path="/Admindashboard" element={<Admindashboard />} />
          <Route path="/GetContent/:id" element={<GetContent />}></Route>
          <Route path="/Navigation" element={<Navigation />}></Route>
          <Route path="/Admincourse" element={<Admincourse />}></Route>
          <Route path="/Admincourse/:id" element={<Admincourse />}></Route>
          <Route path="/Navigationn" element={<Navigationn />}></Route>
          <Route path="/Dashboard" element={<Dashboard />}></Route>
          <Route path="/Admin" element={<Admin />}></Route>
          <Route path="/Adminenroll" element={<Adminenroll />}></Route>
          <Route path="/Adminuser" element={<Adminuser />}></Route>
          <Route path="/Registeruser" element={<Registeruser />}></Route>
          <Route path="/Enrolluser" element={<Enrolluser />}></Route>
          <Route path="/CourseCard" element={<Coursecard />}></Route>
          <Route path="/Viewcourse" element={<ViewCourse />}></Route>
          <Route path="/Course" element={<Course />}></Route>
          <Route path="/Home" element={<Home />}></Route>
          <Route path="/Adminaction" element={<Adminaction />}></Route>
          <Route path="/Adminnavigation" element={<Adminnavigation />}></Route>

          <Route path="/Contact" element={<Contact />}></Route>
        </Routes>
      </AuthenticationProvider>
    </>
  );
}

export default App;
