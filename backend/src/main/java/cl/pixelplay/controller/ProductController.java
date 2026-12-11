package cl.pixelplay.controller;
import cl.pixelplay.dto.ProductInput;
import cl.pixelplay.model.Product;
import cl.pixelplay.service.ProductService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/v1/products") @RequiredArgsConstructor
public class ProductController {
    private final ProductService service;
    @GetMapping public List<Product> list() { return service.list(); }
    @GetMapping("/{id}") public Product get(@PathVariable Long id) { return service.get(id); }
    @PostMapping @ResponseStatus(HttpStatus.CREATED) public Product create(@Valid @RequestBody ProductInput input) { return service.create(input); }
    @PutMapping("/{id}") public Product update(@PathVariable Long id, @Valid @RequestBody ProductInput input) { return service.update(id,input); }
    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable Long id) { service.delete(id); }
}
