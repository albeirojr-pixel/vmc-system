import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom"

import Home from "./pages/Home"

import Editor from "./pages/Editor"

import PrintView from "./pages/PrintView"

import AdminPanel from "./pages/AdminPanel"

import Settings from "./pages/Settings"

import Participants from "./pages/Participants"



function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
  path="/"
  element={<Home />}
/>

<Route
  path="/editor"
  element={<Editor />}
/>
        <Route
          path="/print"
          element={<PrintView />}
        />


        <Route
          path="/admin"
          element={<AdminPanel />}
        />


        <Route
          path="/settings"
          element={<Settings />}
        />


        <Route
          path="/participants"
          element={<Participants />}
        />

      </Routes>

    </BrowserRouter>
  )
}

export default App