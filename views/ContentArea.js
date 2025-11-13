// View: ContentArea
// Componente visual da área de conteúdo principal

import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import HomeView from './HomeView';
import PersonalFileView from './PersonalFileView';
import InternmentReportView from './InternmentReportView';
import PatientManagementView from './PatientManagementView';
import PatientAdmissionView from './PatientAdmissionView';
import PatientDiaryView from './PatientDiaryView';
import DischargeView from './DischargeView';
import MessagesView from './MessagesView';
import ValidatePatientsView from './ValidatePatientsView';

const ContentArea = ({
  currentRoute,
  user,
  onUpdateUser,
  onNavigate,
  patientController,
  reportController,
  diaryController,
  messageController,
  dischargeController,
  validationController,
  onAdmit,
  onSaveDiary,
  onDischarge,
  onSendMessage,
  onApproveValidation,
  onRejectValidation,
}) => {
  const renderContent = () => {
    switch (currentRoute) {
      case 'inicio':
        return (
          <HomeView
            user={user}
            patientController={patientController}
            messageController={messageController}
            onNavigate={onNavigate}
          />
        );
      case 'ficha-pessoal':
        return (
          <PersonalFileView user={user} onUpdateUser={onUpdateUser} />
        );
      case 'relatorio-internamento':
        return (
          <InternmentReportView reportController={reportController} />
        );
      case 'gestao-pacientes':
        return (
          <PatientManagementView
            patientController={patientController}
            onNavigate={onNavigate}
          />
        );
      case 'entrada-paciente':
        return (
          <PatientAdmissionView
            patientController={patientController}
            onAdmit={onAdmit}
          />
        );
      case 'diario-paciente':
        return (
          <PatientDiaryView
            diaryController={diaryController}
            patientController={patientController}
            onSave={onSaveDiary}
          />
        );
      case 'dar-alta':
        return (
          <DischargeView
            dischargeController={dischargeController}
            patientController={patientController}
            onDischarge={onDischarge}
          />
        );
      case 'mensagens':
        return (
          <MessagesView
            messageController={messageController}
            onSendMessage={onSendMessage}
          />
        );
      case 'validar-pacientes':
        return (
          <ValidatePatientsView
            validationController={validationController}
            onApprove={onApproveValidation}
            onReject={onRejectValidation}
          />
        );
      default:
        return (
          <View style={styles.contentContainer}>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>
                {currentRoute.charAt(0).toUpperCase() + currentRoute.slice(1).replace('-', ' ')}
              </Text>
              <Text style={styles.cardText}>
                Conteúdo da seção {currentRoute} será exibido aqui.
              </Text>
            </View>
          </View>
        );
    }
  };

  return (
    <View style={styles.contentArea}>
      <ScrollView style={styles.scrollView}>
        {renderContent()}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  contentArea: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginBottom: 10,
  },
  cardText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});

export default ContentArea;

