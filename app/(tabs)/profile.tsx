import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { User, MapPin, Globe, Bell, CircleHelp as HelpCircle, Settings, LogOut, ChevronRight, Smartphone } from 'lucide-react-native';
import { LanguageService } from '@/services/LanguageService';
import { StorageService } from '@/services/StorageService';

export default function ProfileScreen() {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [offlineMode, setOfflineMode] = useState(false);
  const [userData, setUserData] = useState({
    name: 'Rajesh Kumar',
    location: 'Bengaluru, Karnataka',
    farmSize: '5 acres',
    cropsGrown: ['Rice', 'Wheat', 'Sugarcane'],
    phoneNumber: '+91 98765 43210',
    experience: '15 years'
  });

  useEffect(() => {
    loadUserProfile();
  }, []);

  const loadUserProfile = async () => {
    try {
      const profile = await StorageService.getUserData();
      if (profile) {
        setUserData(prev => ({ ...prev, ...profile }));
        setCurrentLanguage(profile.language || 'en');
      }
    } catch (error) {
      console.error('Error loading profile:', error);
    }
  };

  const handleLanguageChange = async () => {
    const languages = [
      { code: 'en', name: 'English' },
      { code: 'hi', name: 'हिन्दी (Hindi)' },
      { code: 'kn', name: 'ಕನ್ನಡ (Kannada)' },
      { code: 'ta', name: 'தமிழ் (Tamil)' }
    ];

    Alert.alert(
      LanguageService.getText('selectLanguage', currentLanguage),
      '',
      languages.map(lang => ({
        text: lang.name,
        onPress: async () => {
          setCurrentLanguage(lang.code);
          await StorageService.saveUserData({
            ...userData,
            language: lang.code
          });
        }
      }))
    );
  };

  const handleLogout = () => {
    Alert.alert(
      LanguageService.getText('logout', currentLanguage),
      LanguageService.getText('logoutConfirmation', currentLanguage),
      [
        {
          text: LanguageService.getText('cancel', currentLanguage),
          style: 'cancel',
        },
        {
          text: LanguageService.getText('logout', currentLanguage),
          style: 'destructive',
          onPress: async () => {
            await StorageService.clearUserData();
            // Navigate to login screen
          }
        }
      ]
    );
  };

  const settingsSections = [
    {
      title: LanguageService.getText('preferences', currentLanguage),
      items: [
        {
          title: LanguageService.getText('language', currentLanguage),
          subtitle: LanguageService.getLanguageName(currentLanguage),
          icon: <Globe size={20} color="#6B7280" />,
          onPress: handleLanguageChange,
          showArrow: true
        },
        {
          title: LanguageService.getText('notifications', currentLanguage),
          subtitle: LanguageService.getText('pushNotifications', currentLanguage),
          icon: <Bell size={20} color="#6B7280" />,
          onPress: () => setNotificationsEnabled(!notificationsEnabled),
          showSwitch: true,
          switchValue: notificationsEnabled
        },
        {
          title: LanguageService.getText('offlineMode', currentLanguage),
          subtitle: LanguageService.getText('saveDataLocally', currentLanguage),
          icon: <Smartphone size={20} color="#6B7280" />,
          onPress: () => setOfflineMode(!offlineMode),
          showSwitch: true,
          switchValue: offlineMode
        }
      ]
    },
    {
      title: LanguageService.getText('support', currentLanguage),
      items: [
        {
          title: LanguageService.getText('help', currentLanguage),
          subtitle: LanguageService.getText('faqsAndSupport', currentLanguage),
          icon: <HelpCircle size={20} color="#6B7280" />,
          onPress: () => {},
          showArrow: true
        },
        {
          title: LanguageService.getText('settings', currentLanguage),
          subtitle: LanguageService.getText('appSettings', currentLanguage),
          icon: <Settings size={20} color="#6B7280" />,
          onPress: () => {},
          showArrow: true
        }
      ]
    }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>
            {LanguageService.getText('profile', currentLanguage)}
          </Text>
        </View>

        {/* User Info Card */}
        <View style={styles.userCard}>
          <View style={styles.avatarContainer}>
            <User size={40} color="#22C55E" />
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{userData.name}</Text>
            <View style={styles.userDetail}>
              <MapPin size={16} color="#6B7280" />
              <Text style={styles.userDetailText}>{userData.location}</Text>
            </View>
          </View>
        </View>

        {/* Farm Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {LanguageService.getText('farmInformation', currentLanguage)}
          </Text>
          
          <View style={styles.infoGrid}>
            <View style={styles.infoCard}>
              <Text style={styles.infoLabel}>
                {LanguageService.getText('farmSize', currentLanguage)}
              </Text>
              <Text style={styles.infoValue}>{userData.farmSize}</Text>
            </View>
            
            <View style={styles.infoCard}>
              <Text style={styles.infoLabel}>
                {LanguageService.getText('experience', currentLanguage)}
              </Text>
              <Text style={styles.infoValue}>{userData.experience}</Text>
            </View>
          </View>

          <View style={styles.cropsSection}>
            <Text style={styles.infoLabel}>
              {LanguageService.getText('cropsGrown', currentLanguage)}
            </Text>
            <View style={styles.cropsTags}>
              {userData.cropsGrown.map((crop, index) => (
                <View key={index} style={styles.cropTag}>
                  <Text style={styles.cropTagText}>{crop}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Settings Sections */}
        {settingsSections.map((section, sectionIndex) => (
          <View key={sectionIndex} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            
            <View style={styles.settingsCard}>
              {section.items.map((item, itemIndex) => (
                <TouchableOpacity
                  key={itemIndex}
                  style={[
                    styles.settingItem,
                    itemIndex < section.items.length - 1 && styles.settingItemBorder
                  ]}
                  onPress={item.onPress}
                  disabled={item.showSwitch}
                >
                  <View style={styles.settingLeft}>
                    {item.icon}
                    <View style={styles.settingText}>
                      <Text style={styles.settingTitle}>{item.title}</Text>
                      <Text style={styles.settingSubtitle}>{item.subtitle}</Text>
                    </View>
                  </View>
                  
                  <View style={styles.settingRight}>
                    {item.showSwitch && (
                      <Switch
                        value={item.switchValue}
                        onValueChange={item.onPress}
                        trackColor={{ false: '#E5E7EB', true: '#22C55E' }}
                        thumbColor={item.switchValue ? 'white' : '#F3F4F6'}
                      />
                    )}
                    {item.showArrow && (
                      <ChevronRight size={20} color="#9CA3AF" />
                    )}
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <LogOut size={20} color="#DC2626" />
          <Text style={styles.logoutText}>
            {LanguageService.getText('logout', currentLanguage)}
          </Text>
        </TouchableOpacity>

        {/* App Version */}
        <View style={styles.versionContainer}>
          <Text style={styles.versionText}>
            AgriAssist v1.0.0
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  userCard: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  avatarContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#F0FDF4',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 5,
  },
  userDetail: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userDetailText: {
    marginLeft: 5,
    fontSize: 14,
    color: '#6B7280',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 15,
  },
  infoGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  infoCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    flex: 1,
    marginHorizontal: 5,
    alignItems: 'center',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,
  },
  infoLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 5,
    textAlign: 'center',
  },
  infoValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    textAlign: 'center',
  },
  cropsSection: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,
  },
  cropsTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 10,
  },
  cropTag: {
    backgroundColor: '#F0FDF4',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 8,
  },
  cropTagText: {
    fontSize: 12,
    color: '#22C55E',
    fontWeight: '500',
  },
  settingsCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  settingItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingText: {
    marginLeft: 12,
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1F2937',
  },
  settingSubtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  settingRight: {
    marginLeft: 15,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginBottom: 20,
    paddingVertical: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FEE2E2',
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#DC2626',
    marginLeft: 8,
  },
  versionContainer: {
    alignItems: 'center',
    paddingBottom: 30,
  },
  versionText: {
    fontSize: 12,
    color: '#9CA3AF',
  },
});