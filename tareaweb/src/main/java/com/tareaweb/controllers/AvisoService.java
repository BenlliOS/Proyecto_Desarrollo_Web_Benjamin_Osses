package com.tareaweb.controllers;

import com.tareaweb.models.Aviso_Adopcion;
import com.tareaweb.models.Nota;
import com.tareaweb.repository.AvisoRepository;
import com.tareaweb.repository.NotaRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class AvisoService {

    private final AvisoRepository avisoRepository;
    private final NotaRepository notaRepository;


    public AvisoService(AvisoRepository avisoRepository, NotaRepository notaRepository) {
        this.avisoRepository = avisoRepository;
        this.notaRepository = notaRepository;
    }


    public double agregarNota(Integer avisoId, Integer notaValor) {
        

        if (notaValor == null || notaValor < 1 || notaValor > 7) {
            System.out.println("Error: Nota inválida: " + notaValor);
            return 0.0; 
        }


        Optional<Aviso_Adopcion> avisoOptional = avisoRepository.findById(avisoId);
        

        if (avisoOptional.isEmpty()) {
            System.out.println("Error: Aviso no encontrado: " + avisoId);
            return 0.0;
        }
        
        Aviso_Adopcion aviso = avisoOptional.get();

        Nota nuevaNota = new Nota();
        nuevaNota.setNota(notaValor);
        nuevaNota.setAvisoAdopcion(aviso);
        notaRepository.save(nuevaNota);


        List<Nota> notasDelAviso = notaRepository.findAllByAvisoAdopcionId(avisoId);


        double suma = 0;
        if (notasDelAviso.isEmpty()) {
            return 0.0;
        }

        for (Nota n : notasDelAviso) {
            suma += n.getNota();
        }

        double promedio = suma / notasDelAviso.size();

        return Math.round(promedio * 10.0) / 10.0;
    }
}