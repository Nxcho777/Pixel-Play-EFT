package cl.pixelplay.dto;
import jakarta.validation.constraints.*;
public record ProductInput(
    @NotBlank @Size(max=120) String name,
    @NotBlank @Size(max=80) String category,
    @NotNull @Min(1) @Max(100000000) Integer price,
    @NotBlank @Pattern(regexp="^/products/[a-zA-Z0-9_-]+\\.(png|jpg|jpeg|webp|svg)$") @Size(max=200) String image,
    @NotBlank @Size(max=500) String description
) {}
