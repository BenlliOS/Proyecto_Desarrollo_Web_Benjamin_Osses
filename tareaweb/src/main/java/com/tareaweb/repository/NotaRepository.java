package com.tareaweb.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.tareaweb.models.*;
import java.util.List;

@Repository
public interface NotaRepository extends JpaRepository<Nota,Integer> {

    Page<Nota> findByAvisoAdopcion(Aviso_Adopcion avisoAdopcion, Pageable pageable);
    List<Nota> findAllByAvisoAdopcionId(Integer avisoId);
}
