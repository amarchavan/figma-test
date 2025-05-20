import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import { DesignSystemPage } from "./pages/DesignSystemPage";
import { LoanApplicationPage } from "./pages/LoanApplicationPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { InputShowcase } from "./pages/InputShowcase";
import "./styles/globals.css";
import "./styles/camera.css";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<DesignSystemPage />} />
          <Route
            path="loan-application"
            element={<LoanApplicationPage />}
          />
          <Route
            path="input-showcase"
            element={<InputShowcase />}
          />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}