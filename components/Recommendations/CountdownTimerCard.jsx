import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';

export default function CountdownTimerCard() {
  const [timeLeft, setTimeLeft] = useState(10);
  const [isActive, setIsActive] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(time => time - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      clearInterval(interval);
      setIsActive(false);
      setIsDone(true);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const startTimer = () => {
    setIsActive(true);
    setIsDone(false);
    setTimeLeft(10);
  };

  return (
    <View className="bg-[#F0FDF4] border border-[#DCFCE7] rounded-2xl p-5 mb-3 items-center">
      <Text className="text-[15px] font-semibold text-gray-800 mb-2">
        Ambil Waktu Sejenak
      </Text>
      <Text className="text-[13px] text-center text-gray-600 mb-5">
        Tutup matamu dan lepaskan alat kerjamu selama 10 detik.
      </Text>

      {isDone ? (
        <View className="items-center">
          <View className="w-16 h-16 rounded-full items-center justify-center bg-[#DCFCE7] mb-2">
            <Feather name="check" size={30} color="#16A34A" />
          </View>
          <Text className="text-[16px] font-bold text-[#16A34A]">Kerja Bagus!</Text>
        </View>
      ) : (
        <View className="items-center">
          <Text className="text-[36px] font-bold text-[#16A34A] font-mono mb-4">
            00:{timeLeft < 10 ? `0${timeLeft}` : timeLeft}
          </Text>
          
          <TouchableOpacity 
            className={`px-6 py-3 rounded-full flex-row items-center ${isActive ? 'bg-gray-200' : 'bg-[#16A34A]'}`}
            onPress={startTimer}
            disabled={isActive}
            activeOpacity={0.8}
          >
            <Feather name={isActive ? "loader" : "play"} size={18} color={isActive ? "#6B7280" : "white"} />
            <Text className={`ml-2 text-[15px] font-medium ${isActive ? 'text-gray-500' : 'text-white'}`}>
              {isActive ? "Tunggu sebentar..." : "Mulai Istirahat"}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}
