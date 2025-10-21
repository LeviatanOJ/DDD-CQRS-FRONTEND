import { View, Text, Pressable, Alert } from "react-native";
import { useDeleteUser, useUser } from "../../shared/api/hooks";

export default function DetailScreen({ route, navigation }: any) {
  const { id } = route.params as { id: string };
  const { data: user } = useUser(id);
  const del = useDeleteUser();

  const onDelete = () => {
    Alert.alert("Eliminar usuario", "¿Seguro?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Eliminar",
        style: "destructive",
        onPress: async () => {
          await del.mutateAsync(id);
          navigation.goBack();
        },
      },
    ]);
  };

  if (!user) return null;

  return (
    <View style={{ flex: 1, padding: 16, backgroundColor: "#F8FAFC" }}>
      <View
        style={{
          backgroundColor: "white",
          borderRadius: 14,
          padding: 16,
          borderWidth: 1,
          borderColor: "#E5E7EB",
        }}>
        <Text style={{ fontSize: 22, fontWeight: "800" }}>{user.name}</Text>
        <Text style={{ color: "#6B7280", marginTop: 6 }}>{user.email}</Text>
      </View>

      <View style={{ marginTop: 16, flexDirection: "row", gap: 10 }}>
        <Pressable
          onPress={() => navigation.navigate("Form", { id })}
          style={{
            flex: 1,
            backgroundColor: "#10B981",
            padding: 14,
            borderRadius: 12,
          }}>
          <Text
            style={{ color: "white", textAlign: "center", fontWeight: "800" }}>
            Editar
          </Text>
        </Pressable>
        <Pressable
          onPress={onDelete}
          style={{
            flex: 1,
            backgroundColor: "#EF4444",
            padding: 14,
            borderRadius: 12,
          }}>
          <Text
            style={{ color: "white", textAlign: "center", fontWeight: "800" }}>
            Eliminar
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
