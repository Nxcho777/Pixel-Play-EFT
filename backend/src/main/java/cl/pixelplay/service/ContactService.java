package cl.pixelplay.service;
import cl.pixelplay.dto.ContactInput;
import cl.pixelplay.model.ContactMessage;
import cl.pixelplay.repository.ContactMessageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import java.time.Instant;
@Service @RequiredArgsConstructor
public class ContactService {
    private final ContactMessageRepository repo;
    public void save(ContactInput input) {
        if (input.nombre().trim().length()<3 || input.mensaje().trim().length()<10)
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Nombre o mensaje demasiado corto");
        ContactMessage m=new ContactMessage(); m.setNombre(input.nombre().trim());
        m.setEmail(input.email().trim()); m.setMensaje(input.mensaje().trim());
        m.setCreatedAt(Instant.now().toString()); repo.save(m);
    }
}
