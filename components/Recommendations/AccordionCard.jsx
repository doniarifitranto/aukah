import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';

export default function AccordionCard({ title, description, icon }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <View className="bg-white border border-gray-100 rounded-2xl p-4 mb-3 overflow-hidden">
      <TouchableOpacity 
        className="flex-row items-center"
        onPress={() => setIsOpen(!isOpen)}
        activeOpacity={0.7}
      >
        <View className="w-10 h-10 rounded-full items-center justify-center mr-3 bg-[#FFF3E0]">
          <Feather name={icon || "book-open"} size={20} color="#E65100" />
        </View>
        <Text className="text-[15px] font-semibold text-gray-800 flex-1">
          {title}
        </Text>
        <Feather name={isOpen ? "chevron-up" : "chevron-down"} size={20} color="#9CA3AF" />
      </TouchableOpacity>

      {isOpen && (
        <View className="mt-3 pt-3 border-t border-gray-100">
          <Text className="text-[14px] leading-5 text-gray-600">
            {description}
          </Text>
        </View>
      )}
    </View>
  );
}
