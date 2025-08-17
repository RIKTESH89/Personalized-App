import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
  Modal,
  FlatList,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { ChevronDown, Calendar, Briefcase, Dumbbell, ShoppingBag, Check } from 'lucide-react-native';
import { useStrings, User } from '@/hooks/useStrings';

export default function HomeScreen() {
  const router = useRouter();
  const { getScreenString, loading, switchUser, users, currentUserId } = useStrings();
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  
  const currentDate = new Date().toLocaleDateString('en-US', { 
    day: 'numeric',
    month: 'short' 
  });

  const handleUserSelect = (userId: string) => {
    switchUser(userId);
    setShowUserDropdown(false);
  };

  const renderUserItem = ({ item }: { item: User }) => (
    <TouchableOpacity
      style={styles.userItem}
      onPress={() => handleUserSelect(item.id)}
    >
      <Text style={styles.dropdownUserName}>{item.name}</Text>
      {currentUserId === item.id && (
        <Check size={20} color="#8B5CF6" />
      )}
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <LinearGradient
        colors={['#1F2937', '#374151']}
        style={styles.background}
      >
        {/* Header */}
        <View style={styles.header}>
          <LinearGradient
            colors={['#8B5CF6', '#7C3AED']}
            style={styles.userCard}
          >
            <View style={styles.userInfo}>
              <Text style={styles.userName}>{getScreenString('home', 'user.name', 'John Smith')}</Text>
              <Text style={styles.userDate}>{currentDate}</Text>
              <Text style={styles.weather}>{getScreenString('home', 'user.weather', 'Warm and beautiful day')}</Text>
            </View>
            <TouchableOpacity 
              style={styles.dropdownIcon}
              onPress={() => setShowUserDropdown(true)}
            >
              <ChevronDown size={24} color="white" />
            </TouchableOpacity>
          </LinearGradient>
        </View>

        <Text style={styles.subtitle}>{getScreenString('home', 'subtitle', 'Several recommendations as options to click on')}</Text>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => router.push('/work')}
          >
            <Calendar size={20} color="#6B7280" />
            <Text style={styles.actionButtonText}>{getScreenString('home', 'actions.officeMeetings', 'Office Meetings')}</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => router.push('/gym')}
          >
            <Dumbbell size={20} color="#6B7280" />
            <Text style={styles.actionButtonText}>{getScreenString('home', 'actions.goToGym', 'Go to Gym')}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <View style={styles.partyIcon}>
              <Text style={styles.partyEmoji}>🎉</Text>
            </View>
            <Text style={styles.actionButtonText}>{getScreenString('home', 'actions.lateNightParty', 'Late night club party')}</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.bottomText}>{getScreenString('home', 'bottomText', 'Click on these buttons to open new screen')}</Text>

        {/* Mode Buttons */}
        <View style={styles.modeButtons}>
          <TouchableOpacity 
            style={[styles.modeButton, styles.workMode]}
            onPress={() => router.push('/work')}
          >
            <Briefcase size={20} color="white" />
            <Text style={styles.modeButtonText}>{getScreenString('home', 'modes.work', 'Work')}</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.modeButton, styles.shoppingMode]}
            onPress={() => router.push('/shopping')}
          >
            <ShoppingBag size={20} color="white" />
            <Text style={styles.modeButtonText}>{getScreenString('home', 'modes.shopping', 'Shopping')}</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.modeButton, styles.exerciseMode]}
            onPress={() => router.push('/gym')}
          >
            <Dumbbell size={20} color="white" />
            <Text style={styles.modeButtonText}>{getScreenString('home', 'modes.exercise', 'Exercise')}</Text>
          </TouchableOpacity>
        </View>

        {/* User Selection Modal */}
        <Modal
          visible={showUserDropdown}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setShowUserDropdown(false)}
        >
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={() => setShowUserDropdown(false)}
          >
            <View style={styles.dropdownContainer}>
              <LinearGradient
                colors={['#8B5CF6', '#7C3AED']}
                style={styles.dropdownHeader}
              >
                <Text style={styles.dropdownTitle}>Select User</Text>
              </LinearGradient>
              <FlatList
                data={users}
                renderItem={renderUserItem}
                keyExtractor={(item) => item.id}
                style={styles.userList}
              />
            </View>
          </TouchableOpacity>
        </Modal>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1F2937',
  },
  loadingText: {
    color: 'white',
    fontSize: 16,
  },
  background: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  header: {
    marginBottom: 20,
  },
  userCard: {
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  userDate: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 16,
    marginBottom: 4,
  },
  weather: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 14,
  },
  dropdownIcon: {
    marginLeft: 10,
  },
  subtitle: {
    color: '#9CA3AF',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
    fontStyle: 'italic',
  },
  actionButtons: {
    marginBottom: 40,
  },
  actionButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 15,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButtonText: {
    color: '#374151',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 12,
  },
  partyIcon: {
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  partyEmoji: {
    fontSize: 16,
  },
  bottomText: {
    color: '#9CA3AF',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 30,
  },
  modeButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },
  modeButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  workMode: {
    backgroundColor: '#EC4899',
  },
  shoppingMode: {
    backgroundColor: '#06B6D4',
  },
  exerciseMode: {
    backgroundColor: '#F59E0B',
  },
  modeButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dropdownContainer: {
    backgroundColor: 'white',
    borderRadius: 15,
    width: '80%',
    maxHeight: '60%',
    overflow: 'hidden',
  },
  dropdownHeader: {
    padding: 16,
    alignItems: 'center',
  },
  dropdownTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  userList: {
    maxHeight: 300,
  },
  userItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  dropdownUserName: {
    fontSize: 16,
    color: '#374151',
    fontWeight: '500',
  },
});