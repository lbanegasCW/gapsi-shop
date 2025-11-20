import React, { useEffect, useState } from "react";
import Navbar from "../components/navbar/navbar";
import Footer from "../components/footer/footer";
import { fetchVersion } from "../services/infoService";

const AppLayout = ({ children }) => {
  const [version, setVersion] = useState("");

  useEffect(() => {
    const loadVersion = async () => {
      try {
        const v = await fetchVersion();
        setVersion(v);
      } catch (e) {
        console.error("No se pudo obtener la versión", e);
      }
    };

    loadVersion();
  }, []);

  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Navbar general */}
      <Navbar />

      {/* Contenido principal */}
      <main className="flex-grow-1 py-4 d-flex flex-column">
        <div className="container h-100 d-flex flex-column">
          {children}
        </div>
      </main>

      {/* Footer general */}
      <Footer version={version} />
    </div>
  );
};

export default AppLayout;
