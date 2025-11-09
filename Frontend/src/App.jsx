import React from "react";
import Allusers from "./components/Allusers";
import {Routes,Route} from "react-router-dom";
import Add from "./components/Add";
import Find from "./components/Find";
import Delete from "./components/Delete"
import Edit from "./components/Edit"
import FindEdit from "./components/FindEdit"

const App = () => {
  return (

    <Routes>
      
      <Route path="/" element={<Allusers/>} />
      <Route path="/Adduser" element={<Add/>} />
      <Route path="/Deleteuser" element={<Delete/>} />
      <Route path="/Finduser" element={<Find/>} />
      <Route path="/Findedit" element={<FindEdit/>} />
      <Route path="/Edit" element={<Edit/>} />

    </Routes>
  );
};

export default App;
