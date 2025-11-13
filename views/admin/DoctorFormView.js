// View: DoctorFormView
// Formulário para adicionar/editar médico

import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

const DoctorFormView = ({ doctor, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    specialty: '',
    orderNumber: '',
    status: 'Ativo',
  });

  useEffect(() => {
    if (doctor) {
      setFormData({
        fullName: doctor.name || '',
        email: doctor.email || '',
        phone: doctor.phone || '',
        specialty: doctor.specialty || '',
        orderNumber: doctor.orderNumber || '',
        status: doctor.status || 'Ativo',
      });
    } else {
      // Dados padrão para novo médico
      setFormData({
        fullName: 'Dra. Carla Junior',
        email: 'carla.junior8@gmail.com',
        phone: '933257841',
        specialty: 'Radiologista',
        orderNumber: '0M01002',
        status: 'Ativo',
      });
    }
  }, [doctor]);

  const getInitials = (name) => {
    if (!name) return 'CJ';
    const names = name.split(' ');
    if (names.length >= 2) {
      return (names[0][0] + names[names.length - 1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  const handleSave = () => {
    if (onSave) {
      onSave(formData);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Novo Médico</Text>
          <Text style={styles.cardSubtitle}>Adicione os dados do novo Médico</Text>

          {/* Profile Picture Section */}
          <View style={styles.iconContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{getInitials(formData.fullName)}</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.addPhotoButton}>
            <Text style={styles.addPhotoText}>Adicionar Foto</Text>
          </TouchableOpacity>

          {/* Personal Information */}
          <View style={styles.section}>
            <View style={styles.field}>
              <Text style={styles.label}>Nome Completo</Text>
              <TextInput
                style={styles.input}
                value={formData.fullName}
                onChangeText={(text) => setFormData({ ...formData, fullName: text })}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Email</Text>
              <TextInput
                style={styles.input}
                value={formData.email}
                onChangeText={(text) => setFormData({ ...formData, email: text })}
                keyboardType="email-address"
                autoCapitalize="none"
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
          </View>

          {/* Professional Information */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Informação Profissional</Text>

            <View style={styles.field}>
              <Text style={styles.label}>Especialidade</Text>
              <TextInput
                style={styles.input}
                value={formData.specialty}
                onChangeText={(text) => setFormData({ ...formData, specialty: text })}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Numero de Ordem</Text>
              <TextInput
                style={styles.input}
                value={formData.orderNumber}
                onChangeText={(text) => setFormData({ ...formData, orderNumber: text })}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Estado</Text>
              <TextInput
                style={styles.input}
                value={formData.status}
                onChangeText={(text) => setFormData({ ...formData, status: text })}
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
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000',
  },
  addPhotoButton: {
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  addPhotoText: {
    fontSize: 14,
    color: '#000',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 15,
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
    marginTop: 10,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default DoctorFormView;



