package cl.pixelplay.controller;
import cl.pixelplay.dto.ContactInput;
import cl.pixelplay.service.ContactService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/v1/contact") @RequiredArgsConstructor
public class ContactController {
    private final ContactService service;
    @PostMapping @ResponseStatus(HttpStatus.CREATED) public void create(@Valid @RequestBody ContactInput input) { service.save(input); }
}
