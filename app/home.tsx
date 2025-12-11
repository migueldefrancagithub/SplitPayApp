import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";

export default function HomeScreen() {
    const router = useRouter();
    const [activeOption, setActiveOption] = useState<"table" | "card" | null>(null);
    const [tableNumber, setTableNumber] = useState("");
    const [cardNumber, setCardNumber] = useState("");

    const toggleOption = (option: "table" | "card") => {
        if (activeOption === option) {
            setActiveOption(null);
        } else {
            setActiveOption(option);
        }
    };

    const handleScanQR = () => {
        router.push("/qr-scanner");
    };

    const handleSelectServer = () => {
        router.push("/select-server");
    };

    return (
        <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark relative">
            <View className="flex-1">
                {/* Header */}
                <View className="px-6 py-4 pb-2 z-10">
                    <View className="items-center justify-center mb-6">
                        <View className="flex-row items-center gap-2 mb-1">
                            <View className="bg-primary p-1.5 rounded-lg">
                                <MaterialIcons name="payments" size={24} color="white" />
                            </View>
                            <Text className="text-2xl font-bold tracking-tight text-text-main-light dark:text-text-main-dark">
                                SplitPay
                            </Text>
                        </View>
                        <Text className="text-[10px] uppercase tracking-widest text-text-sub-light dark:text-text-sub-dark font-semibold">
                            by Elite Digital
                        </Text>
                    </View>
                    <Text className="text-xl font-semibold text-center text-text-main-light dark:text-text-main-dark leading-tight">
                        Como deseja pagar hoje?
                    </Text>
                </View>

                <ScrollView className="flex-1 px-6 pb-24" showsVerticalScrollIndicator={false}>
                    <View className="space-y-4 mt-4">
                        {/* Table Option */}
                        <View
                            className={`bg-surface-light dark:bg-surface-dark border-2 rounded-2xl p-5 ${activeOption === "table"
                                ? "border-primary bg-primary/5"
                                : "border-transparent"
                                }`}
                        >
                            <TouchableOpacity
                                onPress={() => toggleOption("table")}
                                activeOpacity={0.9}
                            >
                                <View className="flex-row items-center gap-4">
                                    <View className="bg-white dark:bg-gray-600 p-3 rounded-xl shadow-sm">
                                        <MaterialIcons name="table-restaurant" size={24} color="#7C3AED" />
                                    </View>
                                    <View className="flex-1">
                                        <Text className="font-semibold text-text-main-light dark:text-text-main-dark">
                                            Número da mesa
                                        </Text>
                                        <Text className="text-xs text-text-sub-light dark:text-text-sub-dark">
                                            Inserir o número da sua mesa
                                        </Text>
                                    </View>
                                    <MaterialIcons
                                        name="expand-more"
                                        size={24}
                                        color="#9CA3AF"
                                        style={{
                                            transform: [{ rotate: activeOption === "table" ? "180deg" : "0deg" }],
                                        }}
                                    />
                                </View>
                            </TouchableOpacity>
                            {activeOption === "table" && (
                                <View className="pt-4 mt-2 border-t border-gray-200 dark:border-gray-600">
                                    <Text className="block text-xs font-medium text-text-sub-light dark:text-text-sub-dark mb-1 ml-1">
                                        Número da Mesa
                                    </Text>
                                    <TextInput
                                        className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 text-lg font-medium text-text-main-light dark:text-text-main-dark focus:border-primary mb-3"
                                        placeholder="Ex: 12"
                                        keyboardType="numeric"
                                        value={tableNumber}
                                        onChangeText={setTableNumber}
                                        placeholderTextColor="#9CA3AF"
                                    />
                                    <TouchableOpacity
                                        className="w-full bg-primary flex-row justify-center items-center gap-2 py-3 rounded-xl shadow-lg shadow-purple-500/20"
                                        onPress={handleSelectServer}
                                    >
                                        <Text className="text-white font-semibold">Avançar</Text>
                                        <MaterialIcons name="arrow-forward" size={18} color="white" />
                                    </TouchableOpacity>
                                </View>
                            )}
                        </View>

                        {/* Card Option */}
                        <View
                            className={`bg-surface-light dark:bg-surface-dark border-2 rounded-2xl p-5 ${activeOption === "card"
                                ? "border-primary bg-primary/5"
                                : "border-transparent"
                                }`}
                        >
                            <TouchableOpacity
                                onPress={() => toggleOption("card")}
                                activeOpacity={0.9}
                            >
                                <View className="flex-row items-center gap-4">
                                    <View className="bg-white dark:bg-gray-600 p-3 rounded-xl shadow-sm">
                                        <MaterialIcons name="receipt-long" size={24} color="#7C3AED" />
                                    </View>
                                    <View className="flex-1">
                                        <Text className="font-semibold text-text-main-light dark:text-text-main-dark">
                                            Cartão de consumo
                                        </Text>
                                        <Text className="text-xs text-text-sub-light dark:text-text-sub-dark">
                                            Inserir número da comanda
                                        </Text>
                                    </View>
                                    <MaterialIcons
                                        name="expand-more"
                                        size={24}
                                        color="#9CA3AF"
                                        style={{
                                            transform: [{ rotate: activeOption === "card" ? "180deg" : "0deg" }],
                                        }}
                                    />
                                </View>
                            </TouchableOpacity>
                            {activeOption === "card" && (
                                <View className="pt-4 mt-2 border-t border-gray-200 dark:border-gray-600">
                                    <Text className="block text-xs font-medium text-text-sub-light dark:text-text-sub-dark mb-1 ml-1">
                                        Número do Cartão
                                    </Text>
                                    <TextInput
                                        className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 text-lg font-medium text-text-main-light dark:text-text-main-dark focus:border-primary mb-3"
                                        placeholder="Ex: A-405"
                                        value={cardNumber}
                                        onChangeText={setCardNumber}
                                        placeholderTextColor="#9CA3AF"
                                    />
                                    <TouchableOpacity
                                        className="w-full bg-primary flex-row justify-center items-center gap-2 py-3 rounded-xl shadow-lg shadow-purple-500/20"
                                        onPress={handleSelectServer}
                                    >
                                        <Text className="text-white font-semibold">Avançar</Text>
                                        <MaterialIcons name="arrow-forward" size={18} color="white" />
                                    </TouchableOpacity>
                                </View>
                            )}
                        </View>

                        {/* QR Code Scan */}
                        <TouchableOpacity
                            onPress={handleScanQR}
                            activeOpacity={0.9}
                        >
                            <LinearGradient
                                colors={["#7C3AED", "#6B21A8"]}
                                className="rounded-2xl p-6 items-center shadow-xl shadow-purple-500/20 relative overflow-hidden"
                            >
                                <View className="absolute top-[-20] right-[-20] w-24 h-24 rounded-full bg-white opacity-10" />
                                <View className="absolute bottom-[-10] left-[-10] w-16 h-16 rounded-full bg-white opacity-10" />

                                <View className="bg-white/20 p-4 rounded-full mb-3 backdrop-blur-sm">
                                    <MaterialIcons name="qr-code-scanner" size={32} color="white" />
                                </View>
                                <Text className="font-bold text-lg text-white">Scan QR Code</Text>
                                <Text className="text-white/80 text-sm">
                                    Escaneie o código na mesa para pagar
                                </Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    </View>

                    {/* Nearby Tables */}
                    <View className="mt-8">
                        <View className="flex-row justify-between items-center mb-4">
                            <Text className="font-bold text-lg text-text-main-light dark:text-text-main-dark">
                                Mesas Próximas
                            </Text>
                            <TouchableOpacity>
                                <Text className="text-sm text-primary font-medium">Ver todas</Text>
                            </TouchableOpacity>
                        </View>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row gap-4">
                            {[
                                { id: 1, name: "Mesa 05", color: "bg-blue-100", iconColor: "#2563EB" },
                                { id: 2, name: "Mesa 12", color: "bg-orange-100", iconColor: "#EA580C" },
                                { id: 3, name: "Mesa 08", color: "bg-green-100", iconColor: "#16A34A" },
                                { id: 4, name: "Mesa 03", color: "bg-purple-100", iconColor: "#9333EA" },
                            ].map((table) => (
                                <View key={table.id} className="items-center gap-2 min-w-[72px] mr-4">
                                    <View className={`w-16 h-16 rounded-full ${table.color} items-center justify-center shadow-sm border-2 border-white dark:border-gray-800`}>
                                        <MaterialIcons name="restaurant" size={24} color={table.iconColor} />
                                    </View>
                                    <Text className="text-xs font-medium text-text-sub-light dark:text-text-sub-dark text-center truncate w-full">
                                        {table.name}
                                    </Text>
                                </View>
                            ))}
                        </ScrollView>
                    </View>
                </ScrollView>

                {/* Bottom Navigation */}
                <View className="bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 px-6 py-3 flex-row justify-between items-center absolute bottom-0 w-full">
                    <TouchableOpacity className="items-center gap-1">
                        <MaterialIcons name="home" size={24} color="#7C3AED" />
                        <Text className="text-[10px] font-medium text-primary">Início</Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="items-center gap-1">
                        <MaterialIcons name="receipt" size={24} color="#9CA3AF" />
                        <Text className="text-[10px] font-medium text-text-sub-light dark:text-text-sub-dark">
                            Pedidos
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="items-center gap-1">
                        <MaterialIcons name="groups" size={24} color="#9CA3AF" />
                        <Text className="text-[10px] font-medium text-text-sub-light dark:text-text-sub-dark">
                            Grupos
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="items-center gap-1">
                        <MaterialIcons name="person" size={24} color="#9CA3AF" />
                        <Text className="text-[10px] font-medium text-text-sub-light dark:text-text-sub-dark">
                            Perfil
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}
