import { Feather } from '@expo/vector-icons';
import { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

export default function WaterTrackerCard() {
  const [waterCount, setWaterCount] = useState(0);
  const target = 3;

  return (
    <View className="bg-[#EFF6FF] border border-[#DBEAFE] rounded-2xl p-4 mb-3">
      <View className="flex-row items-center mb-3">
        <View className="w-10 h-10 rounded-full items-center justify-center mr-3 bg-[#DBEAFE]">
          <Feather name="droplet" size={20} color="#2563EB" />
        </View>
        <Text className="text-[15px] font-semibold text-gray-800 flex-1">
          Hidrasi Otakmu
        </Text>
      </View>

      <Text className="text-[13px] text-gray-600 mb-4 leading-5">
        Jangan lupa untuk selalu minum air putih agar tubuh tetap terhidrasi saat beraktivitas.
      </Text>

      <View className="flex-row items-center justify-between">
        <View className="flex-row space-x-1">
          {[...Array(target)].map((_, i) => (
            <Feather
              key={i}
              name="droplet"
              size={24}
              color={i < waterCount ? "#3B82F6" : "#BFDBFE"}
              style={{ marginRight: 8 }}
            />
          ))}
        </View>

        {waterCount >= target ? (
          <View className="bg-[#D1FAE5] px-4 py-2 rounded-full border border-[#A7F3D0]">
            <Text className="text-[#059669] font-medium text-[13px]">Luar Biasa!</Text>
          </View>
        ) : (
          <TouchableOpacity
            className="bg-[#2563EB] px-4 py-2 rounded-lg flex-row items-center shadow-sm"
            onPress={() => setWaterCount(waterCount + 1)}
            activeOpacity={0.8}
          >
            <Feather name="plus" size={16} color="white" />
            <Text className="ml-1 text-white text-[13px] font-medium">Sudah Minum</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}
