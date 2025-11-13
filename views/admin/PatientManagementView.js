// View: PatientManagementView
// Tela de Gestão de Pacientes (Admin)

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

const PatientManagementView = () => {
  const patients = [
    { id: 1, name: 'Sr. Erick Silva', status: 'Internado', statusColor: '#4caf50', initials: 'ES' },
    { id: 2, name: 'Sra. Silvana Vieira', status: 'Intermanda', statusColor: '#4caf50', initials: 'SV' },
    { id: 3, name: 'Sr Bryan Vilela', status: 'Em Alta', statusColor: '#d32f2f', initials: 'BV' },
    { id: 4, name: 'Sr. Flavio Candido', status: 'Internado', statusColor: '#4caf50', initials: 'FC' },
    { id: 5, name: 'Sr MarcosPires', status: 'Em Alta', statusColor: '#d32f2f', initials: 'MP' },
    { id: 6, name: 'Sra Sarah Gomes', status: 'Internado', statusColor: '#4caf50', initials: 'SG' },
    { id: 7, name: 'Sra Manuela Souza', status: 'Em Alta', statusColor: '#d32f2f', initials: 'MS' },
    { id: 8, name: 'Sra Livia Santos', status: 'Internado', statusColor: '#4caf50', initials: 'LS' },
    { id: 9, name: 'Sr Breno Peres', status: 'Em Alta', statusColor: '#d32f2f', initials: 'BP' },
    { id: 10, name: 'Sra. Helena Pinto', status: 'Internado', statusColor: '#4caf50', initials: 'HP' },
    { id: 11, name: 'Sra Sara Gonçalves', status: 'Em Alta', statusColor: '#d32f2f', initials: 'SG' },
    { id: 12, name: 'Sr. Rodrigo Garça', status: 'Internado', statusColor: '#4caf50', initials: 'RG' },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.headerSection}>
          <Text style={styles.sectionTitle}>Pacientes</Text>
          <Text style={styles.sectionSubtitle}>Gestão de Pacientes</Text>
        </View>

        <View style={styles.grid}>
          {patients.map((patient) => (
            <View key={patient.id} style={styles.card}>
              <View style={styles.cardContent}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{patient.initials}</Text>
                </View>
                <View style={styles.patientInfo}>
                  <Text style={styles.patientName}>{patient.name}</Text>
                  <Text style={styles.historyLabel}>Histórico</Text>
                  <Text style={[styles.patientStatus, { color: patient.statusColor }]}>
                    {patient.status}
                  </Text>
                  <TouchableOpacity>
                    <Text style={styles.editButton}>Editar</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </View>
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
  patientInfo: {
    flex: 1,
  },
  patientName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  historyLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  patientStatus: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  editButton: {
    fontSize: 14,
    color: '#000',
    fontWeight: '500',
  },
});

export default PatientManagementView;



