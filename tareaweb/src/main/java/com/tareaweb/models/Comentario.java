package com.tareaweb.models;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;

@Entity
@Table(name = "comentario")
public class Comentario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @NotNull
    @Column(length = 80)
    private String nombre;

    @NotNull
    @Column(length = 300)
    private String texto;

    @NotNull
    private LocalDateTime fecha;

    @ManyToOne
    @NotNull
    @JoinColumn(name = "aviso_id", nullable = false)
    private Aviso_Adopcion avisoAdopcion;

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    public String getTexto() { return texto; }
    public void setTexto(String texto) { this.texto = texto; }
    public LocalDateTime getFecha() { return fecha; }
    public void setFecha(LocalDateTime fecha) { this.fecha = fecha; }
    public Aviso_Adopcion getAvisoAdopcion() { return avisoAdopcion; }
    public void setAvisoAdopcion(Aviso_Adopcion avisoAdopcion) { this.avisoAdopcion = avisoAdopcion; }
}
