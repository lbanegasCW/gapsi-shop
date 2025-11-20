import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppLayout from "../layout/AppLayout";

import LoginPage from "../pages/login/login";
import ProveedoresPage from "../pages/proveedores/proovedoresPage";

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route
          path="/proveedores"
          element={
            <AppLayout>
              <ProveedoresPage />
            </AppLayout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
