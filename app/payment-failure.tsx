import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

export default function PaymentFailureScreen() {
    const router = useRouter();

    return (
        <SafeAreaView className="flex-1 bg-primary items-center justify-center p-4">
            <View className="w-full max-w-sm bg-surface-light dark:bg-surface-dark rounded-3xl shadow-2xl overflow-hidden">
                {/* Header Section */}
                <View className="pt-10 pb-6 px-6 items-center">
                    <View className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full items-center justify-center mb-4">
                        <MaterialIcons name="close" size={40} color="#DC2626" />
                    </View>
                    <Text className="text-2xl font-bold text-text-main-light dark:text-text-main-dark mb-3 text-center">
                        Pagamento Falhou!
                    </Text>
                    <Text className="text-sm text-text-sub-light dark:text-text-sub-dark text-center leading-relaxed px-4">
                        Seu pagamento não foi realizado com sucesso. Por favor, verifique os detalhes ou tente novamente.
                    </Text>
                </View>

                {/* Ticket Cutout */}
                <View className="relative h-8 w-full items-center justify-center">
                    <View className="absolute left-[-16px] top-[-16px] w-8 h-8 rounded-full bg-primary" />
                    <View className="absolute right-[-16px] top-[-16px] w-8 h-8 rounded-full bg-primary" />
                    <View className="w-full h-[1px] border-t border-dashed border-gray-300 dark:border-gray-600 mx-8" />
                </View>

                {/* Details Section */}
                <View className="px-8 pt-4 pb-4 space-y-4">
                    <View className="flex-row justify-between items-center">
                        <Text className="text-text-sub-light dark:text-text-sub-dark font-medium text-sm">Ref. No</Text>
                        <Text className="text-text-main-light dark:text-text-main-dark font-semibold tracking-wide text-sm">00080026971</Text>
                    </View>
                    <View className="flex-row justify-between items-center">
                        <Text className="text-text-sub-light dark:text-text-sub-dark font-medium text-sm">Data Pagamento</Text>
                        <Text className="text-text-main-light dark:text-text-main-dark font-semibold text-right text-sm">07 Dez 2024, 13:56</Text>
                    </View>
                    <View className="flex-row justify-between items-center">
                        <Text className="text-text-sub-light dark:text-text-sub-dark font-medium text-sm">Método Pagamento</Text>
                        <Text className="text-text-main-light dark:text-text-main-dark font-semibold text-sm">M-pesa</Text>
                    </View>
                    <View className="flex-row justify-between items-center">
                        <Text className="text-text-sub-light dark:text-text-sub-dark font-medium text-sm">Cliente</Text>
                        <Text className="text-text-main-light dark:text-text-main-dark font-semibold text-sm">João Silva</Text>
                    </View>
                    <View className="flex-row justify-between items-center">
                        <Text className="text-text-sub-light dark:text-text-sub-dark font-medium text-sm">Mesa / Cartão</Text>
                        <Text className="text-text-main-light dark:text-text-main-dark font-semibold text-sm">Mesa 12 / #442</Text>
                    </View>

                    <View className="h-px bg-gray-200 dark:bg-gray-700 my-4" />

                    <View className="flex-row justify-between items-center">
                        <Text className="text-text-sub-light dark:text-text-sub-dark font-medium text-base">Total a Pagar</Text>
                        <Text className="text-2xl font-bold text-text-main-light dark:text-text-main-dark">167.90 MT</Text>
                    </View>
                </View>

                {/* Footer */}
                <View className="px-6 mt-6 pb-8 space-y-4 items-center">
                    <TouchableOpacity className="flex-row items-center gap-2">
                        <MaterialIcons name="download" size={24} color="#7C3AED" />
                        <Text className="font-semibold text-sm text-primary">Baixar e-recibo</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        className="w-full py-3 rounded-lg bg-gray-100 dark:bg-gray-800 items-center active:opacity-80"
                        onPress={() => router.back()}
                    >
                        <Text className="text-text-main-light dark:text-text-main-dark font-semibold text-sm">
                            Tentar Novamente
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}
