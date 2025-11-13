// View: PatientHomeView
// Tela inicial (home) do paciente

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

const PatientHomeView = ({ patient, onNavigate }) => {
  const patientName = patient?.name || 'Maria de Fatima';
  const patientId = patient?.userNumber || patient?.id?.toString() || '4369325233';
  const initials = patient?.initials || (patient?.name ? patient.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() : 'MF');

  return (
    <ScrollView style={styles.container}>
      {/* Patient Profile Card */}
      <View style={styles.profileCard}>
        <View style={styles.profileImageContainer}>
          <View style={styles.profileImage}>
            <Text style={styles.profileImageText}>{initials}</Text>
          </View>
        </View>
        <View style={styles.profileInfo}>
          <Text style={styles.patientName}>{patientName}</Text>
          <Text style={styles.patientId}>{patientId}</Text>
        </View>
      </View>

      {/* Quick Access Cards */}
      <View style={styles.quickAccessContainer}>
        <TouchableOpacity
          style={styles.quickAccessCard}
          onPress={() => onNavigate && onNavigate('patient-allergies')}
        >
          <Text style={styles.quickAccessText}>Alergia</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.quickAccessCard}
          onPress={() => onNavigate && onNavigate('patient-vaccines')}
        >
          <Text style={styles.quickAccessText}>Vacinas</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.quickAccessCard}
          onPress={() => onNavigate && onNavigate('patient-screenings')}
        >
          <Text style={styles.quickAccessText}>Rastreios</Text>
        </TouchableOpacity>
      </View>

      {/* Navigation Buttons */}
      <View style={styles.navigationContainer}>
        <TouchableOpacity
          style={styles.navButton}
          onPress={() => onNavigate && onNavigate('patient-history')}
        >
          <Text style={styles.navButtonText}>Histórico de Internamento</Text>
          <Text style={styles.navButtonIcon}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navButton}
          onPress={() => onNavigate && onNavigate('patient-exams')}
        >
          <Text style={styles.navButtonText}>Exames</Text>
          <Text style={styles.navButtonIcon}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navButton}
          onPress={() => onNavigate && onNavigate('patient-prescriptions')}
        >
          <Text style={styles.navButtonText}>Recitas / Medicamentos</Text>
          <Text style={styles.navButtonIcon}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navButton}
          onPress={() => onNavigate && onNavigate('patient-messages')}
        >
          <Text style={styles.navButtonText}>Mensagem</Text>
          <Text style={styles.navButtonIcon}>›</Text>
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
  profileCard: {
    backgroundColor: '#4caf50',
    borderRadius: 16,
    padding: 20,
    margin: 20,
    marginBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  profileImageContainer: {
    marginRight: 20,
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileImageText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#4caf50',
  },
  profileInfo: {
    flex: 1,
  },
  patientName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  patientId: {
    fontSize: 16,
    color: '#fff',
  },
  quickAccessContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 10,
  },
  quickAccessCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 100,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  quickAccessText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    textAlign: 'center',
  },
  navigationContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  navButton: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 18,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  navButtonText: {
    fontSize: 16,
    color: '#000',
    fontWeight: '500',
  },
  navButtonIcon: {
    fontSize: 24,
    color: '#000',
    fontWeight: 'bold',
  },
});

export default PatientHomeView;



