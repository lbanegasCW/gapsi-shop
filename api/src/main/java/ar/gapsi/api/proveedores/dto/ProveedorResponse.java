package ar.gapsi.api.proveedores.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import java.util.List;
import ar.gapsi.api.proveedores.model.Proveedor;

@Data
@AllArgsConstructor
public class ProveedorResponse {
    private List<Proveedor> content;
    private int page;
    private int size;
    private long totalElements;
}
