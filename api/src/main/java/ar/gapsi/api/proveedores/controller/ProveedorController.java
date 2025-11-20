package ar.gapsi.api.proveedores.controller;

import ar.gapsi.api.proveedores.dto.ProveedorRequest;
import ar.gapsi.api.proveedores.dto.ProveedorResponse;
import ar.gapsi.api.proveedores.model.Proveedor;
import ar.gapsi.api.proveedores.service.ProveedorService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/proveedores")
public class ProveedorController {

    private final ProveedorService service;

    public ProveedorController(ProveedorService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<Proveedor> crear(@RequestBody ProveedorRequest request) {
        Proveedor creado = service.crearProveedor(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(creado);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void eliminar(@PathVariable Long id) {
        service.eliminarProveedor(id);
    }
}
