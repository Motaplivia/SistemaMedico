// Model: Patient
// Representa os dados do paciente

class Patient {
  constructor(data) {
    this.id = data.id || null;
    this.name = data.name || '';
    this.userNumber = data.userNumber || '';
    this.diagnosis = data.diagnosis || '';
    this.service = data.service || '';
    this.ward = data.ward || '';
    this.bed = data.bed || '';
    this.status = data.status || 'ativo';
    this.location = data.location || '';
    this.admissionDate = data.admissionDate || null;
    this.daysOfHospitalization = data.daysOfHospitalization || 0;
    this.observations = data.observations || '';
    this.validationPending = data.validationPending || false;
    this.eligibleForDischarge = data.eligibleForDischarge || false;
  }

  getDaysOfHospitalization() {
    if (this.admissionDate) {
      const today = new Date();
      const admission = new Date(this.admissionDate);
      const diffTime = Math.abs(today - admission);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays;
    }
    return this.daysOfHospitalization;
  }

  getLocation() {
    if (this.ward && this.bed) {
      return `${this.ward} - Cama ${this.bed}`;
    }
    return this.location || '';
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      userNumber: this.userNumber,
      diagnosis: this.diagnosis,
      service: this.service,
      ward: this.ward,
      bed: this.bed,
      status: this.status,
      location: this.getLocation(),
      admissionDate: this.admissionDate,
      daysOfHospitalization: this.getDaysOfHospitalization(),
      observations: this.observations,
      validationPending: this.validationPending,
      eligibleForDischarge: this.eligibleForDischarge,
    };
  }
}

export default Patient;

