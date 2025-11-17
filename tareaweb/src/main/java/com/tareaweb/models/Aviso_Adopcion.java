package com.tareaweb.models;


import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;
import java.util.List;





@Entity
@Table(name = "aviso_adopcion")
public class Aviso_Adopcion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @NotNull
    @Column(name = "fecha_ingreso")
    private LocalDateTime fechaIngreso;

    @ManyToOne
    @NotNull
    @JoinColumn(name = "comuna_id", nullable = false)
    private Comuna comuna;

    @Column(length = 100)
    private String sector;

    @NotNull
    @Column(length = 200)
    private String nombre;

    @NotNull
    @Column(length = 100)
    private String email;

    @Column(length = 15)
    private String celular;

    @NotNull
    @Enumerated(EnumType.STRING)
    private TipoMascota tipo;

    @NotNull
    private Integer cantidad;

    @NotNull
    private Integer edad;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(name = "unidad_medida")
    private UnidadMedidaEdad unidadMedida;

    @NotNull
    @Column(name = "fecha_entrega")
    private LocalDateTime fechaEntrega;

    @Column(columnDefinition = "TEXT", length = 500)
    private String descripcion;


    @OneToMany(mappedBy = "avisoAdopcion", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Foto> fotos;

    @OneToMany(mappedBy = "avisoAdopcion", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ContactarPor> contactos;

    @OneToMany(mappedBy = "avisoAdopcion", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Comentario> comentarios;

    @OneToMany(mappedBy = "avisoAdopcion", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Nota> notas;

    
    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }

    public LocalDateTime getFechaIngreso() { return fechaIngreso; }
    public void setFechaIngreso(LocalDateTime fechaIngreso) { this.fechaIngreso = fechaIngreso; }

    public Comuna getComuna() { return comuna; }
    public void setComuna(Comuna comuna) { this.comuna = comuna; }

    public String getSector() { return sector; }
    public void setSector(String sector) { this.sector = sector; }

    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getCelular() { return celular; }
    public void setCelular(String celular) { this.celular = celular; }

    public TipoMascota getTipo() { return tipo; }
    public void setTipo(TipoMascota tipo) { this.tipo = tipo; }

    public Integer getCantidad() { return cantidad; }
    public void setCantidad(Integer cantidad) { this.cantidad = cantidad; }

    public Integer getEdad() { return edad; }
    public void setEdad(Integer edad) { this.edad = edad; }

    public UnidadMedidaEdad getUnidadMedida() { return unidadMedida; }
    public void setUnidadMedida(UnidadMedidaEdad unidadMedida) { this.unidadMedida = unidadMedida; }

    public LocalDateTime getFechaEntrega() { return fechaEntrega; }
    public void setFechaEntrega(LocalDateTime fechaEntrega) { this.fechaEntrega = fechaEntrega; }

    public String getDescripcion() { return descripcion; }
    public void setDescripcion(String descripcion) { this.descripcion = descripcion; }

    public List<Foto> getFotos() { return fotos; }
    public void setFotos(List<Foto> fotos) { this.fotos = fotos; }

    public List<ContactarPor> getContactos() { return contactos; }
    public void setContactos(List<ContactarPor> contactos) { this.contactos = contactos; }

    public List<Comentario> getComentarios() { return comentarios; }
    public void setComentarios(List<Comentario> comentarios) { this.comentarios = comentarios; }

    public List<Nota> getNotas() { return notas; }
    public void setNotas(List<Nota> notas) { this.notas = notas; }

    public LocalDateTime getFechaPublicacion() {
        return this.fechaIngreso;
    }


    public String getCantidadTipoEdad() {

        String Unidad = "";

        if (this.unidadMedida.name() == "m"){
            Unidad = "meses";
        }
        if (this.unidadMedida.name() == "a"){
            Unidad = "años";
        } 


        return this.cantidad + " " + this.tipo + " " + this.edad + " " + Unidad;
    }

    public String getNota() {
        if (this.notas == null || this.notas.isEmpty()) {
            return "-";
        }
        
        double suma = 0;
        for (Nota n : this.notas) {
            suma += n.getNota();
        }
        
        double promedio = suma / this.notas.size();

        return String.format("%.1f", promedio);
    }    
}







