// View: HospitalSystemView
// View principal que integra todos os componentes

import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import Header from './Header';
import Sidebar from './Sidebar';
import ContentArea from './ContentArea';

const HospitalSystemView = ({
  user,
  menuItems,
  currentRoute,
  onNavigate,
  onLogout,
  onUpdateUser,
  onSwitchToPatient,
  onSwitchToAdmin,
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

  return (
    <View style={styles.container}>
      <Header
        user={user}
        currentRoute={currentRoute}
        onMenuPress={toggleSidebar}
      />
      <View style={styles.mainContent}>
        {sidebarVisible && (
          <Sidebar
            user={user}
            menuItems={menuItems}
            currentRoute={currentRoute}
            onNavigate={handleNavigate}
            onLogout={onLogout}
            onSwitchToPatient={onSwitchToPatient}
            onSwitchToAdmin={onSwitchToAdmin}
          />
        )}
        <ContentArea
          currentRoute={currentRoute}
          user={user}
          onUpdateUser={onUpdateUser}
          onNavigate={handleNavigate}
          patientController={patientController}
          reportController={reportController}
          diaryController={diaryController}
          messageController={messageController}
          dischargeController={dischargeController}
          validationController={validationController}
          onAdmit={onAdmit}
          onSaveDiary={onSaveDiary}
          onDischarge={onDischarge}
          onSendMessage={onSendMessage}
          onApproveValidation={onApproveValidation}
          onRejectValidation={onRejectValidation}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  mainContent: {
    flex: 1,
    flexDirection: 'row',
  },
});

export default HospitalSystemView;

