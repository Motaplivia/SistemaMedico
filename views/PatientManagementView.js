// View: PatientManagementView
// Tela de Gestão de Pacientes

import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

const PatientManagementView = ({ patientController, onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedService, setSelectedService] = useState('todos');
  const [selectedStatus, setSelectedStatus] = useState('ativos');
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    loadPatients();
  }, [searchQuery, selectedService, selectedStatus]);

  const loadPatients = () => {
    let filtered = patientController.getAllPatients();

    if (searchQuery) {
      filtered = patientController.searchPatients(searchQuery);
    }

    if (selectedService !== 'todos') {
      filtered = patientController.filterByService(selectedService);
    }

    if (selectedStatus !== 'todos') {
      filtered = patientController.filterByStatus(selectedStatus);
    }

    setPatients(filtered);
  };

  const services = ['todos', 'Cardiologia', 'Neurologia', 'Pediatria', 'Ortopedia', 'Pneumologia', 'Endocrinologia'];
  const statuses = ['todos', 'ativos', 'inativos'];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Gestão de Pacientes</Text>
        <Text style={styles.subtitle}>
          Visualize e gerencie todos os pacientes do sistema
        </Text>

        {/* Filters */}
        <View style={styles.filters}>
          <View style={styles.filterField}>
            <Text style={styles.filterLabel}>Pesquisar paciente</Text>
            <TextInput
              style={styles.input}
              placeholder="Nome ou ID do Paciente"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>

          <View style={styles.filterRow}>
            <View style={[styles.filterField, { flex: 1, marginRight: 10 }]}>
              <Text style={styles.filterLabel}>Serviço</Text>
              <View style={styles.selectContainer}>
                <Text style={styles.selectText}>
                  {selectedService === 'todos' ? 'Todos os Serviços' : selectedService}
                </Text>
                <Text style={styles.chevron}>▼</Text>
              </View>
            </View>

            <View style={[styles.filterField, { flex: 1 }]}>
              <Text style={styles.filterLabel}>Estado</Text>
              <View style={styles.selectContainer}>
                <Text style={styles.selectText}>
                  {selectedStatus === 'todos' ? 'Todos' : selectedStatus.charAt(0).toUpperCase() + selectedStatus.slice(1)}
                </Text>
                <Text style={styles.chevron}>▼</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Patients List */}
        {patients.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>Nenhum paciente encontrado</Text>
          </View>
        ) : (
          <View style={styles.patientsList}>
            {patients.map((patient) => (
              <View key={patient.id} style={styles.patientCard}>
                <View style={styles.patientHeader}>
                  <View style={styles.patientInfo}>
                    <Text style={styles.patientName}>{patient.name}</Text>
                    <Text style={styles.patientId}>ID: {patient.id} | {patient.userNumber}</Text>
                  </View>
                  <View style={[styles.statusBadge, patient.status === 'ativo' ? styles.statusActive : styles.statusInactive]}>
                    <Text style={styles.statusText}>
                      {patient.status === 'ativo' ? 'Ativo' : 'Inativo'}
                    </Text>
                  </View>
                </View>

                <View style={styles.patientDetails}>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Diagnóstico</Text>
                    <Text style={styles.detailValue}>{patient.diagnosis}</Text>
                  </View>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Serviço</Text>
                    <Text style={styles.detailValue}>{patient.service}</Text>
                  </View>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Localização</Text>
                    <Text style={styles.detailValue}>{patient.location}</Text>
                  </View>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Dias de Internamento</Text>
                    <Text style={styles.detailValue}>{patient.daysOfHospitalization} dias</Text>
                  </View>
                </View>

                <View style={styles.actionButtons}>
                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => onNavigate && onNavigate('diario-paciente')}
                  >
                    <Text style={styles.actionButtonText}>Ver Diário</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => onNavigate && onNavigate('relatorio-internamento')}
                  >
                    <Text style={styles.actionButtonText}>Ver Relatório</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4ff',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    margin: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
  filters: {
    marginBottom: 20,
  },
  filterField: {
    marginBottom: 15,
  },
  filterLabel: {
    fontSize: 14,
    color: '#000',
    marginBottom: 8,
    fontWeight: '500',
  },
  filterRow: {
    flexDirection: 'row',
  },
  input: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#000',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  selectContainer: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  selectText: {
    fontSize: 16,
    color: '#000',
  },
  chevron: {
    fontSize: 12,
    color: '#666',
  },
  patientsList: {
    gap: 15,
  },
  patientCard: {
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  patientHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  patientInfo: {
    flex: 1,
  },
  patientName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
  },
  patientId: {
    fontSize: 14,
    color: '#666',
  },
  statusBadge: {
    borderRadius: 6,
    paddingVertical: 4,
    paddingHorizontal: 10,
    marginLeft: 10,
  },
  statusActive: {
    backgroundColor: '#4caf50',
  },
  statusInactive: {
    backgroundColor: '#9e9e9e',
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  patientDetails: {
    marginBottom: 15,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  detailLabel: {
    fontSize: 14,
    color: '#666',
    flex: 1,
  },
  detailValue: {
    fontSize: 14,
    color: '#000',
    fontWeight: '500',
    flex: 1,
    textAlign: 'right',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10,
  },
  actionButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  actionButtonText: {
    color: '#000',
    fontSize: 14,
    fontWeight: '500',
  },
  emptyState: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
});

export default PatientManagementView;

