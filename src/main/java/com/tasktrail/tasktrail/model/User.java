package com.tasktrail.tasktrail.model;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Column;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;

@Entity
@Table (name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    private String name;
    private String email;

    @Column(name = "student_id")
    private String studentId;

    @Column(name = "year_level")
    private String yearLevel;

    private String program;
    private String password;

    public int getId() {

        return id;
    }
    public void setId(int id){
        this.id = id;
    }
    public String getName(){
        return name;
    }
    public void setName(String name){

        this.name = name;
    }
    public String getEmail(){

        return email;
    }
    public void setEmail(String email){
        this.email = email;
    }
    public String getStudentId(){
        return studentId;
    }
    public void setStudentId(String studentId){
        this.studentId = studentId;
    }
    public String getYearLevel(){
        return yearLevel;
    }
    public void setYearLevel(String yearLevel){
        this.yearLevel = yearLevel;
    }
    public String getProgram (){
        return program;
    }
    public void setProgram (String program){
        this.program = program;
    }
    public String getPassword (){
        return password;
    }
    public void setPassword (String password){
        this.password = password;
    }
}
