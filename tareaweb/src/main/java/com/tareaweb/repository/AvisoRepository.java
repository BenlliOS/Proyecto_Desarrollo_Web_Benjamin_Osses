package com.tareaweb.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.tareaweb.models.*;

@Repository
public interface AvisoRepository extends JpaRepository<Aviso_Adopcion,Integer>{
    Page<Aviso_Adopcion> findAllByOrderByIdDesc(Pageable pageable);


}