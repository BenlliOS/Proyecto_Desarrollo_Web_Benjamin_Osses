package com.tareaweb.models;


import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;

@Entity
@Table(name = "contactar_por")
public class ContactarPor {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @NotNull
    @Enumerated(EnumType.STRING)
    private MedioContacto nombre;

    @NotNull
    @Column(length = 150)
    private String identificador;

    @ManyToOne
    @NotNull
    @JoinColumn(name = "actividad_id", nullable = false) 
    private Aviso_Adopcion avisoAdopcion;


    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public MedioContacto getNombre() { return nombre; }
    public void setNombre(MedioContacto nombre) { this.nombre = nombre; }
    public String getIdentificador() { return identificador; }
    public void setIdentificador(String identificador) { this.identificador = identificador; }
    public Aviso_Adopcion getAvisoAdopcion() { return avisoAdopcion; }
    public void setAvisoAdopcion(Aviso_Adopcion avisoAdopcion) { this.avisoAdopcion = avisoAdopcion; }
}
