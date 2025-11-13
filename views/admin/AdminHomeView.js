// View: AdminHomeView
// Tela inicial do administrador

import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useWindowDimensions,
} from 'react-native';

const AdminHomeView = ({
  user,
  onNavigate,
  patientController,
  messageController,
  validationController,
  dischargeController,
  diaryController,
  reportController,
}) => {
  const { width } = useWindowDimensions();
  const isSmallScreen = width < 768;

  const {
    header,
    statsCards,
    hospitalSnapshot,
    quickActions,
    alerts,
    recentDischarges,
    recentUpdates,
  } = useMemo(() => {
    const administratorName = user?.name || 'Administrador';

    const allPatients = patientController?.getAllPatients?.() || [];
    const activePatients = allPatients.filter(patient => patient.status === 'ativo');
    const uniqueServices = Array.from(
      new Set(allPatients.map(patient => patient.service).filter(Boolean))
    );
    const uniqueWards = Array.from(
      new Set(allPatients.map(patient => patient.ward).filter(Boolean))
    );

    const pendingValidations =
      validationController?.getPendingValidations?.() || [];
    const pendingMessages = messageController?.getPendingMessages?.() || [];
    const reports = reportController?.getAllReports?.() || [];
    const discharges = dischargeController?.getRecentDischarges?.(4) || [];
    const diaryEntries = diaryController?.getRecentEntries?.(4) || [];

    const doctorRoster = [
      {
        id: 'doc-01',
        name: 'Dra. Helena Costa',
        specialty: 'Cardiologia',
        status: 'Ativo',
        shift: 'Manhã',
      },
      {
        id: 'doc-02',
        name: 'Dr. Ricardo Moreira',
        specialty: 'Ortopedia',
        status: 'Ativo',
        shift: 'Integral',
      },
      {
        id: 'doc-03',
        name: 'Dra. Inês Carvalho',
        specialty: 'Pediatria',
        status: 'Ativo',
        shift: 'Noite',
      },
      {
        id: 'doc-04',
        name: 'Dr. Jorge Mendes',
        specialty: 'Pneumologia',
        status: 'Inativo',
        shift: 'Licença',
      },
      {
        id: 'doc-05',
        name: 'Dra. Laura Martins',
        specialty: 'Neurologia',
        status: 'Ativo',
        shift: 'Integral',
      },
    ];

    const activeDoctors = doctorRoster.filter(doctor => doctor.status === 'Ativo');

    const totalBeds = 120;
    const estimatedOccupiedBeds = Math.min(activePatients.length * 2, totalBeds);
    const occupancyRate = Math.round((estimatedOccupiedBeds / totalBeds) * 100);

    const hospitalSummary = {
      administratorName,
      dateLabel: new Date().toLocaleDateString('pt-PT', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
      }),
      heroMessage:
        pendingValidations.length > 0
          ? `${pendingValidations.length} validação${
              pendingValidations.length > 1 ? 's' : ''
            } aguardando decisão.`
          : 'Nenhuma validação pendente – ótimo trabalho!',
    };

    const statsTiles = [
      {
        id: 'stat-doctors',
        label: 'Médicos Ativos',
        value: activeDoctors.length,
        caption: `${doctorRoster.length} cadastrados`,
        icon: '👨‍⚕️',
      },
      {
        id: 'stat-patients',
        label: 'Pacientes Internados',
        value: activePatients.length,
        caption: `${allPatients.length} totais`,
        icon: '🧑‍🦽',
      },
      {
        id: 'stat-wards',
        label: 'Enfermarias Ativas',
        value: uniqueWards.length || 6,
        caption: `${uniqueServices.length} especialidades`,
        icon: '🏥',
      },
      {
        id: 'stat-beds',
        label: 'Ocupação de Leitos',
        value: `${occupancyRate}%`,
        caption: `${estimatedOccupiedBeds}/${totalBeds} ocupados`,
        icon: '🛏️',
      },
    ];

    const snapshot = [
      {
        id: 'snapshot-validations',
        label: 'Validações',
        value: pendingValidations.length,
        description: 'Cadastros de novos pacientes aguardando aprovação',
        tone: pendingValidations.length > 0 ? 'warning' : 'positive',
      },
      {
        id: 'snapshot-messages',
        label: 'Mensagens',
        value: pendingMessages.length,
        description: 'Mensagens de pacientes sem resposta',
        tone: pendingMessages.length > 0 ? 'info' : 'positive',
      },
      {
        id: 'snapshot-reports',
        label: 'Relatórios',
        value: reports.length,
        description: 'Relatórios de internamento ativos',
        tone: 'neutral',
      },
    ];

    const actions = [
      {
        id: 'action-hospital-data',
        label: 'Dados Hospitalares',
        description: 'Atualize contactos, serviços e capacidade institucional',
        icon: '🏛️',
        route: 'admin-dados-hospital',
      },
      {
        id: 'action-doctors',
        label: 'Gestão de Médicos',
        description: 'Revise escalas, cadastre novos profissionais',
        icon: '🩺',
        route: 'admin-gestao-medicos',
      },
      {
        id: 'action-wards',
        label: 'Enfermarias e Camas',
        description: 'Ajuste disponibilidade de leitos e equipamentos',
        icon: '🛏️',
        route: 'admin-gestao-enfermarias',
      },
      {
        id: 'action-patients',
        label: 'Gestão de Pacientes',
        description: 'Acompanhe admissões e transferências',
        icon: '📋',
        route: 'admin-gestao-pacientes',
      },
    ];

    const alertCards = [
      {
        id: 'alert-validations',
        title: 'Validações Pendentes',
        value: pendingValidations.length,
        description:
          pendingValidations.length > 0
            ? 'Existem cadastros aguardando decisão administrativa.'
            : 'Nenhuma validação pendente no momento.',
        tone: pendingValidations.length > 0 ? 'warning' : 'positive',
        route: 'admin-gestao-pacientes',
      },
      {
        id: 'alert-messages',
        title: 'Mensagens não respondidas',
        value: pendingMessages.length,
        description:
          pendingMessages.length > 0
            ? 'Pacientes aguardam retorno sobre dúvidas e sintomas.'
            : 'A caixa de mensagens está em dia.',
        tone: pendingMessages.length > 0 ? 'info' : 'positive',
        route: 'admin-gestao-medicos',
      },
    ];

    const dischargesList = discharges.map(item => ({
      id: item.id,
      patientName: item.patientName,
      location: item.location,
      dischargeDate: item.dischargeDate,
      note: item.dischargeNote,
    }));

    const updatesList = diaryEntries.map(entry => {
      const patient = allPatients.find(p => p.id === entry.patientId);
      return {
        id: entry.id,
        patientName: patient?.name || `Paciente ${entry.patientId}`,
        summary: `Temp ${entry.temperature}°C • SpO₂ ${entry.spO2}% • FC ${entry.heartRate} bpm`,
        date: entry.date,
      };
    });

    return {
      header: hospitalSummary,
      statsCards: statsTiles,
      hospitalSnapshot: snapshot,
      quickActions: actions,
      alerts: alertCards,
      recentDischarges: dischargesList,
      recentUpdates: updatesList,
    };
  }, [
    user,
    patientController,
    messageController,
    validationController,
    dischargeController,
    diaryController,
    reportController,
  ]);

  const formatRelativeDate = (isoDate) => {
    if (!isoDate) return 'Data não registada';
    const date = new Date(isoDate);
    if (Number.isNaN(date.getTime())) return 'Data inválida';

    const diffMs = Date.now() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays <= 0) return 'Hoje';
    if (diffDays === 1) return 'Ontem';
    if (diffDays < 7) return `Há ${diffDays} dias`;
    const diffWeeks = Math.floor(diffDays / 7);
    return diffWeeks === 1 ? 'Há 1 semana' : `Há ${diffWeeks} semanas`;
  };

  const handleNavigate = (route) => {
    if (route && onNavigate) {
      onNavigate(route);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View style={[styles.heroCard, isSmallScreen && styles.heroCardMobile]}>
          <View style={[styles.heroText, isSmallScreen && styles.heroTextMobile]}>
            <Text style={styles.heroGreeting}>Bem-vindo, {header.administratorName}</Text>
            <Text style={styles.heroSubtitle}>Painel de controle Administrador</Text>
            <Text style={styles.heroDate}>{header.dateLabel}</Text>
            <Text style={styles.heroMessage}>{header.heroMessage}</Text>
          </View>
          <View
            style={[styles.heroBadge, isSmallScreen && styles.heroBadgeMobile]}
          >
            <Text style={styles.heroBadgeLabel}>Resumo diário</Text>
            <Text style={styles.heroBadgeValue}>
              {header.heroMessage.replace(/[^0-9]/g, '') || '0'}
            </Text>
            <Text style={styles.heroBadgeCaption}>itens de atenção</Text>
          </View>
        </View>

        <View
          style={[styles.statsGrid, isSmallScreen && styles.statsGridMobile]}
        >
          {statsCards.map(card => (
            <View
              key={card.id}
              style={[styles.statCard, isSmallScreen && styles.statCardMobile]}
            >
              <Text style={styles.statIcon}>{card.icon}</Text>
              <Text style={styles.statLabel}>{card.label}</Text>
              <Text style={styles.statValue}>{card.value}</Text>
              <Text style={styles.statCaption}>{card.caption}</Text>
            </View>
          ))}
        </View>

        <View style={styles.snapshotSection}>
          <Text style={styles.sectionTitle}>Visão Geral Hospitalar</Text>
          <View
            style={[styles.snapshotGrid, isSmallScreen && styles.snapshotGridMobile]}
          >
            {hospitalSnapshot.map(item => (
              <View
                key={item.id}
                style={[
                  styles.snapshotCard,
                  styles[`tone${capitalize(item.tone)}`],
                  isSmallScreen && styles.snapshotCardMobile,
                ]}
              >
                <Text style={styles.snapshotLabel}>{item.label}</Text>
                <Text style={styles.snapshotValue}>{item.value}</Text>
                <Text style={styles.snapshotDescription}>{item.description}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.quickActionsSection}>
          <Text style={styles.sectionTitle}>Ações Rápidas</Text>
          <View
            style={[styles.actionsGrid, isSmallScreen && styles.actionsGridMobile]}
          >
            {quickActions.map(action => (
              <TouchableOpacity
                key={action.id}
                style={[styles.actionCard, isSmallScreen && styles.actionCardMobile]}
                onPress={() => handleNavigate(action.route)}
                activeOpacity={0.85}
              >
                <View style={styles.actionHeader}>
                  <Text style={styles.actionIcon}>{action.icon}</Text>
                  <Text style={styles.actionLabel}>{action.label}</Text>
                </View>
                <Text style={styles.actionDescription}>{action.description}</Text>
                <Text style={styles.actionLink}>Aceder</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.alertsSection}>
          <Text style={styles.sectionTitle}>Pendências Administrativas</Text>
          <View
            style={[styles.alertsGrid, isSmallScreen && styles.alertsGridMobile]}
          >
            {alerts.map(alert => (
              <TouchableOpacity
                key={alert.id}
                style={[
                  styles.alertCard,
                  styles[`tone${capitalize(alert.tone)}`],
                  isSmallScreen && styles.alertCardMobile,
                ]}
                onPress={() => handleNavigate(alert.route)}
                activeOpacity={0.85}
              >
                <Text style={styles.alertTitle}>{alert.title}</Text>
                <Text style={styles.alertValue}>{alert.value}</Text>
                <Text style={styles.alertDescription}>{alert.description}</Text>
                <Text style={styles.alertLink}>Ver detalhes</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View
          style={[styles.splitSection, isSmallScreen && styles.splitSectionMobile]}
        >
          <View style={[styles.panelCard, isSmallScreen && styles.panelCardMobile]}>
            <Text style={styles.sectionTitle}>Altas Recentes</Text>
            {recentDischarges.length > 0 ? (
              recentDischarges.map(discharge => (
                <View key={discharge.id} style={styles.panelItem}>
                  <View style={styles.panelItemHeader}>
                    <Text style={styles.panelItemTitle}>{discharge.patientName}</Text>
                    <Text style={styles.panelItemDate}>
                      {formatRelativeDate(discharge.dischargeDate)}
                    </Text>
                  </View>
                  <Text style={styles.panelItemSubtitle}>{discharge.location}</Text>
                  <Text style={styles.panelItemNote} numberOfLines={2}>
                    {discharge.note}
                  </Text>
                </View>
              ))
            ) : (
              <Text style={styles.emptyText}>
                Nenhuma alta registada recentemente.
              </Text>
            )}
          </View>

          <View style={[styles.panelCard, isSmallScreen && styles.panelCardMobile]}>
            <Text style={styles.sectionTitle}>Atualizações Clínicas</Text>
            {recentUpdates.length > 0 ? (
              recentUpdates.map(update => (
                <View key={update.id} style={styles.panelItem}>
                  <View style={styles.panelItemHeader}>
                    <Text style={styles.panelItemTitle}>{update.patientName}</Text>
                    <Text style={styles.panelItemDate}>
                      {formatRelativeDate(update.date)}
                    </Text>
                  </View>
                  <Text style={styles.panelItemSubtitle}>{update.summary}</Text>
                </View>
              ))
            ) : (
              <Text style={styles.emptyText}>
                Sem novos registos de diário nas últimas horas.
              </Text>
            )}
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const capitalize = (str = '') => str.charAt(0).toUpperCase() + str.slice(1);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e9edff',
  },
  content: {
    padding: 20,
    gap: 24,
  },
  heroCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  heroCardMobile: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: 18,
  },
  heroText: {
    flex: 1,
    gap: 6,
  },
  heroTextMobile: {
    width: '100%',
  },
  heroGreeting: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
  },
  heroSubtitle: {
    fontSize: 15,
    color: '#4b5563',
  },
  heroDate: {
    fontSize: 14,
    color: '#6b7280',
    textTransform: 'capitalize',
  },
  heroMessage: {
    fontSize: 15,
    color: '#2563eb',
    fontWeight: '600',
  },
  heroBadge: {
    backgroundColor: '#eff6ff',
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  heroBadgeMobile: {
    alignSelf: 'stretch',
  },
  heroBadgeLabel: {
    fontSize: 13,
    color: '#2563eb',
    fontWeight: '600',
    marginBottom: 6,
  },
  heroBadgeValue: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1d4ed8',
  },
  heroBadgeCaption: {
    fontSize: 12,
    color: '#4b5563',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 16,
  },
  statsGridMobile: {
    flexDirection: 'column',
  },
  statCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    width: '48%',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
    gap: 6,
  },
  statCardMobile: {
    width: '100%',
  },
  statIcon: {
    fontSize: 24,
  },
  statLabel: {
    fontSize: 14,
    color: '#6b7280',
  },
  statValue: {
    fontSize: 26,
    fontWeight: '700',
    color: '#0f172a',
  },
  statCaption: {
    fontSize: 13,
    color: '#4b5563',
  },
  snapshotSection: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 12,
  },
  snapshotGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  snapshotGridMobile: {
    flexDirection: 'column',
  },
  snapshotCard: {
    flex: 1,
    borderRadius: 12,
    padding: 16,
    gap: 8,
  },
  snapshotCardMobile: {
    width: '100%',
  },
  snapshotLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0f172a',
  },
  snapshotValue: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0f172a',
  },
  snapshotDescription: {
    fontSize: 13,
    color: '#475569',
  },
  quickActionsSection: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 16,
  },
  actionsGridMobile: {
    flexDirection: 'column',
  },
  actionCard: {
    width: '48%',
    backgroundColor: '#f8fafc',
    borderRadius: 14,
    padding: 16,
    gap: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  actionCardMobile: {
    width: '100%',
  },
  actionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  actionIcon: {
    fontSize: 20,
  },
  actionLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0f172a',
  },
  actionDescription: {
    fontSize: 13,
    color: '#475569',
    flex: 1,
  },
  actionLink: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2563eb',
  },
  alertsSection: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },
  alertsGrid: {
    flexDirection: 'row',
    gap: 16,
  },
  alertsGridMobile: {
    flexDirection: 'column',
  },
  alertCard: {
    flex: 1,
    borderRadius: 14,
    padding: 18,
    gap: 10,
  },
  alertCardMobile: {
    width: '100%',
  },
  alertTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
  },
  alertValue: {
    fontSize: 28,
    fontWeight: '700',
    color: '#0f172a',
  },
  alertDescription: {
    fontSize: 13,
    color: '#334155',
  },
  alertLink: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1d4ed8',
  },
  splitSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
  },
  splitSectionMobile: {
    flexDirection: 'column',
  },
  panelCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },
  panelCardMobile: {
    width: '100%',
  },
  panelItem: {
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    paddingVertical: 10,
    gap: 4,
  },
  panelItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  panelItemTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0f172a',
  },
  panelItemDate: {
    fontSize: 12,
    color: '#64748b',
  },
  panelItemSubtitle: {
    fontSize: 13,
    color: '#475569',
  },
  panelItemNote: {
    fontSize: 13,
    color: '#334155',
  },
  emptyText: {
    fontSize: 13,
    color: '#475569',
  },
  toneWarning: {
    backgroundColor: '#fff7ed',
  },
  tonePositive: {
    backgroundColor: '#ecfdf3',
  },
  toneInfo: {
    backgroundColor: '#e0f2fe',
  },
  toneNeutral: {
    backgroundColor: '#f8fafc',
  },
});

export default AdminHomeView;

