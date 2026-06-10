import { useEffect } from "react";
import { Stack, useRouter, useSegments } from "expo-router";
import { AuthProvider, useAuth } from "../context/AuthContext";

function RootLayoutNav() {
  const { user, loading, isAdmin } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    const inAuthGroup = segments[0] === "(auth)";
    const inUserGroup = segments[0] === "(user)";
    const inAdminGroup = segments[0] === "(admin)";

    if (!user && !inAuthGroup) {
      router.replace("/(auth)/role-selection");
      return;
    }

    if (user) {
      if (isAdmin && inUserGroup) {
        router.replace("/(admin)");
        return;
      }

      if (!isAdmin && inAdminGroup) {
        router.replace("/(user)/(tabs)");
        return;
      }

      if (inAuthGroup) {
        router.replace(isAdmin ? "/(admin)" : "/(user)/(tabs)");
      }
    }
  }, [user, loading, segments, isAdmin]);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(user)" />
      <Stack.Screen name="(admin)" />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootLayoutNav />
    </AuthProvider>
  );
}
