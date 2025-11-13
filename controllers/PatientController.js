// Controller: PatientController
// Gerencia a lógica relacionada aos pacientes

import Patient from '../models/Patient';

class PatientController {
  constructor() {
    this.patients = [];
    this.initializeMockData();
  }

  // Inicializa dados mockados
  initializeMockData() {
    const mockPatients = [
      {
        id: 1,
        name: 'Ana Costa',
        userNumber: 'PT000001',
        diagnosis: 'Insuficiência Cardíaca',
        service: 'Cardiologia',
        ward: 'Enfermaria A',
        bed: '12',
        status: 'ativo',
        admissionDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
        observations: '',
        validationPending: false,
        eligibleForDischarge: true,
      },
      {
        id: 2,
        name: 'João Silva',
        userNumber: 'PT000002',
        diagnosis: 'Pneumonia',
        service: 'Pneumologia',
        ward: 'Enfermaria B',
        bed: '5',
        status: 'ativo',
        admissionDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        observations: '',
        validationPending: true,
        eligibleForDischarge: false,
      },
      {
        id: 3,
        name: 'Maria Santos',
        userNumber: 'PT000003',
        diagnosis: 'Fratura de Fêmur',
        service: 'Ortopedia',
        ward: 'Enfermaria C',
        bed: '8',
        status: 'ativo',
        admissionDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
        observations: '',
        validationPending: true,
        eligibleForDischarge: false,
      },
      {
        id: 4,
        name: 'Pedro Oliveira',
        userNumber: 'PT000004',
        diagnosis: 'Hipertensão',
        service: 'Cardiologia',
        ward: 'Enfermaria A',
        bed: '15',
        status: 'ativo',
        admissionDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
        observations: '',
        validationPending: false,
        eligibleForDischarge: false,
      },
      {
        id: 5,
        name: 'Carla Mendes',
        userNumber: 'PT000005',
        diagnosis: 'Diabetes',
        service: 'Endocrinologia',
        ward: 'Enfermaria D',
        bed: '3',
        status: 'ativo',
        admissionDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        observations: '',
        validationPending: true,
        eligibleForDischarge: false,
      },
      {
        id: 6,
        name: 'Ricardo Alves',
        userNumber: 'PT000006',
        diagnosis: 'Bronquite',
        service: 'Pneumologia',
        ward: 'Enfermaria B',
        bed: '10',
        status: 'ativo',
        admissionDate: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
        observations: '',
        validationPending: false,
        eligibleForDischarge: true,
      },
      {
        id: 7,
        name: 'Sofia Rodrigues',
        userNumber: 'PT000007',
        diagnosis: 'Artrite',
        service: 'Reumatologia',
        ward: 'Enfermaria E',
        bed: '6',
        status: 'ativo',
        admissionDate: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
        observations: '',
        validationPending: false,
        eligibleForDischarge: false,
      },
      {
        id: 8,
        name: 'Miguel Costa',
        userNumber: 'PT000008',
        diagnosis: 'Gastrite',
        service: 'Gastroenterologia',
        ward: 'Enfermaria F',
        bed: '4',
        status: 'ativo',
        admissionDate: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
        observations: '',
        validationPending: false,
        eligibleForDischarge: false,
      },
      {
        id: 9,
        name: 'Beatriz Ferreira',
        userNumber: 'PT000009',
        diagnosis: 'Asma',
        service: 'Pneumologia',
        ward: 'Enfermaria B',
        bed: '7',
        status: 'ativo',
        admissionDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
        observations: '',
        validationPending: false,
        eligibleForDischarge: false,
      },
      {
        id: 10,
        name: 'André Sousa',
        userNumber: 'PT000010',
        diagnosis: 'Hepatite',
        service: 'Gastroenterologia',
        ward: 'Enfermaria F',
        bed: '9',
        status: 'ativo',
        admissionDate: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString(),
        observations: '',
        validationPending: false,
        eligibleForDischarge: false,
      },
      {
        id: 11,
        name: 'Inês Martins',
        userNumber: 'PT000011',
        diagnosis: 'Nefrite',
        service: 'Nefrologia',
        ward: 'Enfermaria G',
        bed: '2',
        status: 'ativo',
        admissionDate: new Date(Date.now() - 11 * 24 * 60 * 60 * 1000).toISOString(),
        observations: '',
        validationPending: false,
        eligibleForDischarge: false,
      },
      {
        id: 12,
        name: 'Tiago Lopes',
        userNumber: 'PT000012',
        diagnosis: 'Dermatite',
        service: 'Dermatologia',
        ward: 'Enfermaria H',
        bed: '1',
        status: 'ativo',
        admissionDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        observations: '',
        validationPending: false,
        eligibleForDischarge: false,
      },
    ];

    mockPatients.forEach(patientData => {
      this.patients.push(new Patient(patientData));
    });
  }

  // Retorna os próximos atendimentos agendados para o médico
  getUpcomingAppointments(doctorId = null) {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    const appointments = [
      {
        id: 'apt-001',
        patientId: 1,
        patientName: 'Ana Costa',
        reason: 'Avaliação pós-operatória',
        service: 'Cardiologia',
        ward: 'Enfermaria A',
        bed: '12',
        startTime: new Date(today.getTime() + 9 * 60 * 60 * 1000).toISOString(), // 09:00
        durationMinutes: 30,
      },
      {
        id: 'apt-002',
        patientId: 5,
        patientName: 'Carla Mendes',
        reason: 'Ajuste de medicação',
        service: 'Endocrinologia',
        ward: 'Enfermaria D',
        bed: '3',
        startTime: new Date(today.getTime() + 10 * 60 * 60 * 1000 + 15 * 60 * 1000).toISOString(), // 10:15
        durationMinutes: 20,
      },
      {
        id: 'apt-003',
        patientId: 3,
        patientName: 'Maria Santos',
        reason: 'Reavaliação ortopédica',
        service: 'Ortopedia',
        ward: 'Enfermaria C',
        bed: '8',
        startTime: new Date(today.getTime() + 11 * 60 * 60 * 1000 + 30 * 60 * 1000).toISOString(), // 11:30
        durationMinutes: 25,
      },
      {
        id: 'apt-004',
        patientId: 9,
        patientName: 'Beatriz Ferreira',
        reason: 'Consulta respiratória',
        service: 'Pneumologia',
        ward: 'Enfermaria B',
        bed: '7',
        startTime: new Date(today.getTime() + 14 * 60 * 60 * 1000).toISOString(), // 14:00
        durationMinutes: 30,
      },
      {
        id: 'apt-005',
        patientId: 7,
        patientName: 'Sofia Rodrigues',
        reason: 'Avaliação de dor crônica',
        service: 'Reumatologia',
        ward: 'Enfermaria E',
        bed: '6',
        startTime: new Date(today.getTime() + 15 * 60 * 60 * 1000 + 45 * 60 * 1000).toISOString(), // 15:45
        durationMinutes: 20,
      },
    ];

    return appointments
      .filter(appointment => {
        const start = new Date(appointment.startTime);
        return start >= now;
      })
      .sort((a, b) => new Date(a.startTime) - new Date(b.startTime));
  }

  // Adiciona um novo paciente
  addPatient(patientData) {
    const patient = new Patient({
      ...patientData,
      id: this.patients.length + 1,
      admissionDate: new Date().toISOString(),
    });
    this.patients.push(patient);
    return patient.toJSON();
  }

  // Retorna todos os pacientes
  getAllPatients() {
    return this.patients.map(patient => patient.toJSON());
  }

  // Busca paciente por ID
  getPatientById(id) {
    const patient = this.patients.find(p => p.id === id);
    return patient ? patient.toJSON() : null;
  }

  // Busca pacientes por nome ou ID
  searchPatients(query) {
    const lowerQuery = query.toLowerCase();
    return this.patients
      .filter(patient => 
        patient.name.toLowerCase().includes(lowerQuery) ||
        patient.userNumber.toLowerCase().includes(lowerQuery) ||
        patient.id.toString().includes(query)
      )
      .map(patient => patient.toJSON());
  }

  // Filtra pacientes por serviço
  filterByService(service) {
    if (service === 'todos' || !service) {
      return this.getAllPatients();
    }
    return this.patients
      .filter(patient => patient.service === service)
      .map(patient => patient.toJSON());
  }

  // Filtra pacientes por status
  filterByStatus(status) {
    if (status === 'todos' || !status) {
      return this.getAllPatients();
    }
    return this.patients
      .filter(patient => patient.status === status)
      .map(patient => patient.toJSON());
  }

  // Retorna estatísticas para o dashboard
  getDashboardStats() {
    const activePatients = this.patients.filter(p => p.status === 'ativo');
    const pendingValidation = this.patients.filter(p => p.validationPending);
    const eligibleForDischarge = this.patients.filter(p => p.eligibleForDischarge);

    return {
      activePatientsCount: activePatients.length,
      totalInternments: 8, // Valor fixo conforme a imagem
      pendingValidationCount: pendingValidation.length,
      eligibleForDischargeCount: eligibleForDischarge.length,
    };
  }

  // Retorna pacientes pendentes de validação
  getPendingValidationPatients() {
    return this.patients
      .filter(patient => patient.validationPending)
      .map(patient => patient.toJSON());
  }

  // Retorna pacientes elegíveis para alta
  getEligibleForDischargePatients() {
    return this.patients
      .filter(patient => patient.eligibleForDischarge)
      .map(patient => patient.toJSON());
  }
}

export default PatientController;

