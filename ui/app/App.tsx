import { Page } from "@dynatrace/strato-components-preview/layouts";
import React from "react";
import { Route, Routes } from "react-router-dom";
import { Data } from "./pages/Data";
import { Header } from "./components/Header";
import { Home } from "./pages/Home";
// import { DynatraceQuest } from "./pages/DynatraceQuest.tsx"; 
import { DynatraceBoothQuest } from "./pages/DynatraceBoothQuest"; 

export const App = () => {
  return (
    <Page>
      <Page.Header>
        <Header />
      </Page.Header>
      <Page.Main>
        <Routes>
          <Route path="/" element={<DynatraceBoothQuest />}  />
          {/* <Route path="/dynatrace-quest" element={<DynatraceQuest />} /> */}
          <Route path="/dynatrace-booth-quest" element={<DynatraceBoothQuest />} />
          
        </Routes>
      </Page.Main>
    </Page>
  );
};
