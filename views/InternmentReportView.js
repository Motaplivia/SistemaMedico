// View: InternmentReportView
// Tela de Relatório de Internamento

import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

const InternmentReportView = ({ reportController }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedService, setSelectedService] = useState('todos');
  const [selectedStatus, setSelectedStatus] = useState('ativos');
  const [reports, setReports] = useState([]);
  const [selectedReport, setSelectedReport] = useState(null);

  useEffect(() => {
    loadReports();
  }, [searchQuery, selectedService, selectedStatus]);

  const loadReports = () => {
    const filteredReports = reportController.searchReports(
      searchQuery,
      selectedService,
      selectedStatus
    );
    setReports(filteredReports);
    if (filteredReports.length > 0) {
      setSelectedReport(filteredReports[0]);
    }
  };

  const services = ['todos', 'Cardiologia', 'Neurologia', 'Pediatria', 'Ortopedia'];
  const statuses = ['todos', 'ativos', 'inativos'];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Relatórios de Internamento</Text>
        <Text style={styles.subtitle}>Visualize e gerencie os relatórios de internamento</Text>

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

        {/* Patient Report Card */}
        {selectedReport && (
          <View style={styles.reportCard}>
            <View style={styles.reportHeader}>
              <View>
                <Text style={styles.patientName}>{selectedReport.patientName}</Text>
                <Text style={styles.patientId}>ID: {selectedReport.id || selectedReport.patientId}</Text>
              </View>
              <View style={styles.statusBadge}>
                <Text style={styles.statusText}>Ativo</Text>
              </View>
            </View>

            <View style={styles.reportDetails}>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Diagnóstico</Text>
                <Text style={styles.detailValue}>{selectedReport.diagnosis}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Serviço</Text>
                <Text style={styles.detailValue}>{selectedReport.service}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Localização</Text>
                <Text style={styles.detailValue}>{selectedReport.location}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Dias de Internamento</Text>
                <Text style={styles.detailValue}>{selectedReport.daysOfHospitalization} dias</Text>
              </View>
            </View>

            {/* Averages */}
            <View style={styles.averagesContainer}>
              <Text style={styles.averagesLabel}>Médias:</Text>
              <View style={styles.averagesRow}>
                <Text style={styles.averageItem}>Temp: {selectedReport.averages.temperature}°C</Text>
                <Text style={styles.averageItem}>FC: {selectedReport.averages.heartRate} bpm</Text>
                <Text style={styles.averageItem}>SpO2: {selectedReport.averages.spO2}%</Text>
              </View>
            </View>

            {/* Action Buttons */}
            <View style={styles.actions}>
              <TouchableOpacity style={styles.primaryButton}>
                <Text style={styles.primaryButtonText}>Ver Relatório</Text>
              </TouchableOpacity>
              <View style={styles.secondaryActions}>
                <TouchableOpacity style={styles.secondaryButton}>
                  <Text style={styles.secondaryButtonText}>Baixar</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.secondaryButton}>
                  <Text style={styles.secondaryButtonText}>Imprimir</Text>
                </TouchableOpacity>
              </View>
            </View>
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
    backgroundColor: '#f5f5f5',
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
  reportCard: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  reportHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  patientName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },
  patientId: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  statusBadge: {
    backgroundColor: '#000',
    borderRadius: 6,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  reportDetails: {
    marginBottom: 15,
  },
  detailRow: {
    marginBottom: 10,
  },
  detailLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 16,
    color: '#000',
    fontWeight: '500',
  },
  averagesContainer: {
    backgroundColor: '#e0e0e0',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
  },
  averagesLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
  },
  averagesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  averageItem: {
    fontSize: 14,
    color: '#000',
    marginRight: 15,
  },
  actions: {
    marginTop: 10,
  },
  primaryButton: {
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginBottom: 10,
    backgroundColor: 'transparent',
  },
  primaryButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryActions: {
    flexDirection: 'row',
    gap: 10,
  },
  secondaryButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  secondaryButtonText: {
    color: '#000',
    fontSize: 14,
    fontWeight: '500',
  },
});

export default InternmentReportView;

