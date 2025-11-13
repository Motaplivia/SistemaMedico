// View: WardManagementView
// Tela de Gestão de Enfermarias e Camas

import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

const WardManagementView = () => {
  const [formData, setFormData] = useState({
    wardName: 'Enfermaria H',
    service: 'Emergencia',
    bedCount: '16',
  });

  const wards = [
    {
      id: 1,
      name: 'Enfermaria A',
      specialty: 'Cardiologia',
      totalBeds: 20,
      occupiedBeds: 15,
      status: 'Ativa',
    },
    {
      id: 2,
      name: 'Enfermaria B',
      specialty: 'Neurologia',
      totalBeds: 30,
      occupiedBeds: 24,
      status: 'Ativa',
    },
  ];

  const handleAddWard = () => {
    console.log('Enfermaria adicionada:', formData);
    // Reset form
    setFormData({
      wardName: '',
      service: '',
      bedCount: '',
    });
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        {/* Add New Ward Section */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Adicionar nova Enfermaria</Text>
          <Text style={styles.cardSubtitle}>adicione os dados da nova enfermaria</Text>

          <View style={styles.form}>
            <View style={styles.field}>
              <Text style={styles.label}>Nome da Enfermaria</Text>
              <TextInput
                style={styles.input}
                value={formData.wardName}
                onChangeText={(text) => setFormData({ ...formData, wardName: text })}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Serviço</Text>
              <TextInput
                style={styles.input}
                value={formData.service}
                onChangeText={(text) => setFormData({ ...formData, service: text })}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Numero de camas</Text>
              <TextInput
                style={styles.input}
                value={formData.bedCount}
                onChangeText={(text) => setFormData({ ...formData, bedCount: text })}
                keyboardType="numeric"
              />
            </View>
          </View>

          <TouchableOpacity style={styles.addButton} onPress={handleAddWard}>
            <Text style={styles.addButtonText}>Adicionar Enfermaria</Text>
          </TouchableOpacity>
        </View>

        {/* Existing Wards Section */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Enfermarias Existentes</Text>
          <Text style={styles.cardSubtitle}>Gerir enfermarias e camas do hospital</Text>

          {wards.map((ward) => (
            <View key={ward.id} style={styles.wardCard}>
              <View style={styles.wardHeader}>
                <View style={styles.wardInfo}>
                  <Text style={styles.wardName}>{ward.name}</Text>
                  <Text style={styles.wardSpecialty}>{ward.specialty}</Text>
                </View>
                <View style={styles.wardStatus}>
                  <Text style={styles.statusText}>{ward.status}</Text>
                  <Text style={styles.bedInfo}>
                    {ward.occupiedBeds}/{ward.totalBeds} ocupadas
                  </Text>
                </View>
              </View>

              <View style={styles.bedCountContainer}>
                <Text style={styles.bedIcon}>🛏️</Text>
                <Text style={styles.bedCountText}>Total de camas: {ward.totalBeds}</Text>
              </View>

              <View style={styles.wardActions}>
                <TouchableOpacity style={styles.editWardButton}>
                  <Text style={styles.editWardText}>Editar</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.removeWardButton}>
                  <Text style={styles.removeWardText}>Remover</Text>
                </TouchableOpacity>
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
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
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
  addButton: {
    backgroundColor: '#000',
    borderRadius: 8,
    paddingVertical: 15,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  wardCard: {
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
  },
  wardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  wardInfo: {
    flex: 1,
  },
  wardName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
  },
  wardSpecialty: {
    fontSize: 14,
    color: '#666',
  },
  wardStatus: {
    alignItems: 'flex-end',
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4caf50',
    marginBottom: 4,
  },
  bedInfo: {
    fontSize: 12,
    color: '#666',
  },
  bedCountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  bedIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  bedCountText: {
    fontSize: 14,
    color: '#000',
  },
  wardActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  editWardButton: {
    flex: 1,
    backgroundColor: '#000',
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
  },
  editWardText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  removeWardButton: {
    flex: 1,
    backgroundColor: '#d32f2f',
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
  },
  removeWardText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default WardManagementView;



