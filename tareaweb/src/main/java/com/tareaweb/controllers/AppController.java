package com.tareaweb.controllers;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

import com.tareaweb.repository.*;


@Controller
public class AppController {

    @Autowired
    private AvisoRepository avisoRepository;

    @GetMapping("/")
    public String indexRoute(Model model){
        model.addAttribute("avisos", avisoRepository.findAll());
        return "Lista_de_Avisos_con_Nota";
    }
    
}
