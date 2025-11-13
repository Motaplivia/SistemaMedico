// View: PatientDiaryView
// Tela de Diário do Paciente

import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

const PatientDiaryView = ({ diaryController, patientController, onSave }) => {
  const [formData, setFormData] = useState({
    patientId: null,
    temperature: '',
    heartRate: '',
    systolicBP: '',
    diastolicBP: '',
    spO2: '',
    bowelMovement: '',
    urinaryOutput: '',
    diagnosis: '',
    observations: '',
  });

  const handleSubmit = () => {
    if (onSave) {
      onSave(formData);
    }
  };

  const patients = patientController?.getAllPatients() || [];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Registrar Diário do Paciente</Text>
        <Text style={styles.subtitle}>
          Registre os sinais vitais e ocorrências diárias
        </Text>

        <View style={styles.form}>
          <View style={styles.field}>
            <Text style={styles.label}>Paciente</Text>
            <View style={styles.selectContainer}>
              <Text style={[styles.selectText, formData.patientId && styles.selectTextActive]}>
                {formData.patientId
                  ? patients.find((p) => p.id === formData.patientId)?.name
                  : 'Selecione o paciente'}
              </Text>
              <Text style={styles.chevron}>▼</Text>
            </View>
          </View>

          <View style={styles.row}>
            <View style={[styles.field, { flex: 1, marginRight: 10 }]}>
              <Text style={styles.label}>Temperatura (°C)</Text>
              <TextInput
                style={styles.input}
                placeholder="36.5"
                value={formData.temperature}
                onChangeText={(text) => setFormData({ ...formData, temperature: text })}
                keyboardType="decimal-pad"
              />
            </View>

            <View style={[styles.field, { flex: 1 }]}>
              <Text style={styles.label}>Freq.Cardíaca (bpm)</Text>
              <TextInput
                style={styles.input}
                placeholder="70"
                value={formData.heartRate}
                onChangeText={(text) => setFormData({ ...formData, heartRate: text })}
                keyboardType="numeric"
              />
            </View>
          </View>

          <View style={styles.row}>
            <View style={[styles.field, { flex: 1, marginRight: 10 }]}>
              <Text style={styles.label}>Tensão Sistólica (mmHg)</Text>
              <TextInput
                style={styles.input}
                placeholder="120"
                value={formData.systolicBP}
                onChangeText={(text) => setFormData({ ...formData, systolicBP: text })}
                keyboardType="numeric"
              />
            </View>

            <View style={[styles.field, { flex: 1 }]}>
              <Text style={styles.label}>Tensão Diastólica (mmHg)</Text>
              <TextInput
                style={styles.input}
                placeholder="80"
                value={formData.diastolicBP}
                onChangeText={(text) => setFormData({ ...formData, diastolicBP: text })}
                keyboardType="numeric"
              />
            </View>
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Saturação de Oxigênio (%)</Text>
            <TextInput
              style={styles.input}
              placeholder="97"
              value={formData.spO2}
              onChangeText={(text) => setFormData({ ...formData, spO2: text })}
              keyboardType="numeric"
            />
          </View>

          <View style={styles.row}>
            <View style={[styles.field, { flex: 1, marginRight: 10 }]}>
              <Text style={styles.label}>Eliminação Intestinal</Text>
              <TextInput
                style={styles.input}
                placeholder="Normal"
                value={formData.bowelMovement}
                onChangeText={(text) => setFormData({ ...formData, bowelMovement: text })}
              />
            </View>

            <View style={[styles.field, { flex: 1 }]}>
              <Text style={styles.label}>Eliminação Urinária</Text>
              <TextInput
                style={styles.input}
                placeholder="Normal"
                value={formData.urinaryOutput}
                onChangeText={(text) => setFormData({ ...formData, urinaryOutput: text })}
              />
            </View>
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
          <Text style={styles.submitButtonText}>Guardar Diário</Text>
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
  row: {
    flexDirection: 'row',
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

export default PatientDiaryView;

