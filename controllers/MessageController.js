// Controller: MessageController
// Gerencia a lógica das mensagens

import Message from '../models/Message';

class MessageController {
  constructor() {
    this.messages = [];
    this.initializeMockData();
  }

  // Inicializa dados mockados
  initializeMockData() {
    const mockMessages = [
      {
        id: 1,
        patientId: 1,
        patientName: 'Ana Costa',
        date: '2025-02-14',
        patientMessage: 'Sinto algumas dores no peito após as refeições.',
        doctorResponse: '',
        status: 'pendente',
      },
      {
        id: 2,
        patientId: 2,
        patientName: 'João Silva',
        date: '2025-02-14',
        patientMessage: 'Tenho dificuldade para respirar durante a noite.',
        doctorResponse: '',
        status: 'pendente',
      },
      {
        id: 3,
        patientId: 3,
        patientName: 'Maria Santos',
        date: '2025-02-14',
        patientMessage: 'A dor na perna está piorando.',
        doctorResponse: '',
        status: 'pendente',
      },
      {
        id: 4,
        patientId: 1,
        patientName: 'Ana Costa',
        date: '2025-02-13',
        patientMessage: 'Sinto algumas dores no peito após as refeições.',
        doctorResponse: 'Vou ajustar a sua medicação. Continue a monitorizar os sintomas',
        status: 'respondida',
      },
      {
        id: 5,
        patientId: 2,
        patientName: 'João Silva',
        date: '2025-02-13',
        patientMessage: 'A tosse está persistente.',
        doctorResponse: '',
        status: 'pendente',
      },
      {
        id: 6,
        patientId: 3,
        patientName: 'Maria Santos',
        date: '2025-02-13',
        patientMessage: 'Preciso de mais informações sobre a medicação.',
        doctorResponse: '',
        status: 'pendente',
      },
    ];

    mockMessages.forEach(messageData => {
      this.messages.push(new Message(messageData));
    });
  }

  // Retorna mensagens pendentes
  getPendingMessages() {
    return this.messages
      .filter(message => message.status === 'pendente')
      .map(message => message.toJSON());
  }

  // Retorna mensagens respondidas
  getAnsweredMessages() {
    return this.messages
      .filter(message => message.status === 'respondida')
      .map(message => message.toJSON());
  }

  // Responde uma mensagem
  answerMessage(messageId, response) {
    const message = this.messages.find(m => m.id === messageId);
    if (message) {
      message.markAsAnswered(response);
      return message.toJSON();
    }
    return null;
  }

  // Cria uma nova mensagem
  createMessage(messageData) {
    const message = new Message({
      ...messageData,
      id: this.messages.length + 1,
    });
    this.messages.push(message);
    return message.toJSON();
  }
}

export default MessageController;

