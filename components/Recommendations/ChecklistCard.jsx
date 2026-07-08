import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';

export default function ChecklistCard({ title, tasks }) {
  const [checkedItems, setCheckedItems] = useState({});

  const toggleCheck = (index) => {
    setCheckedItems(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  return (
    <View className="bg-white border border-gray-100 rounded-2xl p-4 mb-3">
      <View className="flex-row items-center mb-3">
        <View className="w-10 h-10 rounded-full items-center justify-center mr-3 bg-[#E6F0EB]">
          <Feather name="check-square" size={20} color="#276749" />
        </View>
        <Text className="text-[15px] font-semibold text-gray-800 flex-1">
          {title || "Tugas Kecil Harian"}
        </Text>
      </View>

      {tasks.map((task, index) => {
        const isChecked = checkedItems[index];
        return (
          <TouchableOpacity 
            key={index}
            className="flex-row items-center py-2"
            onPress={() => toggleCheck(index)}
            activeOpacity={0.7}
          >
            <Feather 
              name={isChecked ? "check-circle" : "circle"} 
              size={20} 
              color={isChecked ? "#276749" : "#9CA3AF"} 
            />
            <Text 
              className={`ml-3 text-[14px] flex-1 ${isChecked ? 'text-gray-400 line-through' : 'text-gray-700'}`}
            >
              {task}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
