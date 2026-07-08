import React, { useState } from 'react';
import { View, KeyboardAvoidingView, ScrollView, Platform, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import { useRouter } from 'expo-router';

import { API_BASE_URL } from '../../constants/apiConfig';
import TopNavbar from '../../components/Navigation/TopNavbar';
import BottomTabBar from '../../components/Navigation/BottomTabBar';
import JournalHeader from '../../components/Journal/JournalHeader';
import JournalInputCard from '../../components/Journal/JournalInputCard';
import JournalActions from '../../components/Journal/JournalActions';

export default function InputJournal() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  // Helper function to get today's date in DD/MM/YYYY for display only
  const getTodayDate = () => {
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const yyyy = today.getFullYear();
    return `${dd}/${mm}/${yyyy}`;
  };

  const handleSubmit = async () => {
    if (!title.trim() || !content.trim()) {
      Alert.alert('Error', 'Harap isi judul dan jurnal Anda');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const token = await SecureStore.getItemAsync('userToken');
      if (!token) {
        Alert.alert('Error', 'Sesi Anda telah habis. Silakan login kembali.');
        router.replace('/');
        return;
      }

      await axios.post(`${API_BASE_URL}/journal/`, {
        title: title,
        journal_text: content
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      
      // Clear input
      setTitle('');
      setContent('');
      Alert.alert('Success', 'Jurnal berhasil disimpan!');
      
      // Opsional: router.push('/history') setelah sukses
    } catch (error) {
      console.log("Error saving journal", error);
      Alert.alert('Error', error.response?.data?.message || 'Gagal menyimpan jurnal.');
      
      if (error.response?.status === 401) {
        await SecureStore.deleteItemAsync('userToken');
        router.replace('/');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <View className="px-4">
          <TopNavbar />
        </View>
        
        <ScrollView 
          contentContainerClassName="flex-grow px-4 pb-24 pt-2"
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Molekul: Header Khusus Jurnal */}
          <JournalHeader 
            title="Daily Journal Entry" 
            subtitle="Documenting your emotions and daily moments." 
          />

          {/* Organisme: Card Form Jurnal */}
          <JournalInputCard 
            title={title}
            setTitle={setTitle}
            content={content}
            setContent={setContent}
          />

          {/* Molekul: Aksi Tombol & Tanggal */}
          {isSubmitting ? (
            <View className="mt-6 items-center">
              <ActivityIndicator size="large" color="#3B82F6" />
            </View>
          ) : (
            <JournalActions 
              onSubmit={handleSubmit}
              dateString={getTodayDate()}
            />
          )}
        </ScrollView>
      </KeyboardAvoidingView>
      
      {/* Bottom Navigation */}

    </SafeAreaView>
  );
}
