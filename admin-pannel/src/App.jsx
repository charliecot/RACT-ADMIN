import { colorModeContext, useMode } from "./config/theme";
import { CssBaseline, ThemeProvider } from "@mui/material";
import TopBar from "./scenes/global/TopBar";
import SideBar from "./scenes/global/SideBar";
import { Route, Routes } from "react-router-dom";
import DashBoard from "./scenes/Dashboard";
import Team from "./scenes/Team";
import Bar from "./scenes/Bar";
import Contacts from "./scenes/Contacts";

import FAQ from "./scenes/FAQ";
import Form from "./scenes/Form";
import Geography from "./scenes/Geography";
import Invoices from "./scenes/Invoices";
import Line from "./scenes/Line";
import Pie from "./scenes/Pie";

import Calender from "./scenes/Calender";

function App() {
  const [theme, ColorMode] = useMode();

  return (
    <colorModeContext.Provider value={ColorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <div className="app">
          <SideBar />
          <main className="content">
            <TopBar />
            <Routes>
              <Route path="/" element={<DashBoard />} />
              <Route path="/team" element={<Team />} />
              <Route path="/contacts" element={<Contacts />} />
              <Route path="/invoices" element={<Invoices />} />
              <Route path="/form" element={<Form />} />
              <Route path="/bar" element={<Bar />} />
              <Route path="/pie" element={<Pie />} />
              <Route path="/line" element={<Line />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/geography" element={<Geography />} />
              <Route path="/calendar" element={<Calender />} />
            </Routes>
          </main>
        </div>
      </ThemeProvider>
    </colorModeContext.Provider>
  );
}
export default App;
