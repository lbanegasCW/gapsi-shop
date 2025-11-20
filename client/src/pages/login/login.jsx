import React, { useEffect, useState } from "react";
import { Box } from "@mui/material";
import { useNavigate } from "react-router-dom";

import LoginCard from "../../components/loginCard/loginCard";

import { fetchBienvenida, fetchVersion } from "../../services/infoService";

const LoginPage = () => {
  const navigate = useNavigate();
  const [bienvenida, setBienvenida] = useState();
  const [version, setVersion] = useState();

  useEffect(() => {
    const loadData = async () => {
      const [b, v] = await Promise.all([fetchBienvenida(), fetchVersion()]);
      setBienvenida(b);
      setVersion(v);
    };

    loadData();
  }, []);

  const handleContinuar = () => {
    navigate("/proveedores");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#dbdbdbff",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <LoginCard
        bienvenida={bienvenida}
        version={version}
        onContinuar={handleContinuar}
      />
    </Box>
  );
};

export default LoginPage;
