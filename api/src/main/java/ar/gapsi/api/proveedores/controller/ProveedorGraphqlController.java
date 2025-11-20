package ar.gapsi.api.proveedores.controller;

import ar.gapsi.api.proveedores.dto.ProveedorResponse;
import ar.gapsi.api.proveedores.service.ProveedorService;
import org.springframework.graphql.data.method.annotation.Argument;
import org.springframework.graphql.data.method.annotation.QueryMapping;
import org.springframework.stereotype.Controller;

@Controller
public class ProveedorGraphqlController {

    private final ProveedorService service;

    public ProveedorGraphqlController(ProveedorService service) {
        this.service = service;
    }

    @QueryMapping
    public ProveedorResponse proveedores(
            @Argument Integer page,
            @Argument Integer size
    ) {
        int pageValue = page != null ? page : 0;
        int sizeValue = size != null ? size : 10;

        return service.listarPaginado(pageValue, sizeValue);
    }

}
