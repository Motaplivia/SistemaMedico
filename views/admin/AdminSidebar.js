// View: AdminSidebar
// Sidebar de navegação do administrador

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

const AdminSidebar = ({ user, menuItems, currentRoute, onNavigate, onLogout }) => {
  const initials = user?.initials || user?.getInitials?.() || 'CM';
  const userName = user?.name || 'Sr. Claudio Sousa';
  const userRole = user?.role || 'Administrador Geral';

  return (
    <View style={styles.sidebar}>
      <ScrollView style={styles.scrollView}>
        {/* User Profile Section */}
        <View style={styles.userProfile}>
          <View style={styles.userAvatar}>
            <Text style={styles.userAvatarText}>{initials}</Text>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{userName}</Text>
            <Text style={styles.userRole}>{userRole}</Text>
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
  userRole: {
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
  logoutButton: {
    marginTop: 20,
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

export default AdminSidebar;



