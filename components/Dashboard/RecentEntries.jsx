import React from 'react';
import { View, Text } from 'react-native';
import { Feather } from '@expo/vector-icons';

export default function RecentEntries({ entries }) {
  if (!entries || entries.length === 0) {
    return (
      <View className="bg-[#F8F8F8] border border-gray-200 rounded-2xl mx-4 p-4 mt-2 mb-6 items-center">
        <Text className="text-gray-500">No recent entries found.</Text>
      </View>
    );
  }

  // Mapping backend data ke format yang dibutuhkan UI
  const entriesData = entries.map((entry) => {
    let statusBg, statusColor, statusTextClass, statusIcon;

    if (entry.burnout_label === 'Burnout') {
      statusBg = 'bg-[#F9E8E8]';
      statusColor = '#D9534F';
      statusTextClass = 'text-[#D9534F]';
      statusIcon = 'alert-triangle';
    } else if (entry.burnout_label === 'At risk') {
      statusBg = 'bg-[#FFF6E5]';
      statusColor = '#F5A623';
      statusTextClass = 'text-[#F5A623]';
      statusIcon = 'activity';
    } else {
      statusBg = 'bg-[#E6F0EB]';
      statusColor = '#276749';
      statusTextClass = 'text-[#276749]';
      statusIcon = 'check-circle';
    }

    let sentimentColor = 'text-[#276749]'; // default green (positive)
    if (entry.sentiment < -0.1) sentimentColor = 'text-[#D9534F]'; // red (negative)
    else if (entry.sentiment < 0.2) sentimentColor = 'text-[#F5A623]'; // yellow/orange (neutral)

    // Helper untuk memformat tanggal (YYYY-MM-DD to DD-MM-YYYY)
    const dateObj = new Date(entry.createdAt);
    const dateFormatted = `${('0' + dateObj.getDate()).slice(-2)}-${('0' + (dateObj.getMonth() + 1)).slice(-2)}-${dateObj.getFullYear()}`;

    return {
      id: entry._id,
      status: entry.burnout_label || 'Safe',
      statusBg,
      statusColor,
      statusTextClass,
      statusIcon,
      description: entry.journal_text?.length > 100 ? entry.journal_text.substring(0, 100) + '...' : entry.journal_text,
      date: dateFormatted,
      sentiment: entry.sentiment !== undefined ? entry.sentiment.toFixed(2) : '-',
      sentimentColor
    };
  });

  return (
    <View className="bg-[#F8F8F8] border border-gray-200 rounded-2xl mx-4 p-4 mt-2 mb-6">
      <Text className="text-base text-gray-800 font-medium mb-4">
        Recent Journal Entries
      </Text>
      
      {/* Divider */}
      <View className="h-[1px] bg-gray-200 mb-4 -mx-4" />

      {entriesData.map((entry, index) => (
        <View 
          key={entry.id} 
          className={`flex-row items-start ${index !== entriesData.length - 1 ? 'mb-6' : ''}`}
        >
          {/* Left Column: Badge */}
          <View className="w-24 mr-3 items-start pt-1">
            <View className={`flex-row items-center px-2 py-1.5 rounded-full ${entry.statusBg}`}>
              <Feather name={entry.statusIcon} size={12} color={entry.statusColor} style={{ marginRight: 4 }} />
              <Text className={`text-[10px] font-bold ${entry.statusTextClass}`}>{entry.status}</Text>
            </View>
          </View>

          {/* Right Column: Content */}
          <View className="flex-1">
            <Text className="text-gray-600 text-xs leading-relaxed mb-3">
              {entry.description}
            </Text>
            <View className="flex-row items-center">
              <Text className="text-gray-400 text-[11px]">{entry.date}</Text>
              <Text className={`text-[11px] font-medium ml-4 ${entry.sentimentColor}`}>
                sentiment: {entry.sentiment}
              </Text>
            </View>
          </View>

        </View>
      ))}
    </View>
  );
}
