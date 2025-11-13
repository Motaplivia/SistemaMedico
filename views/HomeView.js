// View: HomeView
// Tela inicial (home) do médico com um dashboard dinâmico

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useWindowDimensions,
} from 'react-native';

const formatTimeRange = (appointment) => {
  if (!appointment) {
    return '--:--';
  }

  const start = new Date(appointment.startTime);
  const end = new Date(start.getTime() + appointment.durationMinutes * 60000);

  const formatter = (date) => {
    if (Number.isNaN(date.getTime())) {
      return '--:--';
    }
    try {
      return date.toLocaleTimeString('pt-PT', {
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch (error) {
      return `${String(date.getHours()).padStart(2, '0')}:${String(
        date.getMinutes()
      ).padStart(2, '0')}`;
    }
  };

  return `${formatter(start)} - ${formatter(end)}`;
};

const formatRelativeTime = (dateString) => {
  if (!dateString) {
    return 'Data desconhecida';
  }
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) {
    return 'Data inválida';
  }
  const diffMs = Date.now() - date.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  if (diffHours < 1) {
    return 'há instantes';
  }
  if (diffHours < 24) {
    return `há ${diffHours}h`;
  }
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays === 1) {
    return 'há 1 dia';
  }
  if (diffDays < 7) {
    return `há ${diffDays} dias`;
  }
  const diffWeeks = Math.floor(diffDays / 7);
  return diffWeeks === 1 ? 'há 1 semana' : `há ${diffWeeks} semanas`;
};

const HomeView = ({ user, patientController, messageController, onNavigate }) => {
  const { width } = useWindowDimensions();
  const isSmallScreen = width < 768;

  const userName = user?.name || 'Dr. Marcos Sousa';

  const stats = patientController?.getDashboardStats() || {
    activePatientsCount: 12,
    totalInternments: 8,
    pendingValidationCount: 3,
    eligibleForDischargeCount: 2,
  };

  const pendingMessages = messageController?.getPendingMessages() || [];
  const pendingMessagesCount = pendingMessages.length || 5;

  const upcomingAppointments =
    patientController?.getUpcomingAppointments?.(user?.id) || [];
  const allPatients = patientController?.getAllPatients?.() || [];

  const nextAppointment = upcomingAppointments[0] || null;
  const totalAppointments = upcomingAppointments.length;
  const totalSlots = 8;
  const progressPercent = Math.min(
    Math.round((totalAppointments / totalSlots) * 100),
    100
  );

  const todayLabel = (() => {
    const now = new Date();
    try {
      return now
        .toLocaleDateString('pt-PT', {
          weekday: 'long',
          day: '2-digit',
          month: 'long',
        })
        .replace(/^\w/, (c) => c.toUpperCase());
    } catch (error) {
      const weekdays = [
        'Domingo',
        'Segunda-feira',
        'Terça-feira',
        'Quarta-feira',
        'Quinta-feira',
        'Sexta-feira',
        'Sábado',
      ];
      const months = [
        'janeiro',
        'fevereiro',
        'março',
        'abril',
        'maio',
        'junho',
        'julho',
        'agosto',
        'setembro',
        'outubro',
        'novembro',
        'dezembro',
      ];
      return `${weekdays[now.getDay()]}, ${String(
        now.getDate()
      ).padStart(2, '0')} de ${months[now.getMonth()]}`;
    }
  })();

  const heroMessage = nextAppointment
    ? `Próximo atendimento com ${nextAppointment.patientName} às ${
        formatTimeRange(nextAppointment).split(' - ')[0]
      }.`
    : 'Nenhum atendimento marcado para o restante do dia.';

  const recentAdmissions = allPatients
    .slice()
    .sort(
      (a, b) =>
        new Date(b.admissionDate || 0).getTime() -
        new Date(a.admissionDate || 0).getTime()
    )
    .slice(0, 3);

  const patientsForDischarge =
    patientController?.getEligibleForDischargePatients?.() || [];

  const quickActions = [
    {
      id: 'messages',
      text: `${pendingMessagesCount} mensagem${
        pendingMessagesCount !== 1 ? 's' : ''
      } aguardando resposta`,
      icon: '💬',
      route: 'mensagens',
    },
    {
      id: 'validation',
      text: `${stats.pendingValidationCount} validação${
        stats.pendingValidationCount !== 1 ? 'es' : ' '
      } pendente${stats.pendingValidationCount !== 1 ? 's' : ''}`,
      icon: '📝',
      route: 'validar-pacientes',
    },
    {
      id: 'discharge',
      text: `${stats.eligibleForDischargeCount} paciente${
        stats.eligibleForDischargeCount !== 1 ? 's' : ''
      } pronto${stats.eligibleForDischargeCount !== 1 ? 's' : ''} para alta`,
      icon: '✅',
      route: 'dar-alta',
    },
  ];

  const alertCards = [
    {
      id: 'alerts-validations',
      title: 'Validações Pendentes',
      description:
        stats.pendingValidationCount > 0
          ? `${stats.pendingValidationCount} pacientes aguardam confirmação`
          : 'Nenhuma pendência de validação',
      icon: '🩺',
      tone: stats.pendingValidationCount > 0 ? 'warning' : 'success',
      route: 'validar-pacientes',
    },
    {
      id: 'alerts-messages',
      title: 'Mensagens Recebidas',
      description:
        pendingMessagesCount > 0
          ? `${pendingMessagesCount} mensagens aguardam resposta`
          : 'Caixa de entrada vazia',
      icon: '💬',
      tone: pendingMessagesCount > 0 ? 'info' : 'success',
      route: 'mensagens',
    },
    {
      id: 'alerts-discharge',
      title: 'Altas Prioritárias',
      description:
        patientsForDischarge.length > 0
          ? `${patientsForDischarge.length} pacientes podem receber alta`
          : 'Nenhum paciente elegível agora',
      icon: '🚪',
      tone: patientsForDischarge.length > 0 ? 'primary' : 'neutral',
      route: 'dar-alta',
    },
  ];

  const handleNavigate = (route) => {
    if (onNavigate) {
      onNavigate(route);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View style={[styles.heroCard, isSmallScreen && styles.heroCardMobile]}>
          <View
            style={[styles.heroText, isSmallScreen && styles.heroTextMobile]}
          >
            <Text style={styles.heroGreeting}>Olá, {userName}</Text>
            <Text style={styles.heroDate}>{todayLabel}</Text>
            <Text style={styles.heroMessage}>{heroMessage}</Text>
          </View>
          <View
            style={[
              styles.heroSidebar,
              isSmallScreen && styles.heroSidebarMobile,
            ]}
          >
            <Text style={styles.heroCounter}>{totalAppointments}</Text>
            <Text style={styles.heroCounterLabel}>Atendimentos de hoje</Text>
            <View
              style={[
                styles.progressBar,
                isSmallScreen && styles.progressBarMobile,
              ]}
            >
              <View
                style={[styles.progressFill, { width: `${progressPercent}%` }]}
              />
            </View>
            <Text style={styles.progressLabel}>
              {totalAppointments} de {totalSlots} agendados
            </Text>
            <TouchableOpacity
              style={[styles.heroButton, isSmallScreen && styles.heroButtonMobile]}
              onPress={() => handleNavigate('gestao-pacientes')}
            >
              <Text style={styles.heroButtonText}>Ver agenda completa</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View
          style={[styles.cardsGrid, isSmallScreen && styles.cardsGridMobile]}
        >
          <TouchableOpacity
            style={[
              styles.card,
              isSmallScreen ? styles.cardMobile : styles.cardDesktop,
              styles.cardAccentPrimary,
            ]}
            onPress={() => handleNavigate('gestao-pacientes')}
          >
            <View style={styles.cardIcon}>
              <Text style={styles.iconText}>👥</Text>
            </View>
            <Text style={styles.cardTitle}>Pacientes Ativos</Text>
            <Text style={styles.cardValue}>{stats.activePatientsCount}</Text>
            <Text style={styles.cardSubtitle}>sob sua responsabilidade</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.card,
              isSmallScreen ? styles.cardMobile : styles.cardDesktop,
              styles.cardAccentSecondary,
            ]}
            onPress={() => handleNavigate('gestao-pacientes')}
          >
            <View style={styles.cardIcon}>
              <Text style={styles.iconText}>🏥</Text>
            </View>
            <Text style={styles.cardTitle}>Internamentos</Text>
            <Text style={styles.cardValue}>{stats.totalInternments}</Text>
            <Text style={styles.cardSubtitle}>casos acompanhados</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.card,
              isSmallScreen ? styles.cardMobile : styles.cardDesktop,
              styles.cardAccentInfo,
            ]}
            onPress={() => handleNavigate('mensagens')}
          >
            <View style={styles.cardIcon}>
              <Text style={styles.iconText}>💬</Text>
            </View>
            <Text style={styles.cardTitle}>Mensagens Pendentes</Text>
            <Text style={styles.cardValue}>{pendingMessagesCount}</Text>
            <Text style={styles.cardSubtitle}>aguardando resposta</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.card,
              isSmallScreen ? styles.cardMobile : styles.cardDesktop,
              styles.cardAccentWarning,
            ]}
            onPress={() => handleNavigate('validar-pacientes')}
          >
            <View style={styles.cardIcon}>
              <Text style={styles.iconText}>📝</Text>
            </View>
            <Text style={styles.cardTitle}>Validações</Text>
            <Text style={styles.cardValue}>{stats.pendingValidationCount}</Text>
            <Text style={styles.cardSubtitle}>a verificar hoje</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.alertsSection}>
          <Text style={styles.sectionTitle}>Alertas Prioritários</Text>
          <View
            style={[styles.alertsGrid, isSmallScreen && styles.alertsGridMobile]}
          >
            {alertCards.map((alert) => (
              <TouchableOpacity
                key={alert.id}
                style={[
                  styles.alertCard,
                  isSmallScreen ? styles.alertCardMobile : styles.alertCardDesktop,
                  styles[`tone${capitalize(alert.tone)}`],
                ]}
                onPress={() => handleNavigate(alert.route)}
              >
                <View style={styles.alertHeader}>
                  <Text style={styles.alertIcon}>{alert.icon}</Text>
                  <Text style={styles.alertTitle}>{alert.title}</Text>
                </View>
                <Text style={styles.alertDescription}>{alert.description}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.scheduleSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Próximos Atendimentos</Text>
            <Text style={styles.sectionSubtitle}>{todayLabel}</Text>
          </View>
          {upcomingAppointments.length > 0 ? (
            upcomingAppointments.map((appointment, index) => (
              <TouchableOpacity
                key={appointment.id}
                style={[
                  styles.scheduleItem,
                  index === upcomingAppointments.length - 1 &&
                    styles.scheduleItemLast,
                ]}
                onPress={() => handleNavigate('gestao-pacientes')}
              >
                <View style={styles.scheduleTimeBadge}>
                  <Text style={styles.scheduleTimeText}>
                    {formatTimeRange(appointment)}
                  </Text>
                </View>
                <View style={styles.scheduleInfo}>
                  <Text style={styles.schedulePatient}>
                    {appointment.patientName}
                  </Text>
                  <Text style={styles.scheduleMeta}>
                    {appointment.service} • {appointment.ward} - Leito{' '}
                    {appointment.bed}
                  </Text>
                  <Text style={styles.scheduleReason}>{appointment.reason}</Text>
                </View>
              </TouchableOpacity>
            ))
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateTitle}>
                Sem atendimentos programados
              </Text>
              <Text style={styles.emptyStateSubtitle}>
                Assim que novos atendimentos forem agendados, eles aparecerão
                aqui.
              </Text>
            </View>
          )}
        </View>

        <View style={styles.recentSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Admissões Recentes</Text>
            <TouchableOpacity
              onPress={() => handleNavigate('gestao-pacientes')}
            >
              <Text style={styles.linkText}>Ver todos</Text>
            </TouchableOpacity>
          </View>
          {recentAdmissions.length > 0 ? (
            recentAdmissions.map((patient) => (
              <TouchableOpacity
                key={patient.id}
                style={styles.recentItem}
                onPress={() => handleNavigate('gestao-pacientes')}
              >
                <View style={styles.recentBadge}>
                  <Text style={styles.recentBadgeText}>
                    {patient.name
                      ?.split(' ')
                      .map((part) => part[0])
                      .join('')
                      .slice(0, 2)
                      .toUpperCase() || 'PT'}
                  </Text>
                </View>
                <View style={styles.recentInfo}>
                  <Text style={styles.recentName}>{patient.name}</Text>
                  <Text style={styles.recentMeta}>
                    {patient.service} • Leito {patient.bed}
                  </Text>
                </View>
                <Text style={styles.recentTime}>
                  {formatRelativeTime(patient.admissionDate)}
                </Text>
              </TouchableOpacity>
            ))
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateTitle}>
                Nenhuma admissão recente
              </Text>
              <Text style={styles.emptyStateSubtitle}>
                Quando novos pacientes forem admitidos, você os verá por aqui.
              </Text>
            </View>
          )}
        </View>

        <View style={styles.quickActionsSection}>
          <Text style={styles.sectionTitle}>Atalhos de Produtividade</Text>
          <View
            style={[
              styles.actionsPills,
              isSmallScreen && styles.actionsPillsMobile,
            ]}
          >
            {quickActions.map((action) => (
              <TouchableOpacity
                key={action.id}
                style={[
                  styles.actionPill,
                  isSmallScreen && styles.actionPillMobile,
                ]}
                onPress={() => handleNavigate(action.route)}
              >
                <Text style={styles.actionIcon}>{action.icon}</Text>
                <Text style={styles.actionText}>{action.text}</Text>
              </TouchableOpacity>
            ))}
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
    backgroundColor: '#eef3ff',
  },
  content: {
    padding: 20,
    gap: 24,
  },
  heroCard: {
    backgroundColor: '#0f172a',
    borderRadius: 18,
    padding: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    overflow: 'hidden',
  },
  heroCardMobile: {
    flexDirection: 'column',
    gap: 20,
  },
  heroText: {
    flex: 1,
    gap: 8,
  },
  heroTextMobile: {
    width: '100%',
  },
  heroGreeting: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
  },
  heroDate: {
    fontSize: 15,
    color: '#cbd5f5',
    textTransform: 'capitalize',
  },
  heroMessage: {
    fontSize: 16,
    color: '#e2e8f0',
    marginTop: 6,
  },
  heroSidebar: {
    marginLeft: 24,
    alignItems: 'flex-end',
  },
  heroSidebarMobile: {
    alignItems: 'flex-start',
    marginLeft: 0,
    width: '100%',
  },
  heroCounter: {
    fontSize: 36,
    fontWeight: '700',
    color: '#38bdf8',
  },
  heroCounterLabel: {
    fontSize: 14,
    color: '#cbd5f5',
  },
  progressBar: {
    width: 180,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#1e293b',
    marginTop: 12,
    overflow: 'hidden',
  },
  progressBarMobile: {
    width: '100%',
    maxWidth: 280,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#38bdf8',
  },
  progressLabel: {
    fontSize: 12,
    color: '#94a3b8',
    marginTop: 6,
  },
  heroButton: {
    marginTop: 16,
    backgroundColor: '#38bdf8',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  heroButtonMobile: {
    alignSelf: 'stretch',
  },
  heroButtonText: {
    color: '#0f172a',
    fontWeight: '600',
    textAlign: 'center',
  },
  cardsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 15,
  },
  cardsGridMobile: {
    flexDirection: 'column',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
    gap: 10,
  },
  cardDesktop: {
    flexBasis: '48%',
  },
  cardMobile: {
    width: '100%',
  },
  cardIcon: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: 'rgba(255,255,255,0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: {
    fontSize: 24,
  },
  cardTitle: {
    fontSize: 14,
    color: '#f8fafc',
    fontWeight: '600',
  },
  cardValue: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
  },
  cardSubtitle: {
    fontSize: 13,
    color: '#e2e8f0',
  },
  cardAccentPrimary: {
    backgroundColor: '#2563eb',
  },
  cardAccentSecondary: {
    backgroundColor: '#6366f1',
  },
  cardAccentInfo: {
    backgroundColor: '#0ea5e9',
  },
  cardAccentWarning: {
    backgroundColor: '#f59e0b',
  },
  alertsSection: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 5,
    elevation: 2,
  },
  alertsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 16,
  },
  alertsGridMobile: {
    flexDirection: 'column',
  },
  alertCard: {
    borderRadius: 14,
    padding: 16,
    minHeight: 120,
  },
  alertCardDesktop: {
    flexBasis: '32%',
  },
  alertCardMobile: {
    width: '100%',
  },
  alertHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  alertIcon: {
    fontSize: 18,
  },
  alertTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0f172a',
  },
  alertDescription: {
    fontSize: 14,
    color: '#1f2937',
  },
  toneWarning: {
    backgroundColor: '#fff7ed',
  },
  toneSuccess: {
    backgroundColor: '#f0fdf4',
  },
  toneInfo: {
    backgroundColor: '#ecfeff',
  },
  tonePrimary: {
    backgroundColor: '#eef2ff',
  },
  toneNeutral: {
    backgroundColor: '#f8fafc',
  },
  scheduleSection: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 5,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0f172a',
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#64748b',
    textTransform: 'capitalize',
  },
  scheduleItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eef1f6',
    gap: 14,
  },
  scheduleItemLast: {
    borderBottomWidth: 0,
  },
  scheduleTimeBadge: {
    backgroundColor: '#e0f2fe',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  scheduleTimeText: {
    fontSize: 14,
    color: '#0369a1',
    fontWeight: '600',
  },
  scheduleInfo: {
    flex: 1,
    gap: 4,
  },
  schedulePatient: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
  },
  scheduleMeta: {
    fontSize: 13,
    color: '#475569',
  },
  scheduleReason: {
    fontSize: 14,
    color: '#1f2937',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    gap: 8,
  },
  emptyStateTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
  },
  emptyStateSubtitle: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
    maxWidth: 260,
  },
  recentSection: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 5,
    elevation: 2,
  },
  recentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eef1f6',
    gap: 16,
  },
  recentBadge: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#e0e7ff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  recentBadgeText: {
    color: '#4338ca',
    fontWeight: '700',
    fontSize: 16,
  },
  recentInfo: {
    flex: 1,
    gap: 4,
  },
  recentName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0f172a',
  },
  recentMeta: {
    fontSize: 13,
    color: '#475569',
  },
  recentTime: {
    fontSize: 12,
    color: '#94a3b8',
  },
  linkText: {
    color: '#2563eb',
    fontWeight: '600',
  },
  quickActionsSection: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 5,
    elevation: 2,
  },
  actionsPills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 12,
  },
  actionsPillsMobile: {
    flexDirection: 'column',
  },
  actionPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e0f2fe',
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 16,
    gap: 10,
  },
  actionPillMobile: {
    width: '100%',
    justifyContent: 'center',
  },
  actionIcon: {
    fontSize: 16,
  },
  actionText: {
    fontSize: 14,
    color: '#0f172a',
    fontWeight: '500',
  },
});

export default HomeView;

