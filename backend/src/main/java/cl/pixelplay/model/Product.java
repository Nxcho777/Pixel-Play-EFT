package cl.pixelplay.model;
import jakarta.persistence.*;
import lombok.*;
@Entity @Table(name="products")
@Getter @Setter @NoArgsConstructor
public class Product {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY)
    private Long id;
    @Column(nullable=false, length=120) private String name;
    @Column(nullable=false, length=80) private String category;
    @Column(nullable=false) private Integer price;
    @Column(nullable=false, length=200) private String image;
    @Column(nullable=false, length=500) private String description;
}
