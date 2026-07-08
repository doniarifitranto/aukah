import axios from 'axios';
import { useFocusEffect, useRouter } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import { useCallback, useState } from 'react';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Import komponen atom
import PageTitle from '../../components/Dashboard/PageTitle';
import RecentEntries from '../../components/Dashboard/RecentEntries';
import RecommendationActivities from '../../components/Dashboard/RecommendationActivities';
import StatsGrid from '../../components/Dashboard/StatsGrid';
import TopNavbar from '../../components/Navigation/TopNavbar';
import { API_BASE_URL } from '../../constants/apiConfig';

export default function HomeScreen() {
  const router = useRouter();
  const [statsData, setStatsData] = useState(null);
  const [recentEntries, setRecentEntries] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchDashboardData = async () => {
    setIsLoading(true);
    try {
      const token = await SecureStore.getItemAsync('userToken');
      if (!token) {
        router.replace('/');
        return;
      }

      // Gunakan Promise.all untuk mengambil data stats dan recent journals secara bersamaan
      const [statsRes, journalsRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/journal/dashboard/stats`, {
          headers: { Authorization: `Bearer ${token}` }
        }),
        axios.get(`${API_BASE_URL}/journal/?limit=2`, {
          headers: { Authorization: `Bearer ${token}` }
        })
      ]);

      setStatsData(statsRes.data);
      if (journalsRes.data && journalsRes.data.journals) {
        setRecentEntries(journalsRes.data.journals);
      }
    } catch (error) {
      console.log('Error fetching dashboard data:', error);
      if (error.response?.status === 401) {
        await SecureStore.deleteItemAsync('userToken');
        router.replace('/');
      }
    } finally {
      setIsLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchDashboardData();
    }, [])
  );

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-4 flex-1">
        <TopNavbar />

        <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
          <PageTitle
            title="Dashboard"
            subtitle="Your well being overview based on your entries"
          />

          {isLoading ? (
            <View className="items-center py-10 mt-10">
              <ActivityIndicator size="large" color="#3B82F6" />
              <Text className="text-gray-500 mt-4">Loading your data...</Text>
            </View>
          ) : (
            <>
              <View className="-mx-4">
                <StatsGrid data={statsData} />
              </View>
              <View className="-mx-4">
                <RecentEntries entries={recentEntries} />
              </View>
              <View className="-mx-4">
                <RecommendationActivities />
                {/* {(() => {
                  let status = 'Healthy';
                  const prob = statsData?.burnout_probability;
                  if (prob !== null && prob !== undefined) {
                    if (prob >= 70) status = 'Burnout';
                    else if (prob >= 35) status = 'At risk';
                  }
                  return <RecommendationActivities currentStatus={status} />;
                })()} */}
              </View>
            </>
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
