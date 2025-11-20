package ar.gapsi.api.info;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class InfoController {

    @Value("${app.version:0.0.1}")
    private String appVersion;

    @GetMapping("/api/info/bienvenida")
    public String bienvenida() {
        return "Bienvenido Candidato 01";
    }

    @GetMapping("/api/info/version")
    public String version() {
        return "Versión: " + appVersion;
    }
}
