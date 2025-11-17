package com.tareaweb.controllers;


import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api") 
public class AvisoRestController {

    private final AvisoService avisoService;


    public AvisoRestController(AvisoService avisoService) {
        this.avisoService = avisoService;
    }


    @PostMapping("/avisos/{id}/evaluar")
    public Map<String, Object> evaluarAviso(
            @PathVariable("id") Integer avisoId,
            @RequestBody Map<String, Integer> payload) { 
        
        Integer nota = payload.get("nota");

        double nuevaNotaPromedio = avisoService.agregarNota(avisoId, nota);


        return Map.of("nuevaNotaPromedio", nuevaNotaPromedio);
    }
}