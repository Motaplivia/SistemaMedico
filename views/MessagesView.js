// View: MessagesView
// Tela de Mensagens

import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

const MessagesView = ({ messageController, onSendMessage }) => {
  const [pendingMessages, setPendingMessages] = useState([]);
  const [answeredMessages, setAnsweredMessages] = useState([]);
  const [selectedMessageId, setSelectedMessageId] = useState(null);
  const [responseText, setResponseText] = useState('');

  useEffect(() => {
    loadMessages();
  }, []);

  const loadMessages = () => {
    const pending = messageController.getPendingMessages();
    const answered = messageController.getAnsweredMessages();
    setPendingMessages(pending);
    setAnsweredMessages(answered);
    if (pending.length > 0) {
      setSelectedMessageId(pending[0].id);
    }
  };

  const handleSendResponse = () => {
    if (selectedMessageId && responseText.trim()) {
      if (onSendMessage) {
        onSendMessage(selectedMessageId, responseText);
      }
      messageController.answerMessage(selectedMessageId, responseText);
      loadMessages();
      setResponseText('');
    }
  };

  const selectedMessage = pendingMessages.find((m) => m.id === selectedMessageId);

  return (
    <ScrollView style={styles.container}>
      {/* Mensagens Pendentes */}
      <View style={styles.card}>
        <Text style={styles.title}>Mensagens Pendentes</Text>
        <Text style={styles.subtitle}>Responda às mensagens dos pacientes</Text>

        {selectedMessage && (
          <View style={styles.messageCard}>
            <View style={styles.messageHeader}>
              <View style={styles.messageInfo}>
                <Text style={styles.messageIcon}>👤</Text>
                <Text style={styles.messageName}>{selectedMessage.patientName}</Text>
              </View>
              <View style={styles.messageInfo}>
                <Text style={styles.messageIcon}>🕐</Text>
                <Text style={styles.messageDate}>{selectedMessage.date}</Text>
              </View>
              <View style={styles.statusBadgePending}>
                <Text style={styles.statusText}>pendente</Text>
              </View>
            </View>

            <View style={styles.patientMessageBubble}>
              <Text style={styles.bubbleLabel}>Mensagem do Paciente</Text>
              <Text style={styles.bubbleText}>{selectedMessage.patientMessage}</Text>
            </View>

            <View style={styles.responseSection}>
              <TextInput
                style={styles.responseInput}
                placeholder="Escreva a sua resposta..."
                value={responseText}
                onChangeText={setResponseText}
                multiline
                numberOfLines={3}
              />
              <TouchableOpacity style={styles.sendButton} onPress={handleSendResponse}>
                <Text style={styles.sendButtonText}>Enviar Resposta</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>

      {/* Mensagens Respondidas */}
      <View style={styles.card}>
        <Text style={styles.title}>Mensagens Respondidas</Text>

        {answeredMessages.map((message) => (
          <View key={message.id} style={styles.messageCard}>
            <View style={styles.messageHeader}>
              <View style={styles.messageInfo}>
                <Text style={styles.messageIcon}>👤</Text>
                <Text style={styles.messageName}>{message.patientName}</Text>
              </View>
              <View style={styles.messageInfo}>
                <Text style={styles.messageIcon}>🕐</Text>
                <Text style={styles.messageDate}>{message.date}</Text>
              </View>
              <View style={styles.statusBadgeAnswered}>
                <Text style={styles.statusText}>respondida</Text>
              </View>
            </View>

            <View style={styles.patientMessageBubble}>
              <Text style={styles.bubbleLabel}>Mensagem do Paciente</Text>
              <Text style={styles.bubbleText}>{message.patientMessage}</Text>
            </View>

            <View style={styles.doctorMessageBubble}>
              <Text style={styles.bubbleLabel}>Sua Resposta:</Text>
              <Text style={styles.bubbleText}>{message.doctorResponse}</Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4ff',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    margin: 20,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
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
    marginBottom: 20,
  },
  messageCard: {
    marginTop: 15,
    padding: 15,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
  },
  messageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    flexWrap: 'wrap',
  },
  messageInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 10,
  },
  messageIcon: {
    fontSize: 16,
    marginRight: 5,
  },
  messageName: {
    fontSize: 14,
    color: '#000',
    fontWeight: '500',
  },
  messageDate: {
    fontSize: 14,
    color: '#666',
  },
  statusBadgePending: {
    backgroundColor: '#ff9800',
    borderRadius: 12,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  statusBadgeAnswered: {
    backgroundColor: '#9e9e9e',
    borderRadius: 12,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  patientMessageBubble: {
    backgroundColor: '#c8e6c9',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
  },
  doctorMessageBubble: {
    backgroundColor: '#e0e0e0',
    borderRadius: 8,
    padding: 12,
    marginTop: 10,
  },
  bubbleLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 5,
    fontWeight: '500',
  },
  bubbleText: {
    fontSize: 14,
    color: '#000',
  },
  responseSection: {
    marginTop: 10,
  },
  responseInput: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    color: '#000',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    minHeight: 80,
    textAlignVertical: 'top',
    marginBottom: 10,
  },
  sendButton: {
    backgroundColor: '#000',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  sendButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default MessagesView;

