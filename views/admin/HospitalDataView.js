// View: HospitalDataView
// Tela de Dados do Hospital

import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

const HospitalDataView = () => {
  const [formData, setFormData] = useState({
    hospitalName: 'Hospital Nossa Senhora da Paz',
    responsible: 'Sr. Claudio Souza',
    phone: '933257841',
    nif: '123456789-10',
    address: 'Rua Linda das Flores, n 876',
  });

  const handleSave = () => {
    console.log('Dados do hospital salvos:', formData);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Hospital</Text>
          <Text style={styles.cardSubtitle}>Visualize e edite os seus dados pessoais</Text>

          {/* Hospital Icon */}
          <View style={styles.iconContainer}>
            <View style={styles.hospitalIcon}>
              <Text style={styles.iconText}>🏥</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.changePhotoButton}>
            <Text style={styles.changePhotoText}>Alterar Foto</Text>
          </TouchableOpacity>

          {/* Form Fields */}
          <View style={styles.form}>
            <View style={styles.field}>
              <Text style={styles.label}>Nome do Hospital</Text>
              <TextInput
                style={styles.input}
                value={formData.hospitalName}
                onChangeText={(text) => setFormData({ ...formData, hospitalName: text })}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Responsável</Text>
              <TextInput
                style={styles.input}
                value={formData.responsible}
                onChangeText={(text) => setFormData({ ...formData, responsible: text })}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Telemóvel</Text>
              <TextInput
                style={styles.input}
                value={formData.phone}
                onChangeText={(text) => setFormData({ ...formData, phone: text })}
                keyboardType="phone-pad"
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>NIF</Text>
              <TextInput
                style={styles.input}
                value={formData.nif}
                onChangeText={(text) => setFormData({ ...formData, nif: text })}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Endereço</Text>
              <TextInput
                style={styles.input}
                value={formData.address}
                onChangeText={(text) => setFormData({ ...formData, address: text })}
              />
            </View>
          </View>

          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Gravar Informações</Text>
          </TouchableOpacity>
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
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 5,
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: 15,
  },
  hospitalIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#1976d2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: {
    fontSize: 50,
  },
  changePhotoButton: {
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  changePhotoText: {
    fontSize: 14,
    color: '#000',
  },
  form: {
    marginBottom: 20,
  },
  field: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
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
  saveButton: {
    backgroundColor: '#000',
    borderRadius: 8,
    paddingVertical: 15,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default HospitalDataView;



