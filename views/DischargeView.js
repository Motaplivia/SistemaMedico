// View: DischargeView
// Tela de Dar Alta

import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

const DischargeView = ({ dischargeController, patientController, onDischarge }) => {
  const [selectedPatientId, setSelectedPatientId] = useState(null);
  const [dischargeNote, setDischargeNote] = useState('');
  const [patientData, setPatientData] = useState(null);

  useEffect(() => {
    if (selectedPatientId) {
      const data = dischargeController.getPatientDischargeData(selectedPatientId);
      setPatientData(data);
    }
  }, [selectedPatientId]);

  const handleSubmit = () => {
    if (onDischarge && selectedPatientId) {
      onDischarge({
        patientId: selectedPatientId,
        dischargeNote,
        ...patientData,
      });
    }
  };

  const patients = patientController?.getAllPatients() || [];
  const selectedPatient = patients.find((p) => p.id === selectedPatientId);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Dar alta a Paciente</Text>
        <Text style={styles.subtitle}>
          Avalie os critérios e processe a alta do paciente
        </Text>

        <View style={styles.form}>
          <View style={styles.field}>
            <Text style={styles.label}>Selecionar Paciente</Text>
            <View style={styles.selectContainer}>
              <Text style={[styles.selectText, selectedPatientId && styles.selectTextActive]}>
                {selectedPatient
                  ? `${selectedPatient.name} - ${selectedPatient.location}`
                  : 'Selecione o paciente'}
              </Text>
              <Text style={styles.chevron}>▼</Text>
            </View>
          </View>

          {patientData && (
            <>
              <View style={styles.summary}>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Dias de Internamento</Text>
                  <Text style={styles.summaryValue}>{patientData.daysOfInternment} dias</Text>
                </View>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Localização</Text>
                  <Text style={styles.summaryValue}>{patientData.location}</Text>
                </View>
              </View>

              <View style={styles.parameters}>
                <Text style={styles.parametersTitle}>Parâmetros dos Últimos 3 Dias</Text>
                <View style={styles.parameterRow}>
                  <View style={styles.parameterBox}>
                    <Text style={styles.parameterLabel}>Dias com febre (&gt;38°C)</Text>
                    <Text style={styles.parameterValue}>{patientData.daysWithFever} dias</Text>
                  </View>
                  <View style={styles.parameterBox}>
                    <Text style={styles.parameterLabel}>Dias com saturação baixa (&lt;88%)</Text>
                    <Text style={styles.parameterValue}>
                      {patientData.daysWithLowSaturation} dias
                    </Text>
                  </View>
                </View>
              </View>
            </>
          )}

          <View style={styles.field}>
            <Text style={styles.label}>Nota de Alta</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Escreva as indicações de tratamento em casa e recomendações ..."
              value={dischargeNote}
              onChangeText={setDischargeNote}
              multiline
              numberOfLines={6}
            />
          </View>
        </View>

        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>Processar Alta</Text>
        </TouchableOpacity>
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
    marginBottom: 25,
  },
  form: {
    marginBottom: 20,
  },
  field: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: '#000',
    marginBottom: 8,
    fontWeight: '500',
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
  textArea: {
    minHeight: 120,
    textAlignVertical: 'top',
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
    color: '#999',
    flex: 1,
  },
  selectTextActive: {
    color: '#000',
  },
  chevron: {
    fontSize: 12,
    color: '#666',
  },
  summary: {
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 15,
    marginBottom: 20,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#666',
  },
  summaryValue: {
    fontSize: 14,
    color: '#000',
    fontWeight: '500',
  },
  parameters: {
    marginBottom: 20,
  },
  parametersTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 15,
  },
  parameterRow: {
    flexDirection: 'row',
    gap: 10,
  },
  parameterBox: {
    flex: 1,
    backgroundColor: '#e0e0e0',
    borderRadius: 8,
    padding: 12,
  },
  parameterLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 5,
  },
  parameterValue: {
    fontSize: 16,
    color: '#000',
    fontWeight: '600',
  },
  submitButton: {
    backgroundColor: '#000',
    borderRadius: 8,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 10,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default DischargeView;

