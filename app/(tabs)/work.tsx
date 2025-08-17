import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { ArrowLeft, MapPin, ChartBar as BarChart3, Calendar, Droplets } from 'lucide-react-native';
import { useStrings } from '@/hooks/useStrings';

export default function WorkScreen() {
  const router = useRouter();
  const { getScreenString, getCommonString, loading } = useStrings();
  const [waterIntake, setWaterIntake] = useState(0);

  const handleWaterClick = () => {
    setWaterIntake(prev => prev + 1);
  };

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
          <TouchableOpacity onPress={() => router.back()}>
            <ArrowLeft size={24} color="white" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{getScreenString('work', 'title', 'Work Mode')}</Text>
          <View style={{ width: 24 }} />
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Reaching Work Card */}
          <LinearGradient
            colors={['#06B6D4', '#0891B2']}
            style={styles.card}
          >
            <View style={styles.cardHeader}>
              <MapPin size={20} color="white" />
              <Text style={styles.cardTitle}>{getScreenString('work', 'reachingWork.title', 'Reaching work')}</Text>
            </View>
            <Text style={styles.timeIndicator}>{getScreenString('work', 'reachingWork.time', 'In 15 mins')}</Text>
          </LinearGradient>

          {/* Progress Tracking Card */}
          <LinearGradient
            colors={['#F59E0B', '#D97706']}
            style={styles.card}
          >
            <View style={styles.cardHeader}>
              <BarChart3 size={20} color="white" />
              <Text style={styles.cardTitle}>{getScreenString('work', 'progressTracking.title', 'Reminder to track progress at work')}</Text>
            </View>
            <View style={styles.bulletPoints}>
              <Text style={styles.bulletPoint}>• {getScreenString('work', 'progressTracking.emails', '6 emails pending')}</Text>
              <Text style={styles.bulletPoint}>• {getScreenString('work', 'progressTracking.tickets', '7 Jira tickets (In progress)')}</Text>
            </View>
          </LinearGradient>

          {/* College Party Card */}
          <LinearGradient
            colors={['#EC4899', '#BE185D']}
            style={styles.card}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.partyEmoji}>🎉</Text>
              <Text style={styles.cardTitle}>{getScreenString('work', 'collegeParty.title', 'College party at 7 PM')}</Text>
            </View>
            <View style={styles.bulletPoints}>
              <Text style={styles.bulletPoint}>• {getScreenString('work', 'collegeParty.pickDress', 'Pick dress for today')}</Text>
              <Text style={styles.bulletPoint}>• {getScreenString('work', 'collegeParty.traffic', 'Traffic will be moderate')}</Text>
            </View>
          </LinearGradient>

          {/* Work Apps */}
          <View style={styles.appsCard}>
            <LinearGradient
              colors={['#8B5CF6', '#7C3AED']}
              style={styles.appsHeader}
            >
              <View style={styles.cardHeader}>
                <View style={styles.appsIcon}>
                  <Text style={styles.appsEmoji}>📱</Text>
                </View>
                <Text style={styles.cardTitle}>{getScreenString('work', 'workApps.title', 'Work Apps:')}</Text>
              </View>
            </LinearGradient>
            
            <View style={styles.appsRow}>
              <TouchableOpacity style={[styles.appButton, { backgroundColor: '#F59E0B' }]}>
                <Text style={styles.appText}>📧</Text>
                <Text style={styles.appLabel}>{getScreenString('work', 'workApps.apps.shub', 'SHUB')}</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={[styles.appButton, { backgroundColor: '#EF4444' }]}>
                <Text style={styles.appText}>📊</Text>
                <Text style={styles.appLabel}>{getScreenString('work', 'workApps.apps.retails', 'RETAILS')}</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={[styles.appButton, { backgroundColor: '#F59E0B' }]}>
                <Text style={styles.appText}>📥</Text>
                <Text style={styles.appLabel}>{getScreenString('work', 'workApps.apps.inbox', 'INBOX')}</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Care Yourself Card */}
          <View style={styles.careCard}>
            <View style={styles.careHeader}>
              <Text style={styles.careEmoji}>❤️</Text>
              <Text style={styles.careTitle}>{getScreenString('work', 'careYourself.title', 'Care yourself:')}</Text>
            </View>
            
            <View style={styles.jokeSection}>
              <Text style={styles.jokeLabel}>{getScreenString('work', 'careYourself.joke.label', 'Joke:')}</Text>
              <Text style={styles.jokeText}>{getScreenString('work', 'careYourself.joke.text', 'When chemists die, we barium.')}</Text>
            </View>

            <View style={styles.careButtons}>
              <TouchableOpacity 
                style={[styles.careButton, styles.waterButton]}
                onPress={handleWaterClick}
              >
                <Droplets size={16} color="white" />
                <Text style={styles.careButtonText}>
                  {getScreenString('work', 'careYourself.buttons.water', 'Water')} {waterIntake > 0 ? `(${waterIntake})` : ''}
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={[styles.careButton, styles.stretchButton]}>
                <Text style={styles.stretchEmoji}>🤸</Text>
                <Text style={styles.careButtonText}>{getScreenString('work', 'careYourself.buttons.stretch', 'Stretch')}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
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
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#8B5CF6',
  },
  headerTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  card: {
    borderRadius: 15,
    padding: 16,
    marginBottom: 15,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
    flex: 1,
  },
  timeIndicator: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'right',
  },
  bulletPoints: {
    marginTop: 8,
  },
  bulletPoint: {
    color: 'white',
    fontSize: 14,
    marginBottom: 4,
  },
  partyEmoji: {
    fontSize: 16,
    width: 20,
    textAlign: 'center',
  },
  appsCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    marginBottom: 15,
    overflow: 'hidden',
  },
  appsHeader: {
    padding: 16,
  },
  appsIcon: {
    width: 20,
    alignItems: 'center',
  },
  appsEmoji: {
    fontSize: 16,
  },
  appsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 20,
    backgroundColor: 'rgba(139, 92, 246, 0.8)',
  },
  appButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  appText: {
    fontSize: 20,
    marginBottom: 2,
  },
  appLabel: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  careCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 15,
    padding: 16,
    marginBottom: 20,
  },
  careHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  careEmoji: {
    fontSize: 16,
    marginRight: 8,
  },
  careTitle: {
    color: '#374151',
    fontSize: 16,
    fontWeight: '600',
  },
  jokeSection: {
    marginBottom: 16,
  },
  jokeLabel: {
    color: '#374151',
    fontSize: 14,
    fontStyle: 'italic',
    marginBottom: 4,
  },
  jokeText: {
    color: '#374151',
    fontSize: 14,
  },
  careButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  careButton: {
    flex: 0.48,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  waterButton: {
    backgroundColor: '#06B6D4',
  },
  stretchButton: {
    backgroundColor: '#F59E0B',
  },
  careButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  stretchEmoji: {
    fontSize: 14,
    marginRight: 2,
  },
});