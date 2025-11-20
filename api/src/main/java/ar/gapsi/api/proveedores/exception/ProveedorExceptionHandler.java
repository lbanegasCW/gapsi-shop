package ar.gapsi.api.proveedores.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class ProveedorExceptionHandler {

    @ExceptionHandler(NombreProveedorDuplicadoException.class)
    public ResponseEntity<RestErrorResponse> handleNombreDuplicado(
            NombreProveedorDuplicadoException ex
    ) {
        RestErrorResponse error = new RestErrorResponse(
                "SUPPLIER_NAME_ALREADY_EXISTS",
                ex.getMessage(),
                "nombre"
        );
        return ResponseEntity.status(HttpStatus.CONFLICT).body(error);
    }
}
