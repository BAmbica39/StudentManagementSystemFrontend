// src/pages/EditStudent.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import studentService from '../services/studentService';
import '../styles/StudentForm.css';

const EditStudent = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    dob: '',
    gender: '',
    phone: '',
    address: '',
    contact: '',
    userId: ''
  });

  const navigate = useNavigate();

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const res = await studentService.getAllStudents();
        const student = res.data.find((s) => s.id === parseInt(id));
        if (student) setFormData(student);
        else alert('Student not found');
      } catch (err) {
        alert('Failed to fetch student data');
      }
    };

    fetchStudent();
  }, [id]);

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await studentService.updateStudent(id, formData);
      alert('Student updated successfully!');
      navigate('/students');
    } catch (err) {
      alert('Failed to update student');
    }
  };

  return (
    <div className="form-container">
      <h2>Edit Student</h2>
      <form onSubmit={handleSubmit} className="form-grid">
        <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
        <input type="date" name="dob" value={formData.dob} onChange={handleChange} required />
        <input type="text" name="gender" placeholder="Gender" value={formData.gender} onChange={handleChange} />
        <input type="text" name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} />
        <input type="text" name="address" placeholder="Address" value={formData.address} onChange={handleChange} />
        <input type="text" name="contact" placeholder="Contact" value={formData.contact} onChange={handleChange} />
        <input type="number" name="userId" placeholder="User ID" value={formData.userId} onChange={handleChange} />
        <button type="submit">Update Student</button>
      </form>
    </div>
  );
};

export default EditStudent;