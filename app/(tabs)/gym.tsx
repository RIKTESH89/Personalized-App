import React, { useState, useEffect } from 'react';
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
import { ArrowLeft, MapPin, Clock, Fuel, Moon, Music } from 'lucide-react-native';
import { useStrings } from '@/hooks/useStrings';

export default function GymScreen() {
  const router = useRouter();
  const { getScreenString, loading } = useStrings();
  const [timeToGym, setTimeToGym] = useState(35);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeToGym(prev => Math.max(0, prev - 1));
    }, 60000); // Update every minute

    return () => clearInterval(timer);
  }, []);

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
          <Text style={styles.headerTitle}>{getScreenString('gym', 'title', 'Gym Session')}</Text>
          <View style={{ width: 24 }} />
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Gym Location Card */}
          <LinearGradient
            colors={['#06B6D4', '#0891B2']}
            style={styles.card}
          >
            <View style={styles.gymLocationCard}>
              <View style={styles.locationRow}>
                <MapPin size={16} color="#EF4444" />
                <Text style={styles.cardTitle}>{getScreenString('gym', 'location.distance', 'Gym is 2.7 Km away')}</Text>
              </View>
              
              <View style={styles.locationRow}>
                <Clock size={16} color="#F59E0B" />
                <Text style={styles.cardTitle}>{getScreenString('gym', 'location.timeToStart', 'Your slot starts in {time} mins', { time: timeToGym })}</Text>
              </View>
            </View>
          </LinearGradient>

          {/* Bike Fuel Card */}
          <LinearGradient
            colors={['#F59E0B', '#D97706']}
            style={styles.card}
          >
            <View style={styles.cardHeader}>
              <Fuel size={20} color="white" />
              <Text style={styles.cardTitle}>{getScreenString('gym', 'bikeFuel.title', 'Bike Fuel is at 10%')}</Text>
            </View>
            <View style={styles.bulletPoints}>
              <Text style={styles.bulletPoint}>• {getScreenString('gym', 'bikeFuel.fillFuel', 'Fill fuel on the way to Gym')}</Text>
              <Text style={styles.bulletPoint}>• {getScreenString('gym', 'bikeFuel.nearestPump', 'Nearest Petrol Pump is 3.2 Kms')}</Text>
            </View>
          </LinearGradient>

          {/* Sleep Warning Card */}
          <View style={styles.sleepCard}>
            <View style={styles.sleepHeader}>
              <Moon size={20} color="#F59E0B" />
              <Text style={styles.sleepTitle}>{getScreenString('gym', 'sleepWarning.title', 'Less sleep yesterday')}</Text>
            </View>
            
            <Text style={styles.adviceTitle}>{getScreenString('gym', 'sleepWarning.adviceTitle', 'Avoid Gym injuries:')}</Text>
            <View style={styles.bulletPoints}>
              <Text style={styles.adviceBullet}>• {getScreenString('gym', 'sleepWarning.advice.noHeavyLifting', "Don't do heavy lifting")}</Text>
              <Text style={styles.adviceBullet}>• {getScreenString('gym', 'sleepWarning.advice.drinkWater', 'Keep drinking water')}</Text>
            </View>
          </View>

          {/* Music Suggestions */}
          <View style={styles.musicCard}>
            <LinearGradient
              colors={['#8B5CF6', '#7C3AED']}
              style={styles.musicHeader}
            >
              <View style={styles.cardHeader}>
                <Music size={20} color="white" />
                <Text style={styles.cardTitle}>{getScreenString('gym', 'musicSuggestions.title', 'Music Suggestions for Gym:')}</Text>
              </View>
            </LinearGradient>
            
            <View style={styles.songsRow}>
              <TouchableOpacity style={[styles.songButton, { backgroundColor: '#F59E0B' }]}>
                <Music size={16} color="white" />
                <Text style={styles.songLabel}>{getScreenString('gym', 'musicSuggestions.songs.song1', 'Song 1')}</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={[styles.songButton, { backgroundColor: '#EF4444' }]}>
                <Music size={16} color="white" />
                <Text style={styles.songLabel}>{getScreenString('gym', 'musicSuggestions.songs.song2', 'Song 2')}</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={[styles.songButton, { backgroundColor: '#8B5CF6' }]}>
                <Music size={16} color="white" />
                <Text style={styles.songLabel}>{getScreenString('gym', 'musicSuggestions.songs.song3', 'Song 3')}</Text>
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
  gymLocationCard: {
    gap: 8,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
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
  bulletPoints: {
    marginTop: 8,
  },
  bulletPoint: {
    color: 'white',
    fontSize: 14,
    marginBottom: 4,
  },
  sleepCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 15,
    padding: 16,
    marginBottom: 15,
  },
  sleepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  sleepTitle: {
    color: '#374151',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  adviceTitle: {
    color: '#374151',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  adviceBullet: {
    color: '#374151',
    fontSize: 14,
    marginBottom: 4,
  },
  musicCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    marginBottom: 20,
    overflow: 'hidden',
  },
  musicHeader: {
    padding: 16,
  },
  songsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 20,
    backgroundColor: 'rgba(139, 92, 246, 0.8)',
  },
  songButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  songLabel: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
    marginTop: 4,
  },
});