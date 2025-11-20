package ar.gapsi.api.proveedores.repository;

import ar.gapsi.api.proveedores.model.Proveedor;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.List;
import java.util.Optional;

/**
 * Patron Data Access Object (DAO) responsable de realizar las operaciones de acceso
 * a datos de la entidad Proveedor.
 */
@Repository
public class ProveedorDao {

    private final JdbcTemplate jdbcTemplate;

    private final RowMapper<Proveedor> rowMapper = new RowMapper<Proveedor>() {
        @Override
        public Proveedor mapRow(ResultSet rs, int rowNum) throws SQLException {
            return Proveedor.builder()
                .id(rs.getLong("id"))
                .nombre(rs.getString("nombre"))
                .razonSocial(rs.getString("razon_social"))
                .direccion(rs.getString("direccion"))
                .build();
        }
    };

    public ProveedorDao(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public List<Proveedor> findPage(int page, int size) {
        int offset = page * size;
        String sql = "SELECT id, nombre, razon_social, direccion " +
                "FROM proveedores " +
                "ORDER BY id " +
                "LIMIT ? OFFSET ?";
        return jdbcTemplate.query(sql, rowMapper, size, offset);
    }

    public long count() {
        return jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM proveedores",
                Long.class
        );
    }

    public Optional<Proveedor> findByNombreIgnoreCase(String nombre) {
        String sql = "SELECT id, nombre, razon_social, direccion " +
                "FROM proveedores WHERE LOWER(nombre) = LOWER(?)";

        List<Proveedor> result = jdbcTemplate.query(sql, rowMapper, nombre);

        return result.isEmpty() ? Optional.empty() : Optional.of(result.get(0));
    }

    public Proveedor save(Proveedor proveedor) {
        jdbcTemplate.update(
                "INSERT INTO proveedores (nombre, razon_social, direccion) VALUES (?, ?, ?)",
                proveedor.getNombre(),
                proveedor.getRazonSocial(),
                proveedor.getDireccion()
        );

        Long id = jdbcTemplate.queryForObject("SELECT MAX(id) FROM proveedores", Long.class);
        proveedor.setId(id);
        return proveedor;
    }

    public int deleteById(Long id) {
        return jdbcTemplate.update("DELETE FROM proveedores WHERE id = ?", id);
    }

}
