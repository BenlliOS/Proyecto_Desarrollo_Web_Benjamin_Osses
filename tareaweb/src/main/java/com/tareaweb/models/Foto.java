package com.tareaweb.models;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;

@Entity
@Table(name = "foto")
public class Foto {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @NotNull
    @Column(name = "ruta_archivo", length = 300)
    private String rutaArchivo;

    @NotNull
    @Column(name = "nombre_archivo", length = 300)
    private String nombreArchivo;

    @ManyToOne
    @NotNull
    @JoinColumn(name = "actividad_id", nullable = false) 
    private Aviso_Adopcion avisoAdopcion;


    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public String getRutaArchivo() { return rutaArchivo; }
    public void setRutaArchivo(String rutaArchivo) { this.rutaArchivo = rutaArchivo; }
    public String getNombreArchivo() { return nombreArchivo; }
    public void setNombreArchivo(String nombreArchivo) { this.nombreArchivo = nombreArchivo; }
    public Aviso_Adopcion getAvisoAdopcion() { return avisoAdopcion; }
    public void setAvisoAdopcion(Aviso_Adopcion avisoAdopcion) { this.avisoAdopcion = avisoAdopcion; }
}