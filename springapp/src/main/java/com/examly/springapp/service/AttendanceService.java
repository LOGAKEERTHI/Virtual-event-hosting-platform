package com.examly.springapp.service;

import com.examly.springapp.model.Attendance;
import com.examly.springapp.repository.AttendanceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class AttendanceService {

    @Autowired
    private AttendanceRepository attendanceRepository;

    public Attendance saveAttendance(Attendance attendance) {
        return attendanceRepository.save(attendance);
    }

    public List<Attendance> getAllAttendances() {
        return attendanceRepository.findAll();
    }

    public Optional<Attendance> getAttendanceById(Long id) {
        return attendanceRepository.findById(id);
    }

    public void deleteAttendance(Long id) {
        attendanceRepository.deleteById(id);
    }

    public List<Attendance> getAttendancesByEvent(Long eventId) {
        return attendanceRepository.findByEventId(eventId);
    }

    public List<Attendance> getAttendancesByUser(Long userId) {
        return attendanceRepository.findByUserId(userId);
    }
}
