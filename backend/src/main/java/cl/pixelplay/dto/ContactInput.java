package cl.pixelplay.dto;
import jakarta.validation.constraints.*;
public record ContactInput(
    @NotBlank @Size(min=3,max=120) String nombre,
    @NotBlank @Email @Size(max=254) String email,
    @NotBlank @Size(min=10,max=2000) String mensaje
) {}
