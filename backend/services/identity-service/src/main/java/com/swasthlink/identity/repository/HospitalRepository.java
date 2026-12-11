package com.swasthlink.identity.repository;

import com.swasthlink.identity.domain.Hospital;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface HospitalRepository extends JpaRepository<Hospital, String> {

    Optional<Hospital> findByEmailIgnoreCase(String email);

    Optional<Hospital> findByPhone(String phone);

    Optional<Hospital> findByHfrIdIgnoreCase(String hfrId);

    boolean existsByEmailIgnoreCase(String email);

    boolean existsByPhone(String phone);

    boolean existsByHfrIdIgnoreCase(String hfrId);
}
