// View: Sidebar
// Componente visual da barra lateral de navegação

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

const Sidebar = ({
  user,
  menuItems,
  currentRoute,
  onNavigate,
  onLogout,
  onSwitchToPatient,
  onSwitchToAdmin,
}) => {
  const initials = user?.initials || user?.getInitials?.() || '';

  return (
    <View style={styles.sidebar}>
      <ScrollView style={styles.scrollView}>
        {/* User Profile Section */}
        <View style={styles.userProfile}>
          <View style={styles.userAvatar}>
            <Text style={styles.userAvatarText}>{initials}</Text>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{user?.name || ''}</Text>
            <Text style={styles.userEmail}>{user?.email || ''}</Text>
          </View>
        </View>

        {/* Navigation Menu */}
        <View style={styles.menu}>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.menuItem,
                item.active && styles.menuItemActive,
              ]}
              onPress={() => onNavigate(item.route)}
            >
              <Text
                style={[
                  styles.menuItemText,
                  item.active && styles.menuItemTextActive,
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Switch Mode Buttons */}
        {onSwitchToPatient && (
          <TouchableOpacity style={styles.switchButton} onPress={onSwitchToPatient}>
            <Text style={styles.switchButtonText}>Modo Paciente</Text>
          </TouchableOpacity>
        )}

        {onSwitchToAdmin && (
          <TouchableOpacity style={styles.adminButton} onPress={onSwitchToAdmin}>
            <Text style={styles.adminButtonText}>Modo Admin</Text>
          </TouchableOpacity>
        )}

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={onLogout}>
          <Text style={styles.logoutText}>Sair</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  sidebar: {
    width: 280,
    backgroundColor: '#fff',
    borderRightWidth: 1,
    borderRightColor: '#e0e0e0',
  },
  scrollView: {
    flex: 1,
    paddingTop: 30,
  },
  userProfile: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#e3f2fd',
    marginBottom: 10,
  },
  userAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  userAvatarText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: '#666',
  },
  menu: {
    paddingHorizontal: 10,
    paddingTop: 25,
    paddingBottom: 10,
  },
  menuItem: {
    paddingVertical: 12,
    paddingHorizontal: 15,
    marginVertical: 2,
    borderRadius: 8,
  },
  menuItemActive: {
    backgroundColor: '#e3f2fd',
  },
  menuItemText: {
    fontSize: 16,
    color: '#000',
  },
  menuItemTextActive: {
    fontWeight: '600',
    color: '#1976d2',
  },
  switchButton: {
    marginTop: 20,
    marginHorizontal: 10,
    paddingVertical: 12,
    paddingHorizontal: 15,
    alignItems: 'center',
    backgroundColor: '#4caf50',
    borderRadius: 8,
  },
  switchButtonText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
  },
  adminButton: {
    marginTop: 10,
    marginHorizontal: 10,
    paddingVertical: 12,
    paddingHorizontal: 15,
    alignItems: 'center',
    backgroundColor: '#1976d2',
    borderRadius: 8,
  },
  adminButtonText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
  },
  logoutButton: {
    marginTop: 10,
    marginHorizontal: 10,
    paddingVertical: 12,
    paddingHorizontal: 15,
    alignItems: 'center',
  },
  logoutText: {
    fontSize: 16,
    color: '#d32f2f',
    fontWeight: '600',
  },
});

export default Sidebar;

