package cl.pixelplay.service;
import cl.pixelplay.dto.ProductInput;
import cl.pixelplay.model.Product;
import cl.pixelplay.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;
import java.util.Set;
@Service @RequiredArgsConstructor
public class ProductService {
    private final ProductRepository repo;
    private static final Set<String> IMAGES = Set.of("/products/k120.png","/products/g203.png","/products/h390.png","/products/t35f.png","/products/c920s.png","/products/z207.png","/products/ugreen-15925.png","/products/revodok-107.png","/products/placeholder.svg");
    public List<Product> list() { return repo.findAll(Sort.by("id")); }
    public Product get(Long id) { return repo.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND,"Producto no encontrado")); }
    @Transactional public Product create(ProductInput input) { return repo.save(apply(new Product(), input)); }
    @Transactional public Product update(Long id, ProductInput input) { return repo.save(apply(get(id), input)); }
    @Transactional public void delete(Long id) { repo.delete(get(id)); }
    private Product apply(Product p, ProductInput in) {
        if (!IMAGES.contains(in.image())) throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Imagen no disponible");
        p.setName(in.name().trim()); p.setCategory(in.category().trim()); p.setPrice(in.price());
        p.setImage(in.image()); p.setDescription(in.description().trim()); return p;
    }
}
