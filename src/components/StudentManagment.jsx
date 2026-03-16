import React,{useState} from "react";
import "./StudentManager.css";
function StudentManager(){
const initialStudents=[
{id:2400031000,name:"Rahul",course:"CSE"},
{id:2400031001,name:"Sneha",course:"AI&DS"},
{id:2400031002,name:"Arjun",course:"IT"},
{id:2400031003,name:"Priya",course:"CS"},
{id:2400031004,name:"Kiran",course:"CSE"}
];
const [students,setStudents]=useState(initialStudents);
const [newStudent,setNewStudent]=useState({
id:"",
name:"",
course:""
});
const handleChange=(e)=>{
const {name,value}=e.target;
setNewStudent({...newStudent,[name]:value});
};
const addStudent=()=>{
setStudents([...students,newStudent]);
setNewStudent({id:"",name:"",course:""});
};
const deleteStudent=(id)=>{
const updated=students.filter((student)=>student.id!==id);
setStudents(updated);
};
return(
{students.length===0?(
export default StudentManager;
