// View: AdminSystemView
// View principal que integra as telas do administrador

import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import AdminHeader from './AdminHeader';
import AdminSidebar from './AdminSidebar';
import AdminHomeView from './AdminHomeView';
import HospitalDataView from './HospitalDataView';
import DoctorManagementView from './DoctorManagementView';
import PatientManagementView from './PatientManagementView';
import WardManagementView from './WardManagementView';

const AdminSystemView = ({
  user,
  menuItems,
  currentRoute,
  onNavigate,
  onLogout,
  patientController,
  messageController,
  validationController,
  dischargeController,
  diaryController,
  reportController,
}) => {
  const [sidebarVisible, setSidebarVisible] = useState(true);

  const toggleSidebar = () => {
    setSidebarVisible(!sidebarVisible);
  };

  const closeSidebar = () => {
    setSidebarVisible(false);
  };

  const handleNavigate = (route) => {
    closeSidebar();
    onNavigate(route);
  };

  const renderContent = () => {
    switch (currentRoute) {
      case 'admin-inicio':
        return (
          <AdminHomeView
            user={user}
            onNavigate={handleNavigate}
            patientController={patientController}
            messageController={messageController}
            validationController={validationController}
            dischargeController={dischargeController}
            diaryController={diaryController}
            reportController={reportController}
          />
        );
      case 'admin-dados-hospital':
        return <HospitalDataView />;
      case 'admin-gestao-medicos':
        return <DoctorManagementView onNavigate={handleNavigate} />;
      case 'admin-gestao-pacientes':
        return <PatientManagementView />;
      case 'admin-gestao-enfermarias':
        return <WardManagementView />;
      case 'admin-gestao-leitos':
        return <WardManagementView />;
      default:
        return <AdminHomeView />;
    }
  };

  return (
    <View style={styles.container}>
      <AdminHeader
        user={user}
        currentRoute={currentRoute}
        onMenuPress={toggleSidebar}
      />
      <View style={styles.mainContent}>
        {sidebarVisible && (
          <AdminSidebar
            user={user}
            menuItems={menuItems}
            currentRoute={currentRoute}
            onNavigate={handleNavigate}
            onLogout={onLogout}
          />
        )}
        <View style={styles.contentArea}>
          {renderContent()}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  mainContent: {
    flex: 1,
    flexDirection: 'row',
  },
  contentArea: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
});

export default AdminSystemView;



