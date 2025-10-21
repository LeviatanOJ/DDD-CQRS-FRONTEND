import { useCallback, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  RefreshControl,
  FlatList,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { useUsers } from "../../shared/api/hooks";

export default function ListScreen({ navigation }: any) {
  const [search, setSearch] = useState("");
  const {
    data = [],
    isFetching,
    refetch,
  } = useUsers({
    text: search,
    status: "",
    page: 1,
    pageSize: 10,
  });

  useFocusEffect(
    useCallback(() => {
      refetch();
    }, [refetch])
  );

  return (
    <View style={{ flex: 1, padding: 16, backgroundColor: "#F8FAFC" }}>
      <Text style={{ fontSize: 24, fontWeight: "800", marginBottom: 12 }}>
        Usuarios
      </Text>

      <View style={{ flexDirection: "row", gap: 8, marginBottom: 12 }}>
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Buscar por nombre o email"
          style={{
            flex: 1,
            backgroundColor: "white",
            borderRadius: 12,
            paddingHorizontal: 14,
            paddingVertical: 12,
            borderWidth: 1,
            borderColor: "#E5E7EB",
          }}
          returnKeyType="search"
          onSubmitEditing={() => refetch()}
        />
        <Pressable
          onPress={() => refetch()}
          style={{
            backgroundColor: "#111827",
            paddingHorizontal: 16,
            borderRadius: 12,
            justifyContent: "center",
          }}>
          <Text style={{ color: "white", fontWeight: "700" }}>Buscar</Text>
        </Pressable>
      </View>

      <FlatList
        data={data.filter((u: any) => !u.deleted)}
        keyExtractor={(item: any) => String(item.id)}
        refreshControl={
          <RefreshControl refreshing={isFetching} onRefresh={refetch} />
        }
        renderItem={({ item, index }) => (
          <View
            style={{
              backgroundColor: "white",
              borderRadius: 14,
              padding: 14,
              marginBottom: 10,
              borderWidth: 1,
              borderColor: "#E5E7EB",
            }}>
            <Pressable
              onPress={() => navigation.navigate("Detail", { id: item.id })}>
              <Text style={{ fontSize: 16, fontWeight: "700" }}>
                {item.name}
              </Text>
              <Text style={{ color: "#6B7280", marginTop: 2 }}>
                {item.email}
              </Text>
            </Pressable>
          </View>
        )}
        ListEmptyComponent={
          <View style={{ paddingTop: 32, alignItems: "center" }}>
            <Text style={{ color: "#6B7280" }}>Sin resultados</Text>
          </View>
        }
        initialNumToRender={10}
        windowSize={7}
      />

      {/* Botón flotante */}
      <Pressable
        onPress={() => navigation.navigate("Form")}
        style={{
          position: "absolute",
          right: 16,
          bottom: 24,
          backgroundColor: "#0EA5E9",
          paddingHorizontal: 20,
          paddingVertical: 14,
          borderRadius: 999,
          shadowColor: "#000",
          shadowOpacity: 0.15,
          shadowRadius: 8,
          elevation: 5,
        }}>
        <Text style={{ color: "white", fontWeight: "800", fontSize: 16 }}>
          ＋
        </Text>
      </Pressable>
    </View>
  );
}
