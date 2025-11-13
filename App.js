// App Principal
// Integra o padrão MVC: Models, Views e Controllers

import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import HospitalSystemView from './views/HospitalSystemView';
import PatientSystemView from './views/patient/PatientSystemView';
import AdminSystemView from './views/admin/AdminSystemView';
import LoginView from './views/LoginView';
import RegisterView from './views/RegisterView';
import UserController from './controllers/UserController';
import NavigationController from './controllers/NavigationController';
import PatientNavigationController from './controllers/PatientNavigationController';
import AdminNavigationController from './controllers/AdminNavigationController';
import PatientController from './controllers/PatientController';
import ReportController from './controllers/ReportController';
import DiaryController from './controllers/DiaryController';
import MessageController from './controllers/MessageController';
import DischargeController from './controllers/DischargeController';
import PatientValidationController from './controllers/PatientValidationController';

export default function App() {
  // Inicializa os controllers
  const [userController] = useState(() => new UserController());
  const [navigationController] = useState(() => new NavigationController());
  const [patientNavigationController] = useState(() => new PatientNavigationController());
  const [adminNavigationController] = useState(() => new AdminNavigationController());
  const [patientController] = useState(() => new PatientController());
  const [diaryController] = useState(
    () => new DiaryController(patientController)
  );
  const [reportController] = useState(
    () => new ReportController(patientController, diaryController)
  );
  const [messageController] = useState(() => new MessageController());
  const [dischargeController] = useState(
    () => new DischargeController(patientController, diaryController)
  );
  const [validationController] = useState(() => new PatientValidationController());

  // Estados
  const [user, setUser] = useState(null);
  const [userType, setUserType] = useState(null); // 'doctor', 'patient' ou 'admin'
  const [menuItems, setMenuItems] = useState([]);
  const [currentRoute, setCurrentRoute] = useState('inicio');
  const [patientRoute, setPatientRoute] = useState('patient-home');
  const [adminRoute, setAdminRoute] = useState('admin-inicio');
  const [authScreen, setAuthScreen] = useState('login'); // 'login' ou 'register'

  // Inicializa os dados apenas se o usuário estiver logado
  useEffect(() => {
    if (user) {
      if (userType === 'admin') {
        // Inicializa o menu do admin
        const items = adminNavigationController.getMenuItems();
        setMenuItems(items);
        setAdminRoute(adminNavigationController.getCurrentRoute());
      } else if (userType === 'patient') {
        // Menu do paciente já é gerenciado pelo PatientNavigationController
      } else {
        // Inicializa o menu do médico
        const items = navigationController.getMenuItems();
        setMenuItems(items);
        setCurrentRoute(navigationController.getCurrentRoute());
      }
    }
  }, [user, userType]);

  // Handler para navegação
  const handleNavigate = (route) => {
    navigationController.navigateTo(route);
    setCurrentRoute(navigationController.getCurrentRoute());
    setMenuItems(navigationController.getMenuItems());
  };

  // Handler para logout
  const handleLogout = () => {
    userController.logout();
    setUser(null);
    setAuthScreen('login');
    console.log('Usuário deslogado');
  };

  // Handler para login
  const handleLogin = (credentials) => {
    const loggedUser = userController.login(credentials);
    setUser(loggedUser);
    // Determina o tipo de usuário baseado no role
    if (loggedUser.role === 'Administrador Geral') {
      setUserType('admin');
    } else if (loggedUser.role === 'Paciente') {
      setUserType('patient');
    } else {
      setUserType('doctor');
    }
    console.log('Usuário logado:', loggedUser);
  };

  // Handler para registro
  const handleRegister = (registerData) => {
    const registeredUser = userController.register(registerData);
    // Após registro, redireciona para login
    setAuthScreen('login');
    console.log('Usuário registrado. Faça login para continuar.');
  };

  // Handler para navegar para registro
  const handleNavigateToRegister = () => {
    setAuthScreen('register');
  };

  // Handler para navegar para login
  const handleNavigateToLogin = () => {
    setAuthScreen('login');
  };

  // Handler para esqueceu senha
  const handleForgotPassword = () => {
    console.log('Esqueceu senha');
    // Aqui você pode implementar a lógica de recuperação de senha
  };

  // Handler para atualizar usuário
  const handleUpdateUser = (userData) => {
    const updatedUser = userController.updateUser(userData);
    setUser(updatedUser);
    console.log('Usuário atualizado');
  };

  // Handler para admissão de paciente
  const handleAdmit = (patientData) => {
    const newPatient = patientController.addPatient(patientData);
    console.log('Paciente admitido:', newPatient);
  };

  // Handler para salvar diário
  const handleSaveDiary = (diaryData) => {
    const newDiary = diaryController.createDiary(diaryData);
    console.log('Diário salvo:', newDiary);
  };

  // Handler para dar alta
  const handleDischarge = (dischargeData) => {
    const discharge = dischargeController.processDischarge(dischargeData);
    console.log('Alta processada:', discharge);
  };

  // Handler para enviar mensagem
  const handleSendMessage = (messageId, response) => {
    const message = messageController.answerMessage(messageId, response);
    console.log('Mensagem respondida:', message);
  };

  // Handler para aprovar validação
  const handleApproveValidation = (validationId) => {
    const validation = validationController.approveValidation(validationId);
    console.log('Validação aprovada:', validation);
  };

  // Handler para rejeitar validação
  const handleRejectValidation = (validationId) => {
    const validation = validationController.rejectValidation(validationId);
    console.log('Validação rejeitada:', validation);
  };

  // Handler para alternar para modo paciente
  const handleSwitchToPatient = () => {
    setUserType('patient');
    setPatientRoute('patient-home');
    console.log('Alternado para modo paciente');
  };

  // Handler para alternar para modo admin
  const handleSwitchToAdmin = () => {
    adminNavigationController.navigateTo('admin-inicio');
    setMenuItems(adminNavigationController.getMenuItems());
    setAdminRoute(adminNavigationController.getCurrentRoute());
    setUserType('admin');
    console.log('Alternado para modo admin');
  };

  // Handler para alternar para modo médico
  const handleSwitchToDoctor = () => {
    setUserType('doctor');
    setCurrentRoute('inicio');
    console.log('Alternado para modo médico');
  };

  // Se não há usuário logado, mostra tela de autenticação
  if (!user) {
    return (
      <>
        <StatusBar style="auto" />
        {authScreen === 'login' ? (
          <LoginView
            onLogin={handleLogin}
            onNavigateToRegister={handleNavigateToRegister}
            onForgotPassword={handleForgotPassword}
          />
        ) : (
          <RegisterView
            onRegister={handleRegister}
            onNavigateToLogin={handleNavigateToLogin}
          />
        )}
      </>
    );
  }

  // Handler para navegação do paciente
  const handlePatientNavigate = (route) => {
    patientNavigationController.navigateTo(route);
    setPatientRoute(patientNavigationController.getCurrentRoute());
  };

  // Handler para navegação do admin
  const handleAdminNavigate = (route) => {
    adminNavigationController.navigateTo(route);
    setAdminRoute(adminNavigationController.getCurrentRoute());
    setMenuItems(adminNavigationController.getMenuItems());
  };

  // Se há usuário logado, mostra o sistema apropriado
  if (userType === 'admin') {
    return (
      <>
        <StatusBar style="auto" />
        <AdminSystemView
          user={user}
          menuItems={menuItems}
          currentRoute={adminRoute}
          onNavigate={handleAdminNavigate}
          onLogout={handleLogout}
          patientController={patientController}
          messageController={messageController}
          validationController={validationController}
          dischargeController={dischargeController}
          diaryController={diaryController}
          reportController={reportController}
        />
      </>
    );
  }

  if (userType === 'patient') {
    // Busca dados do paciente
    const currentPatient = patientController.getPatientById(user?.patientId) || {
      id: '4369325233',
      name: 'Maria de Fatima',
      initials: 'MF',
      userNumber: '4369325233',
      email: 'mariafatima@gmail.com',
      phone: '96342462',
    };

    return (
      <>
        <StatusBar style="auto" />
        <PatientSystemView
          patient={currentPatient}
          currentRoute={patientRoute}
          onNavigate={handlePatientNavigate}
          onSwitchToDoctor={handleSwitchToDoctor}
        />
      </>
    );
  }

  // Sistema do médico
  return (
    <>
      <StatusBar style="auto" />
      <HospitalSystemView
        user={user}
        menuItems={menuItems}
        currentRoute={currentRoute}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
        onUpdateUser={handleUpdateUser}
        onSwitchToPatient={handleSwitchToPatient}
        onSwitchToAdmin={handleSwitchToAdmin}
        patientController={patientController}
        reportController={reportController}
        diaryController={diaryController}
        messageController={messageController}
        dischargeController={dischargeController}
        validationController={validationController}
        onAdmit={handleAdmit}
        onSaveDiary={handleSaveDiary}
        onDischarge={handleDischarge}
        onSendMessage={handleSendMessage}
        onApproveValidation={handleApproveValidation}
        onRejectValidation={handleRejectValidation}
      />
    </>
  );
}
