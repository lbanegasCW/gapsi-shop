package ar.gapsi.api.proveedores.exception;

public class NombreProveedorDuplicadoException extends RuntimeException {

    public NombreProveedorDuplicadoException(String nombre) {
        super("Ya existe un proveedor con el nombre: " + nombre);
    }
}
