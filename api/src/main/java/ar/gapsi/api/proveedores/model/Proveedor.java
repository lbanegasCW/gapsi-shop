package ar.gapsi.api.proveedores.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Proveedor {
    private Long id;
    private String nombre;
    private String razonSocial;
    private String direccion;
}
