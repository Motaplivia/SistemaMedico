// View: ValidatePatientsView
// Tela de Validar Pacientes

import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

const ValidatePatientsView = ({ validationController, onApprove, onReject }) => {
  const [pendingValidations, setPendingValidations] = useState([]);

  useEffect(() => {
    loadValidations();
  }, []);

  const loadValidations = () => {
    const validations = validationController.getPendingValidations();
    setPendingValidations(validations);
  };

  const handleApprove = (validationId) => {
    if (onApprove) {
      onApprove(validationId);
    }
    validationController.approveValidation(validationId);
    loadValidations();
  };

  const handleReject = (validationId) => {
    if (onReject) {
      onReject(validationId);
    }
    validationController.rejectValidation(validationId);
    loadValidations();
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.mainCard}>
        <Text style={styles.title}>Validar Registos de Pacientes</Text>
        <Text style={styles.subtitle}>
          Aprove ou rejeite novos registos de pacientes
        </Text>

        {pendingValidations.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>Não há registos pendentes de validação</Text>
          </View>
        ) : (
          <View style={styles.validationsList}>
            {pendingValidations.map((validation) => (
              <View key={validation.id} style={styles.validationCard}>
                <View style={styles.cardHeader}>
                  <Text style={styles.patientName}>{validation.patientName}</Text>
                  <View style={styles.statusBadge}>
                    <Text style={styles.statusText}>Pendente</Text>
                  </View>
                </View>

                <View style={styles.cardDetails}>
                  <Text style={styles.detailText}>{validation.specialty}</Text>
                  <Text style={styles.detailText}>{validation.userNumber}</Text>
                </View>

                <View style={styles.requestDateSection}>
                  <Text style={styles.requestDateLabel}>Data do Pedido</Text>
                  <Text style={styles.requestDateValue}>
                    {validation.formattedRequestDate}
                  </Text>
                </View>

                <View style={styles.actionButtons}>
                  <TouchableOpacity
                    style={styles.approveButton}
                    onPress={() => handleApprove(validation.id)}
                  >
                    <Text style={styles.approveButtonText}>Aprovar</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.rejectButton}
                    onPress={() => handleReject(validation.id)}
                  >
                    <Text style={styles.rejectButtonText}>Rejeitar</Text>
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
  mainCard: {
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
  validationsList: {
    gap: 15,
  },
  validationCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  patientName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    flex: 1,
  },
  statusBadge: {
    backgroundColor: '#000',
    borderRadius: 6,
    paddingVertical: 4,
    paddingHorizontal: 10,
    marginLeft: 10,
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  cardDetails: {
    marginBottom: 15,
  },
  detailText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  requestDateSection: {
    marginBottom: 20,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  requestDateLabel: {
    fontSize: 14,
    color: '#000',
    marginBottom: 5,
    fontWeight: '500',
  },
  requestDateValue: {
    fontSize: 14,
    color: '#000',
    fontWeight: '500',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  approveButton: {
    flex: 1,
    backgroundColor: '#000',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  approveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  rejectButton: {
    flex: 1,
    backgroundColor: '#d32f2f',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  rejectButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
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

export default ValidatePatientsView;

