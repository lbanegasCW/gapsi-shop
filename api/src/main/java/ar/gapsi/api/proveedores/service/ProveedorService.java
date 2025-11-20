package ar.gapsi.api.proveedores.service;

import ar.gapsi.api.proveedores.dto.ProveedorResponse;
import ar.gapsi.api.proveedores.dto.ProveedorRequest;
import ar.gapsi.api.proveedores.exception.NombreProveedorDuplicadoException;
import ar.gapsi.api.proveedores.model.Proveedor;
import ar.gapsi.api.proveedores.repository.ProveedorDao;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ProveedorService {

    private final ProveedorDao proveedorDao;

    public ProveedorService(ProveedorDao proveedorDao) {
        this.proveedorDao = proveedorDao;
    }

    public ProveedorResponse listarPaginado(int page, int size) {
        List<Proveedor> content = proveedorDao.findPage(page, size);
        long total = proveedorDao.count();
        return new ProveedorResponse(content, page, size, total);
    }

    @Transactional
    public Proveedor crearProveedor(ProveedorRequest request) {

        proveedorDao.findByNombreIgnoreCase(request.getNombre())
                .ifPresent(existing -> {
                    throw new NombreProveedorDuplicadoException(request.getNombre());
                });

        /**
         * Patron Builder encargado de construir instancias de Proveedor a partir de
         * datos provenientes de capas inferiores, normalmente filas obtenidas de la base
         * de datos mediante JDBC.
         */
        Proveedor proveedor = Proveedor.builder()
                .nombre(request.getNombre())
                .razonSocial(request.getRazonSocial())
                .direccion(request.getDireccion())
                .build();

        return proveedorDao.save(proveedor);
    }

    @Transactional
    public void eliminarProveedor(Long id) {
        proveedorDao.deleteById(id);
    }
}
