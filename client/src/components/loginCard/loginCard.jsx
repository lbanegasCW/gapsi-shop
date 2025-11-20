import React from "react";
import "./loginCard.css";
import gapsiLogo from "../../assets/avatar.png";
import { Box, Button, Card, CardHeader, CardActions, CardContent, Typography } from "@mui/material";

const LoginCard = ({ bienvenida, version, onContinuar }) => {
  return (
    <Box
      sx={{
        flex: 1,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        px: 2,
      }}
    >
      <Card
        sx={{
          width: "100%",
          maxWidth: 400,
          textAlign: "center",
          boxShadow: 3,
          borderRadius: 3,
          py: 0,
        }}
      >
        {/* Header con estilo Bootstrap Candidato */}
        <CardHeader
            title={
            <div className="p-0 mb-0 text-black">
                e-Commerce Gapsi
            </div>
        }/>
        <CardContent sx={{ pb: 4 }}>
          {/* Avatar Candidato */}
          <Box
            sx={{
              width: 140,
              height: 140,
              borderRadius: "50%",
              border: "2px solid #008CBA",
              display: "flex",
              alignItems: "center",
              overflow: "hidden", 
              justifyContent: "center",
              mx: "auto",
              my: 3,
            }}
          >
            <img src={gapsiLogo} alt="Gapsi" style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "cover" }} />
          </Box>

          {/* Texto de bienvenida */}
          <Typography variant="h6" sx={{ mb: 3 }}>
            {bienvenida}
          </Typography>

          {/* Botón continuar */}
          <Button
            variant="contained"
            sx={{
              backgroundColor: "#008CBA",
              "&:hover": {
                backgroundColor: "#0073a0",
              },
              px: 6,
              py: 1,
              borderRadius: 2,
            }}
            onClick={onContinuar}
          >
            Continuar
          </Button>
        </CardContent>
        {/* footer con versionado */}
        <CardActions>
          <Box sx={{ width: "100%", textAlign: "center" }}>
            <Typography variant="caption" color="textSecondary">
              {version}
            </Typography>
          </Box>
        </CardActions>
      </Card>
    </Box>
  );
};

export default LoginCard;
