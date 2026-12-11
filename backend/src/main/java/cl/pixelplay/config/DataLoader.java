package cl.pixelplay.config;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;
// Conserva los IDs de la EV2 y no repuebla productos eliminados al reiniciar.
@Component @RequiredArgsConstructor
public class DataLoader implements ApplicationRunner {
    private final JdbcTemplate jdbc;
    @Override @Transactional public void run(ApplicationArguments args) {
        jdbc.execute("CREATE TABLE IF NOT EXISTS app_metadata (name TEXT PRIMARY KEY)");
        Integer seeded=jdbc.queryForObject("SELECT count(*) FROM app_metadata WHERE name='catalog_v1'",Integer.class);
        if (seeded != null && seeded == 0) {
            Integer count=jdbc.queryForObject("SELECT count(*) FROM products",Integer.class);
            if (count != null && count == 0) {
                String sql="INSERT INTO products(id,name,category,price,image,description) VALUES (?,?,?,?,?,?)";
            jdbc.update(sql, 101, "Teclado Logitech K120", "Periféricos", 14990, "/products/k120.png", "Teclado USB de tamaño completo con teclado numérico.");
            jdbc.update(sql, 102, "Mouse Logitech G203 LIGHTSYNC", "Periféricos", 24990, "/products/g203.png", "Mouse con iluminación RGB y seis botones programables.");
            jdbc.update(sql, 103, "Audífonos Logitech H390", "Audio", 39990, "/products/h390.png", "Audífonos USB con micrófono con reducción de ruido y controles en el cable.");
            jdbc.update(sql, 104, "Monitor Samsung T35F de 24 pulgadas", "Pantallas", 119990, "/products/t35f.png", "Pantalla IPS Full HD de 75 Hz con AMD FreeSync.");
            jdbc.update(sql, 105, "Webcam Logitech C920s Pro HD", "Periféricos", 49990, "/products/c920s.png", "Videollamadas en Full HD, micrófonos estéreo y tapa de privacidad.");
            jdbc.update(sql, 106, "Parlantes Logitech Z207", "Audio", 59990, "/products/z207.png", "Parlantes estéreo de escritorio con Bluetooth y entrada de 3,5 mm.");
            jdbc.update(sql, 107, "Soporte plegable UGREEN 15925", "Accesorios", 28990, "/products/ugreen-15925.png", "Soporte de aluminio con altura ajustable para notebooks de hasta 17,3 pulgadas.");
            jdbc.update(sql, 108, "Hub USB-C UGREEN Revodok 107", "Accesorios", 34990, "/products/revodok-107.png", "Adaptador de siete puertos con HDMI 4K, Ethernet y lector SD y microSD.");
            }
            jdbc.update("INSERT INTO app_metadata(name) VALUES (?)","catalog_v1");
        }
    }
}
