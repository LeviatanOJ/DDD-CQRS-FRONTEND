import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from "react-native";
import { useCreateUser, useUpdateUser, useUser } from "../../shared/api/hooks";

export default function FormScreen({ route, navigation }: any) {
  const id = route?.params?.id as string | undefined;
  const isEdit = !!id;
  const { data: existing } = useUser(id || "");
  const create = useCreateUser();
  const update = useUpdateUser();

  const [localId, setLocalId] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (existing) {
      setLocalId(existing.id ?? "");
      setName(existing.name ?? "");
      setEmail(existing.email ?? "");
    }
  }, [existing]);

  const onSubmit = async () => {
    if (!name.trim() || !email.trim()) {
      Alert.alert("Faltan datos", "Nombre y email son obligatorios.");
      return;
    }
    try {
      if (isEdit) {
        await update.mutateAsync({ id: id!, data: { name, email } });
      } else {
        await create.mutateAsync({
          id: localId || undefined,
          name,
          email,
          password,
        });
      }
      navigation.goBack();
    } catch {
      Alert.alert("Error", "No se pudo guardar.");
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View style={{ flex: 1, padding: 16, backgroundColor: "#F8FAFC" }}>
          <Text style={{ fontSize: 24, fontWeight: "800", marginBottom: 16 }}>
            {isEdit ? "Editar usuario" : "Nuevo usuario"}
          </Text>

          {/* Contenedor simple*/}
          <View>
            {!isEdit && (
              <>
                <Text style={{ marginBottom: 6 }}>ID (opcional)</Text>
                <TextInput
                  value={localId}
                  onChangeText={setLocalId}
                  placeholder="uuid"
                  autoCapitalize="none"
                  style={{
                    backgroundColor: "white",
                    borderRadius: 12,
                    padding: 12,
                    borderWidth: 1,
                    borderColor: "#E5E7EB",
                    marginBottom: 12,
                  }}
                />
              </>
            )}

            <Text style={{ marginBottom: 6 }}>Nombre</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Nombre"
              style={{
                backgroundColor: "white",
                borderRadius: 12,
                padding: 12,
                borderWidth: 1,
                borderColor: "#E5E7EB",
                marginBottom: 12,
              }}
            />

            <Text style={{ marginBottom: 6 }}>Email</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="email@example.com"
              autoCapitalize="none"
              keyboardType="email-address"
              style={{
                backgroundColor: "white",
                borderRadius: 12,
                padding: 12,
                borderWidth: 1,
                borderColor: "#E5E7EB",
                marginBottom: 12,
              }}
            />

            {!isEdit && (
              <>
                <Text style={{ marginBottom: 6 }}>Password</Text>
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  placeholder="••••••"
                  secureTextEntry
                  style={{
                    backgroundColor: "white",
                    borderRadius: 12,
                    padding: 12,
                    borderWidth: 1,
                    borderColor: "#E5E7EB",
                    marginBottom: 20,
                  }}
                />
              </>
            )}

            <Pressable
              onPress={onSubmit}
              style={{
                backgroundColor: "#0EA5E9",
                padding: 14,
                borderRadius: 12,
              }}>
              <Text
                style={{
                  color: "white",
                  textAlign: "center",
                  fontWeight: "800",
                }}>
                {isEdit ? "Guardar cambios" : "Crear usuario"}
              </Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
