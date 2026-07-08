import React, { useState, useCallback } from 'react';
import { View, ScrollView, Alert, ActivityIndicator, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import { useRouter, useFocusEffect } from 'expo-router';

import { API_BASE_URL } from '../../constants/apiConfig';
import TopNavbar from '../../components/Navigation/TopNavbar';
import BottomTabBar from '../../components/Navigation/BottomTabBar';
import JournalHeader from '../../components/Journal/JournalHeader';
import HistoryFilter from '../../components/History/HistoryFilter';
import HistoryCard from '../../components/History/HistoryCard';

export default function HistoryPage() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState('All');
  const [expandedId, setExpandedId] = useState(null);
  const [historyData, setHistoryData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchHistory = async (filter) => {
    setIsLoading(true);
    try {
      const token = await SecureStore.getItemAsync('userToken');
      if (!token) {
        router.replace('/');
        return;
      }

      const params = {};
      if (filter && filter !== 'All') {
        params.label = filter;
      }

      const response = await axios.get(`${API_BASE_URL}/journal/`, {
        headers: { Authorization: `Bearer ${token}` },
        params
      });

      if (response.data && response.data.journals) {
        const mappedData = response.data.journals.map(item => {
          // Format date DD-MM-YYYY
          const dateObj = new Date(item.createdAt);
          const dd = String(dateObj.getDate()).padStart(2, '0');
          const mm = String(dateObj.getMonth() + 1).padStart(2, '0');
          const yyyy = dateObj.getFullYear();
          const formattedDate = `${dd}-${mm}-${yyyy}`;

          return {
            id: item._id,
            date: formattedDate,
            title: item.title,
            sentiment: item.sentiment?.toString() || '0',
            content: item.journal_text,
            status: item.burnout_label || 'Healthy',
            percentage: `${item.burnout_percentage || 0}%`,
          };
        });
        setHistoryData(mappedData);
      }
    } catch (error) {
      console.log('Error fetching history:', error);
      if (error.response?.status === 401) {
        await SecureStore.deleteItemAsync('userToken');
        router.replace('/');
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch data every time the screen comes into focus or filter changes
  useFocusEffect(
    useCallback(() => {
      fetchHistory(activeFilter);
    }, [activeFilter])
  );

  const handleFilterPress = (kategori) => {
    setActiveFilter(kategori);
  };

  const toggleExpand = (id) => {
    if (expandedId === id) {
      setExpandedId(null);
    } else {
      setExpandedId(id);
    }
  };

  const handleEdit = (id) => {
    console.log('Edit pressed for id:', id);
    Alert.alert('Info', 'Fitur Edit akan segera hadir.');
  };

  const handleDelete = (id) => {
    Alert.alert('Hapus Jurnal', 'Apakah Anda yakin ingin menghapus jurnal ini?', [
      { text: 'Batal', style: 'cancel' },
      { 
        text: 'Hapus', 
        style: 'destructive', 
        onPress: async () => {
          try {
            const token = await SecureStore.getItemAsync('userToken');
            await axios.delete(`${API_BASE_URL}/journal/${id}`, {
              headers: { Authorization: `Bearer ${token}` }
            });
            Alert.alert('Sukses', 'Jurnal berhasil dihapus');
            fetchHistory(activeFilter);
          } catch (error) {
            console.log('Error deleting journal:', error);
            Alert.alert('Error', 'Gagal menghapus jurnal');
          }
        }
      }
    ]);
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-4">
        {/* Header - Asumsi showSearch props bisa dipakai / tidak merusak styling Navbar default */}
        <TopNavbar showSearch={false} />
      </View>
      
      <ScrollView 
        contentContainerClassName="pb-24 pt-2"
        showsVerticalScrollIndicator={false}
      >
        <View className="px-4">
          <JournalHeader 
            title="Daily Journal History" 
            subtitle="Documenting your emotions and daily moments." 
          />
        </View>

        <HistoryFilter 
          activeFilter={activeFilter} 
          onFilterPress={handleFilterPress} 
        />

        <View className="px-4 mt-2">
          {isLoading ? (
            <View className="items-center py-10">
              <ActivityIndicator size="large" color="#3B82F6" />
            </View>
          ) : historyData.length === 0 ? (
            <View className="items-center py-10">
              <Text className="text-gray-500 text-base">Tidak ada jurnal ditemukan.</Text>
            </View>
          ) : (
            historyData.map((item) => (
              <HistoryCard
                key={item.id}
                data={item}
                isExpanded={expandedId === item.id}
                onToggle={toggleExpand}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))
          )}
        </View>
      </ScrollView>

      {/* Navigasi Bawah */}

    </SafeAreaView>
  );
}
