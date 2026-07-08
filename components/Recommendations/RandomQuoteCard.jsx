import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';

export default function RandomQuoteCard({ quotes }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const defaultQuotes = [
    "Tinggalkan mejamu sejenak, regangkan badanmu.",
    "Tarik napas dalam 3 kali, lalu hembuskan perlahan.",
    "Minum segelas air putih sekarang juga.",
    "Pejamkan matamu selama 1 menit, lupakan pekerjaan sejenak.",
    "Dengarkan satu lagu favoritmu sebelum lanjut bekerja."
  ];

  const activeQuotes = quotes || defaultQuotes;

  const changeQuote = () => {
    let nextIndex;
    do {
      nextIndex = Math.floor(Math.random() * activeQuotes.length);
    } while (nextIndex === currentIndex && activeQuotes.length > 1);
    
    setCurrentIndex(nextIndex);
  };

  return (
    <View className="bg-[#FFF8F8] border border-[#FEE2E2] rounded-2xl p-5 mb-3 items-center">
      <View className="w-12 h-12 rounded-full items-center justify-center mb-3 bg-[#FEE2E2]">
        <Feather name="wind" size={24} color="#DC2626" />
      </View>
      
      <Text className="text-[16px] text-center text-gray-800 font-medium leading-6 mb-5 px-2">
        "{activeQuotes[currentIndex]}"
      </Text>

      <TouchableOpacity 
        className="bg-white border border-gray-200 px-5 py-2.5 rounded-full flex-row items-center shadow-sm"
        onPress={changeQuote}
        activeOpacity={0.7}
      >
        <Feather name="refresh-cw" size={16} color="#4B5563" />
        <Text className="ml-2 text-[14px] text-gray-700 font-medium">Saran Lainnya</Text>
      </TouchableOpacity>
    </View>
  );
}
