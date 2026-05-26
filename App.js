import { StatusBar } from "expo-status-bar";
import { Home } from "./src/pages/home";
import { SafeAreaView } from "react-native-safe-area-context";
import ScheduleCard from "./src/components/scheduleCard";



export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar hidden />
      <Home />
      <ScheduleCard />
    </SafeAreaView>
  );
}
