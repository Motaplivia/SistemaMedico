// Controller: DischargeController
// Gerencia a lógica de alta de pacientes

import Discharge from '../models/Discharge';
import PatientController from './PatientController';
import DiaryController from './DiaryController';

class DischargeController {
  constructor(patientController = null, diaryController = null) {
    this.patientController = patientController || new PatientController();
    this.diaryController = diaryController || new DiaryController(this.patientController);
    this.discharges = [];
    this.initializeMockData();
  }

  // Inicializa dados mockados
  initializeMockData() {
    const mockDischarges = [
      {
        id: 1,
        patientId: 6,
        patientName: 'Ricardo Alves',
        location: 'Enfermaria B - Cama 10',
        daysOfInternment: 12,
        daysWithFever: 1,
        daysWithLowSaturation: 0,
        dischargeNote:
          'Paciente respondeu bem ao tratamento. Recomendada fisioterapia respiratória domiciliar e acompanhamento em 15 dias.',
        dischargeDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: 2,
        patientId: 4,
        patientName: 'Pedro Oliveira',
        location: 'Enfermaria A - Cama 15',
        daysOfInternment: 7,
        daysWithFever: 0,
        daysWithLowSaturation: 0,
        dischargeNote:
          'Quadro de hipertensão controlado. Manter medicação habitual e monitorização domiciliar da pressão arterial.',
        dischargeDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      },
    ];

    mockDischarges.forEach(dischargeData => {
      this.discharges.push(new Discharge(dischargeData));
    });
  }

  // Processa a alta de um paciente
  processDischarge(dischargeData) {
    const discharge = new Discharge({
      ...dischargeData,
      id: this.discharges.length + 1,
      dischargeDate: new Date().toISOString(),
    });
    this.discharges.push(discharge);
    return discharge.toJSON();
  }

  // Retorna dados do paciente para alta
  getPatientDischargeData(patientId) {
    const patient = this.patientController.getPatientById(patientId);
    if (!patient) return null;

    const trendSummary = this.diaryController.getPatientTrendSummary(patientId);

    return {
      patientId: patient.id,
      patientName: patient.name,
      location: patient.location,
      daysOfInternment: patient.daysOfHospitalization,
      daysWithFever: trendSummary.daysWithFever,
      daysWithLowSaturation: trendSummary.daysWithLowSaturation,
    };
  }

  // Retorna todas as altas processadas
  getAllDischarges() {
    return this.discharges.map(discharge => discharge.toJSON());
  }

  // Retorna as últimas altas processadas
  getRecentDischarges(limit = 5) {
    return this.discharges
      .slice()
      .sort((a, b) => new Date(b.dischargeDate) - new Date(a.dischargeDate))
      .slice(0, limit)
      .map(discharge => discharge.toJSON());
  }
}

export default DischargeController;

