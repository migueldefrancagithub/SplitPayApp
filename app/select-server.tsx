import React from "react";
import { View, Text, TouchableOpacity, Image, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

const SERVERS = [
    { id: "1", name: "João", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBjXPVB1CaaH_hxDQbwrfqkcU7eccU6eGx_KuVFuDqQuyUen_RWbk4pjhzsBBU8EsfC95ZFEZQicCvasHo6lKUcKZzpuNLKL2Xn1SV2XOZXHZiDNPZGnb78UeyPtB1VoMtGQ66dyGRLC7E0uvmY_UHwepPx89JIrzUAwj8_6N6gSvc9ulx-Lz7w2NaUX8KsacohADFgDMadsMYEb9CxNnPfScsAZUWBfUq-UF9cYKwsED9vblVqYTrh96S9cX-n6ec4KyEBeqCCt9g" },
    { id: "2", name: "Maria", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDfNs3IZAtEUfxluVQ_7QE_fffMlmHAbnQlHQ3FFbCL61m5kRypXdmL3jf9No6LjoRWGgnnr8eZv5ms6E4qwVMPH0IXrG8ASEE9uP3amkVRsXU0axJ9jMZ3SOCCU9cJuI13zs-OtCWNS0zSwEbd570kpQvQlm1pFueBbtuQl5mQmD6M_NIQM_F-pgjNrsShMIKd9mxeqL4gS20oYZ9iSSy60tPzM1J2aPh2Q2KdmDjfNyu-4P0NjTmaI_QhYAtmFvcslRc3G1qECp8" },
    { id: "3", name: "Pedro", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAk1dc2zFCVsEM50zCM8HkDutiyctGj2y7leHUyL9vWyoSYr61Y_QJRqCtC0LqJTGKpsEHD1NcjN3d41sO2kGBh1Waa8XBpc83fthqCgc7u00kQarizsZ1MdTpqJNkmR3Cr3cYHfJSBYZJzgFYJIg7JkrBNf7ZvMEmG7y5CAkGcDjmhPisC_f1AK8Ox3zOp1x6axEtJWA12_4sipf4TGE-smu_RHbXcSyP4YbkspeIqQHboNei-Fd1fHKhHUAw_ydD6cDwqVtED7tY" },
    { id: "4", name: "Lucas", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBjXPVB1CaaH_hxDQbwrfqkcU7eccU6eGx_KuVFuDqQuyUen_RWbk4pjhzsBBU8EsfC95ZFEZQicCvasHo6lKUcKZzpuNLKL2Xn1SV2XOZXHZiDNPZGnb78UeyPtB1VoMtGQ66dyGRLC7E0uvmY_UHwepPx89JIrzUAwj8_6N6gSvc9ulx-Lz7w2NaUX8KsacohADFgDMadsMYEb9CxNnPfScsAZUWBfUq-UF9cYKwsED9vblVqYTrh96S9cX-n6ec4KyEBeqCCt9g" },
    { id: "5", name: "Ana", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDfNs3IZAtEUfxluVQ_7QE_fffMlmHAbnQlHQ3FFbCL61m5kRypXdmL3jf9No6LjoRWGgnnr8eZv5ms6E4qwVMPH0IXrG8ASEE9uP3amkVRsXU0axJ9jMZ3SOCCU9cJuI13zs-OtCWNS0zSwEbd570kpQvQlm1pFueBbtuQl5mQmD6M_NIQM_F-pgjNrsShMIKd9mxeqL4gS20oYZ9iSSy60tPzM1J2aPh2Q2KdmDjfNyu-4P0NjTmaI_QhYAtmFvcslRc3G1qECp8" },
    { id: "6", name: "Marcos", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDfNs3IZAtEUfxluVQ_7QE_fffMlmHAbnQlHQ3FFbCL61m5kRypXdmL3jf9No6LjoRWGgnnr8eZv5ms6E4qwVMPH0IXrG8ASEE9uP3amkVRsXU0axJ9jMZ3SOCCU9cJuI13zs-OtCWNS0zSwEbd570kpQvQlm1pFueBbtuQl5mQmD6M_NIQM_F-pgjNrsShMIKd9mxeqL4gS20oYZ9iSSy60tPzM1J2aPh2Q2KdmDjfNyu-4P0NjTmaI_QhYAtmFvcslRc3G1qECp8" },
    { id: "7", name: "Rafael", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBjXPVB1CaaH_hxDQbwrfqkcU7eccU6eGx_KuVFuDqQuyUen_RWbk4pjhzsBBU8EsfC95ZFEZQicCvasHo6lKUcKZzpuNLKL2Xn1SV2XOZXHZiDNPZGnb78UeyPtB1VoMtGQ66dyGRLC7E0uvmY_UHwepPx89JIrzUAwj8_6N6gSvc9ulx-Lz7w2NaUX8KsacohADFgDMadsMYEb9CxNnPfScsAZUWBfUq-UF9cYKwsED9vblVqYTrh96S9cX-n6ec4KyEBeqCCt9g" },
];

export default function SelectServerScreen() {
    const router = useRouter();

    const handleSelect = (server: any) => {
        // Navigate to Split Bill
        router.push("/split-bill");
    };

    return (
        <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
            <View className="flex-1 flex-col">
                {/* Header */}
                <View className="flex-none items-center justify-center pt-6 pb-4 px-4 border-b border-gray-100 dark:border-gray-800">
                    <View className="flex-row items-center gap-2 mb-2">
                        <View className="bg-primary/20 p-2 rounded-xl">
                            <MaterialIcons name="payments" size={24} color="#0df259" />
                        </View>
                        <Text className="text-2xl font-extrabold tracking-tight text-text-main dark:text-text-light">
                            SplitPay
                        </Text>
                    </View>
                    <Text className="text-xs font-medium text-gray-500 uppercase tracking-widest">
                        by Elite Digital
                    </Text>
                    <View className="px-6 py-2 mt-2">
                        <Text className="text-text-main dark:text-white tracking-tight text-[28px] font-bold leading-tight text-center">
                            Selecione o Servente
                        </Text>
                        <Text className="text-center text-sm text-gray-500 mt-2">
                            Quem está assumindo este turno?
                        </Text>
                    </View>
                </View>

                {/* Grid */}
                <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 40 }}>
                    <View className="flex-row flex-wrap justify-center gap-4 p-6">
                        {/* New Button */}
                        <TouchableOpacity className="items-center gap-3">
                            <View className="w-28 h-28 rounded-full items-center justify-center bg-gray-100 dark:bg-gray-800 border-2 border-dashed border-gray-300 dark:border-gray-600">
                                <MaterialIcons name="add" size={40} color="#9CA3AF" />
                            </View>
                            <View className="items-center">
                                <Text className="text-text-main dark:text-white text-base font-semibold">Novo</Text>
                                <Text className="text-primary text-xs font-bold uppercase tracking-wide mt-1">Cadastrar</Text>
                            </View>
                        </TouchableOpacity>

                        {/* Servers */}
                        {SERVERS.map((server) => (
                            <TouchableOpacity
                                key={server.id}
                                className="items-center gap-3 group"
                                onPress={() => handleSelect(server)}
                            >
                                <View className="w-28 h-28 rounded-full p-1 border-2 border-transparent hover:border-primary">
                                    <Image
                                        source={{ uri: server.image }}
                                        className="w-full h-full rounded-full"
                                    />
                                </View>
                                <Text className="text-text-main dark:text-white text-lg font-semibold">
                                    {server.name}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </ScrollView>

                {/* Footer */}
                <View className="flex-none pt-4 pb-8 border-t border-gray-100 dark:border-gray-800">
                    <View className="flex px-4 py-3 justify-center">
                        <TouchableOpacity
                            className="flex-row min-w-[120px] items-center justify-center gap-2 rounded-xl h-12 px-6 bg-red-50 dark:bg-red-900/20"
                            onPress={() => router.back()}
                        >
                            <MaterialIcons name="logout" size={20} color="#DC2626" />
                            <Text className="text-red-600 dark:text-red-400 text-sm font-bold">Sair</Text>
                        </TouchableOpacity>
                    </View>
                    <View className="text-center mt-4 items-center">
                        <Text className="text-gray-400 text-xs font-medium flex-row items-center gap-1">
                            Desenvolvido por <Text className="text-primary font-bold">Elite Digital</Text>
                        </Text>
                    </View>
                </View>
            </View>
        </SafeAreaView>
    );
}
