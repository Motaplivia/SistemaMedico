// Controller: PatientValidationController
// Gerencia a lógica de validação de pacientes

import PatientValidation from '../models/PatientValidation';

class PatientValidationController {
  constructor() {
    this.validations = [];
    this.initializeMockData();
  }

  // Inicializa dados mockados
  initializeMockData() {
    const mockValidations = [
      {
        id: 1,
        patientName: 'Rita Fernandes',
        specialty: 'Neurologia',
        userNumber: '678901234',
        requestDate: new Date('2025-01-12').toISOString(),
        status: 'pendente',
        requestedBy: 'Sistema',
      },
      {
        id: 2,
        patientName: 'Carlos Mendes',
        specialty: 'Cardiologia',
        userNumber: '978998234',
        requestDate: new Date('2025-01-18').toISOString(),
        status: 'pendente',
        requestedBy: 'Sistema',
      },
      {
        id: 3,
        patientName: 'Sofia Almeida',
        specialty: 'Psiquiatra',
        userNumber: '978976234',
        requestDate: new Date('2025-01-22').toISOString(),
        status: 'pendente',
        requestedBy: 'Sistema',
      },
    ];

    mockValidations.forEach(validationData => {
      this.validations.push(new PatientValidation(validationData));
    });
  }

  // Retorna todas as validações pendentes
  getPendingValidations() {
    return this.validations
      .filter(validation => validation.status === 'pendente')
      .map(validation => validation.toJSON());
  }

  // Retorna todas as validações
  getAllValidations() {
    return this.validations.map(validation => validation.toJSON());
  }

  // Aprova uma validação
  approveValidation(validationId) {
    const validation = this.validations.find(v => v.id === validationId);
    if (validation && validation.status === 'pendente') {
      validation.approve();
      return validation.toJSON();
    }
    return null;
  }

  // Rejeita uma validação
  rejectValidation(validationId) {
    const validation = this.validations.find(v => v.id === validationId);
    if (validation && validation.status === 'pendente') {
      validation.reject();
      return validation.toJSON();
    }
    return null;
  }

  // Cria uma nova validação
  createValidation(validationData) {
    const validation = new PatientValidation({
      ...validationData,
      id: this.validations.length + 1,
    });
    this.validations.push(validation);
    return validation.toJSON();
  }
}

export default PatientValidationController;

