import { Text, View } from 'react-native';

// Import At Risk components
import AccordionCard from '../Recommendations/AccordionCard';
import ChecklistCard from '../Recommendations/ChecklistCard';
import FeedbackCard from '../Recommendations/FeedbackCard';

// Import Burnout components
import CountdownTimerCard from '../Recommendations/CountdownTimerCard';
import RandomQuoteCard from '../Recommendations/RandomQuoteCard';
import WaterTrackerCard from '../Recommendations/WaterTrackerCard';

export default function RecommendationActivities({ currentStatus = 'Burnout' }) { // Default to Burnout for testing, change as needed

  // Dummy data for At Risk components
  const tasks = ["Minum 1 gelas air sekarang", "Jauhkan mata dari layar selama 5 menit", "Tarik napas dalam 3 kali"];
  const accordionDesc = "Teknik 20-20-20 sangat berguna untuk mencegah kelelahan mata. Setiap 20 menit, alihkan pandanganmu ke objek sejauh 20 kaki (sekitar 6 meter) selama 20 detik.";
  const suggestion = "Cobalah untuk berhenti bekerja tepat waktu hari ini dan jangan membawa beban pekerjaan ke tempat tidur.";

  return (
    <View className="bg-transparent mt-4 mb-24">
      <Text className="text-[16px] text-[#1F2937] font-bold mb-4">
        Recommendation Activities ({currentStatus})
      </Text>

      {currentStatus === 'At risk' && (
        <View>
          <ChecklistCard title="Tugas Kecil Pencegahan" tasks={tasks} />
          <AccordionCard title="Teknik 20-20-20" description={accordionDesc} icon="eye" />
          <FeedbackCard title="Tips Keseimbangan Kerja" suggestion={suggestion} />
        </View>
      )}

      {currentStatus === 'Burnout' && (
        <View>
          <RandomQuoteCard />
          <CountdownTimerCard />
          <WaterTrackerCard />
        </View>
      )}

      {currentStatus === 'Healthy' && (
        <View className="bg-white border border-gray-100 rounded-2xl p-5 items-center">
          <Text className="text-[15px] font-semibold text-gray-800 mb-2">Terus Pertahankan!</Text>
          <Text className="text-[13px] text-gray-500 text-center">Tingkat stres Anda sangat baik saat ini. Pertahankan gaya hidup sehat Anda!</Text>
        </View>
      )}
    </View>
  );
}
