import LayoutMain from "./pages/layout-main";
import PageComponent from "./pages/page-components";
import { BrowserRouter, Route, Routes } from "react-router";
import HomePage from "./pages/pagina-home";


export default function App() {
  return ( 
    <BrowserRouter>
      <Routes>
        <Route element={<LayoutMain/>}>
        <Route index element={<HomePage/>}/>
        <Route path="/componentes" element={<PageComponent/>}/>     
        </Route>
      </Routes>
    </BrowserRouter>
  )
}