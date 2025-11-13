// View: DoctorManagementView
// Tela de Gestão de Médicos

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import DoctorFormView from './DoctorFormView';

const DoctorManagementView = ({ onNavigate }) => {
  const [showForm, setShowForm] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState(null);

  const doctors = [
    { id: 1, name: 'Dr Marcos Souza', specialty: 'Cardiologia', status: 'Ativo', initials: 'MS' },
    { id: 2, name: 'Dra Suzana Mende', specialty: 'Radiologia', status: 'Ativo', initials: 'SM' },
    { id: 3, name: 'Dr Marcos Souza', specialty: 'Cardiologia', status: 'Ativo', initials: 'MS' },
    { id: 4, name: 'Dr Marcos Souza', specialty: 'Cardiologia', status: 'Ativo', initials: 'MS' },
    { id: 5, name: 'Dr Marcos Souza', specialty: 'Cardiologia', status: 'Ativo', initials: 'MS' },
    { id: 6, name: 'Dr Marcos Souza', specialty: 'Cardiologia', status: 'Inativo', initials: 'MS' },
    { id: 7, name: 'Dr Marcos Souza', specialty: 'Cardiologia', status: 'Inativo', initials: 'MS' },
    { id: 8, name: 'Dr Marcos Souza', specialty: 'Cardiologia', status: 'Inativo', initials: 'MS' },
  ];

  const handleEdit = (doctor) => {
    setEditingDoctor(doctor);
    setShowForm(true);
  };

  const handleNewDoctor = () => {
    setEditingDoctor(null);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingDoctor(null);
  };

  if (showForm) {
    return (
      <DoctorFormView
        doctor={editingDoctor}
        onClose={handleCloseForm}
        onSave={(doctorData) => {
          console.log('Médico salvo:', doctorData);
          handleCloseForm();
        }}
      />
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.headerSection}>
          <Text style={styles.sectionTitle}>Medicos</Text>
          <Text style={styles.sectionSubtitle}>Gestão de Médicos</Text>
        </View>

        <View style={styles.grid}>
          {doctors.map((doctor) => (
            <View key={doctor.id} style={styles.card}>
              <View style={styles.cardContent}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{doctor.initials}</Text>
                </View>
                <View style={styles.doctorInfo}>
                  <Text style={styles.doctorName}>{doctor.name}</Text>
                  <Text style={styles.doctorSpecialty}>{doctor.specialty}</Text>
                  <Text
                    style={[
                      styles.doctorStatus,
                      doctor.status === 'Ativo' ? styles.statusActive : styles.statusInactive,
                    ]}
                  >
                    {doctor.status}
                  </Text>
                  <TouchableOpacity onPress={() => handleEdit(doctor)}>
                    <Text style={styles.editButton}>Editar</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.newButton} onPress={handleNewDoctor}>
          <Text style={styles.newButtonText}>Novo Médico</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 20,
  },
  headerSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 5,
  },
  sectionSubtitle: {
    fontSize: 16,
    color: '#666',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  card: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  doctorInfo: {
    flex: 1,
  },
  doctorName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  doctorSpecialty: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  doctorStatus: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  statusActive: {
    color: '#4caf50',
  },
  statusInactive: {
    color: '#d32f2f',
  },
  editButton: {
    fontSize: 14,
    color: '#000',
    fontWeight: '500',
  },
  newButton: {
    backgroundColor: '#000',
    borderRadius: 8,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 10,
  },
  newButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default DoctorManagementView;



