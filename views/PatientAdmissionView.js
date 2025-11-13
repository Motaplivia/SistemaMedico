// View: PatientAdmissionView
// Tela de Entrada de Paciente

import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

const PatientAdmissionView = ({ patientController, onAdmit }) => {
  const [formData, setFormData] = useState({
    userNumber: '',
    service: '',
    ward: '933257841',
    bed: '933257841',
    diagnosis: '',
    observations: '',
  });

  const handleSubmit = () => {
    if (onAdmit) {
      onAdmit(formData);
    }
  };

  const services = ['Cardiologia', 'Neurologia', 'Pediatria', 'Ortopedia'];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Dar entrada de Paciente</Text>
        <Text style={styles.subtitle}>
          Registre a entrada de um novo paciente em internamento
        </Text>

        <View style={styles.form}>
          <View style={styles.field}>
            <Text style={styles.label}>Numero de Utente *</Text>
            <TextInput
              style={styles.input}
              placeholder="PT000000"
              value={formData.userNumber}
              onChangeText={(text) => setFormData({ ...formData, userNumber: text })}
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Serviço *</Text>
            <View style={styles.selectContainer}>
              <Text style={[styles.selectText, formData.service && styles.selectTextActive]}>
                {formData.service || 'Selecione o Serviço'}
              </Text>
              <Text style={styles.chevron}>▼</Text>
            </View>
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Enfermaria *</Text>
            <TextInput
              style={styles.input}
              value={formData.ward}
              onChangeText={(text) => setFormData({ ...formData, ward: text })}
              keyboardType="numeric"
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Cama *</Text>
            <TextInput
              style={styles.input}
              value={formData.bed}
              onChangeText={(text) => setFormData({ ...formData, bed: text })}
              keyboardType="numeric"
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Diagnóstico *</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Digite o diagnóstico"
              value={formData.diagnosis}
              onChangeText={(text) => setFormData({ ...formData, diagnosis: text })}
              multiline
              numberOfLines={4}
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Observações *</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Digite as observações"
              value={formData.observations}
              onChangeText={(text) => setFormData({ ...formData, observations: text })}
              multiline
              numberOfLines={4}
            />
          </View>
        </View>

        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>Dar Entrada</Text>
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
    minHeight: 100,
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
  },
  selectTextActive: {
    color: '#000',
  },
  chevron: {
    fontSize: 12,
    color: '#666',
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

export default PatientAdmissionView;

