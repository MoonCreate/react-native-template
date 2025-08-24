import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { useGetScholarship } from "./hook/get-scholarship";

export default function HomePage() {
  const { data } = useGetScholarship();
  return (
    <ScrollView>
      <View className="flex gap-6 min-h-screen">
        <View className="flex gap-3 flex-col items-center px-4">
          <Text className="text-4xl font-bold text-center">Empower the Future.</Text>
          <Text className="text-4xl font-bold">or Be Empowered.</Text>
          <Text className="text-center w-[349px] text-xl max-w-full">
            All scholarships are powered by smart contracts. Funds go directly
            to students, no middlemen.
          </Text>
        </View>
        <View className="flex flex-row justify-between w-full">
          <Image
            style={{ width: 266 / 2, height: 373 / 2 }}
            source={{
              uri: "https://skoolcein.netlify.app/img/Illustration%20Provider.svg",
            }}
          />
          <Image
            className="-scale-x-100"
            style={{ width: 266 / 2, height: 373 / 2 }}
            source={{
              uri: "https://skoolcein.netlify.app/img/Illustration%20Provider.svg",
            }}
          />
        </View>

        <View className="w-full relative grow overflow-hidden flex justify-center flex-row">
          <View className="bg-skyellow -z-11 w-[calc(200%)] absolute aspect-square rounded-t-full mt-auto"></View>
          <View className="self-center">
            <Pressable className="bg-skpurple px-6 py-2.5 rounded-xl shadow-md">
              <Text className="text-white text-xl font-semibold">{data}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
