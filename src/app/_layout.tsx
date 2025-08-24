import { appInject } from "@/provider/app-inject";
import { TanstackQueryProvider } from "@/provider/tanstack-query";
import { Stack } from "expo-router";
import { StatusBar, View } from "react-native";
import "../../global.css";

export default function RootLayout() {
  return (
    <TanstackQueryProvider>
      <appInject.initAndProvide>
        <StatusBar className="bg-skbw" barStyle="dark-content" />
        <Stack
          screenOptions={{ headerShown: false }}
          screenLayout={(props) => {
            return (
              <View className="bg-skpurple">
                <View className="bg-skbw min-h-screen pt-8 max-w-md mx-auto">
                  {props.children}
                </View>
              </View>
            );
          }}
        >
          <Stack.Screen name="index" />
        </Stack>
      </appInject.initAndProvide>
    </TanstackQueryProvider>
  );
}
