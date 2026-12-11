package cl.pixelplay.model;
import jakarta.persistence.*;
import lombok.*;
@Entity @Table(name="contact_messages")
@Getter @Setter @NoArgsConstructor
public class ContactMessage {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false,length=120) private String nombre;
    @Column(nullable=false,length=254) private String email;
    @Column(nullable=false,length=2000) private String mensaje;
    @Column(nullable=false) private String createdAt;
}
