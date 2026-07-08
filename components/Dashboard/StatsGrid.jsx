import React from 'react';
import { View, Text } from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';

export default function StatsGrid({ data }) {
  // Jika belum ada data, tampilkan placeholder/loading
  if (!data) return null;

  // Mapping respons API ke format yang dibutuhkan UI
  const statData = [
    {
      id: 1,
      title: 'Total Journal',
      value: data.total_journal?.toString() || '0',
      trend: data.has_data_7d ? `Data for this week` : 'No data this week',
      trendColorClass: 'text-[#276749]',
      trendColorHex: '#276749',
      icon: 'book-open',
      iconColor: '#276749',
      iconBgClass: 'bg-[#E6F0EB]', 
    },
    {
      id: 2,
      title: 'Burnout Probability',
      value: data.burnout_probability !== null ? `${data.burnout_probability}%` : '-',
      trend: data.burnout_change_this_week !== null 
              ? `${data.burnout_change_this_week > 0 ? '+' : ''}${data.burnout_change_this_week.toFixed(2)}% this week`
              : 'Not enough data',
      trendColorClass: data.burnout_change_this_week > 0 ? 'text-[#D9534F]' : 'text-[#276749]',
      trendColorHex: data.burnout_change_this_week > 0 ? '#D9534F' : '#276749',
      icon: 'activity',
      iconColor: '#D9534F',
      iconBgClass: 'bg-[#F9E8E8]', 
      trendIcon: data.burnout_change_this_week > 0 ? 'arrow-up-right' : 'arrow-down-right'
    },
    {
      id: 3,
      title: 'Current Streak',
      value: `${data.current_streak || 0} days`,
      trend: data.current_streak > 0 ? 'Keep it up!' : 'Start journaling',
      trendColorClass: 'text-[#276749]',
      trendColorHex: '#276749',
      icon: 'fire',
      iconColor: '#276749',
      iconBgClass: 'bg-[#E6F0EB]',
      trendIcon: 'trending-up',
      IconComponent: MaterialCommunityIcons
    },
    {
      id: 4,
      title: 'Avg Sentiment',
      value: data.avg_sentiment_30d !== null ? data.avg_sentiment_30d.toFixed(2) : '-',
      trend: data.sentiment_trend === 'improving' ? 'Improving 30d' 
             : data.sentiment_trend === 'declining' ? 'Declining 30d' 
             : 'Stable 30d',
      trendColorClass: data.sentiment_trend === 'improving' ? 'text-[#276749]' : 'text-[#F5A623]',
      trendColorHex: data.sentiment_trend === 'improving' ? '#276749' : '#F5A623',
      icon: 'bar-chart-2',
      iconColor: '#F5A623',
      iconBgClass: 'bg-[#FFF6E5]', 
      trendIcon: data.sentiment_trend === 'improving' ? 'trending-up' : data.sentiment_trend === 'declining' ? 'trending-down' : 'minus'
    }
  ];

  return (
    <View className="flex-row flex-wrap justify-between px-4 mt-4">
      {statData.map((item) => {
        const Icon = item.IconComponent || Feather;
        return (
          <View 
            key={item.id} 
            className="w-[48%] bg-[#F8F8F8] border border-gray-200 rounded-2xl py-5 px-3 mb-4"
          >
            <Text className="text-[14px] text-gray-600 font-semibold mb-4 text-center">
              {item.title}
            </Text>
            <View className="flex-row items-center justify-center mb-4">
              <View className={`w-10 h-10 rounded-full items-center justify-center mr-3 ${item.iconBgClass}`}>
                <Icon name={item.icon} size={20} color={item.iconColor} />
              </View>
              <Text className="text-3xl font-bold text-gray-800">{item.value}</Text>
            </View>
            <View className="flex-row items-center justify-center">
              {item.trendIcon && (
                <Feather 
                  name={item.trendIcon} 
                  size={14} 
                  color={item.trendColorHex} 
                  style={{ marginRight: 4 }} 
                />
              )}
              <Text className={`text-[12px] font-semibold ${item.trendColorClass}`}>
                {item.trend}
              </Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}