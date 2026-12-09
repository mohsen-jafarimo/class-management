import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
const TabsLayout = () => {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "coral",
        tabBarLabel: "",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "menu" : "menu-outline"}
              size={30}
              color={"cornflowerblue"}
            />
          ),
          // tabBarLabel: "لیست",
        }}
      />
      <Tabs.Screen
        name="login"
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name={focused ? "person-circle" : "person-circle-outline"}
              size={30}
              color={"cornflowerblue"}
            />
          ),
        }}
      />
    </Tabs>
  );
};

export default TabsLayout;
