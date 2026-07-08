import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';

export default function FeedbackCard({ title, suggestion }) {
  const [feedback, setFeedback] = useState(null); // 'up' or 'down'

  return (
    <View className="bg-white border border-gray-100 rounded-2xl p-4 mb-3">
      <View className="flex-row items-center mb-3">
        <View className="w-10 h-10 rounded-full items-center justify-center mr-3 bg-[#E3F2FD]">
          <Feather name="message-circle" size={20} color="#1565C0" />
        </View>
        <Text className="text-[15px] font-semibold text-gray-800 flex-1">
          {title || "Tips Keseimbangan Kerja"}
        </Text>
      </View>

      <Text className="text-[14px] text-gray-600 mb-4 leading-5">
        {suggestion}
      </Text>

      {feedback ? (
        <View className="bg-[#E8F5E9] p-3 rounded-lg flex-row items-center justify-center">
          <Feather name="heart" size={16} color="#2E7D32" />
          <Text className="text-[#2E7D32] text-[13px] font-medium ml-2">
            Terima kasih atas tanggapan Anda!
          </Text>
        </View>
      ) : (
        <View className="border-t border-gray-100 pt-3">
          <Text className="text-[12px] text-center text-gray-500 mb-2">
            Apakah saran ini memungkinkan dilakukan hari ini?
          </Text>
          <View className="flex-row justify-center space-x-4">
            <TouchableOpacity 
              className="px-4 py-2 bg-gray-50 rounded-lg flex-row items-center border border-gray-200"
              onPress={() => setFeedback('up')}
            >
              <Feather name="thumbs-up" size={16} color="#4B5563" />
              <Text className="ml-2 text-[13px] text-gray-600 font-medium">Ya</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              className="px-4 py-2 bg-gray-50 rounded-lg flex-row items-center border border-gray-200"
              onPress={() => setFeedback('down')}
            >
              <Feather name="thumbs-down" size={16} color="#4B5563" />
              <Text className="ml-2 text-[13px] text-gray-600 font-medium">Tidak</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}
