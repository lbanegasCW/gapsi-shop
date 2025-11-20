package ar.gapsi.api.proveedores.dto;

import lombok.Data;

@Data
public class ProveedorRequest {
    private String nombre;
    private String razonSocial;
    private String direccion;
}
