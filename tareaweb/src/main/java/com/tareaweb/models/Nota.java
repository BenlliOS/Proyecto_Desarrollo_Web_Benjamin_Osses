package com.tareaweb.models;


import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotNull;





@Entity
@Table(name = "nota")
public class Nota {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @NotNull
    private Integer nota;

    @ManyToOne
    @NotNull
    @JoinColumn(name = "aviso_id", nullable = false)
    private Aviso_Adopcion avisoAdopcion;


    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public Integer getNota() { return nota; }
    public void setNota(Integer nota) { this.nota = nota; }
    public Aviso_Adopcion getAvisoAdopcion() { return avisoAdopcion; }
    public void setAvisoAdopcion(Aviso_Adopcion avisoAdopcion) { this.avisoAdopcion = avisoAdopcion; }

    public static Boolean validateNota(){

        return true;
    }
}
