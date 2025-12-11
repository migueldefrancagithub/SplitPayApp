import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Image } from "react-native";
import { useRouter } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LoginScreen() {
    const router = useRouter();
    const [restaurantName, setRestaurantName] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = () => {
        // Mock login logic
        if (restaurantName && password) {
            router.replace("/home");
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark relative">
            <View className="flex-1 items-center justify-center p-6">
                {/* Background Blobs */}
                <View className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
                <View className="absolute bottom-[-10%] left-[-10%] w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

                <View className="w-full max-w-sm z-10">
                    <View className="items-center mb-10">
                        <View className="items-center justify-center w-20 h-20 bg-primary/10 rounded-2xl mb-4 shadow-sm dark:bg-primary/20">
                            <MaterialIcons name="receipt-long" size={40} color="#7C3AED" />
                        </View>
                        <Text className="text-3xl font-bold text-text-main-light dark:text-text-main-dark tracking-tight">
                            SplitPay
                        </Text>
                        <Text className="text-sm font-medium text-text-sub-light dark:text-text-sub-dark mt-1">
                            by Elite Digital
                        </Text>
                    </View>

                    <View className="bg-surface-light dark:bg-surface-dark p-8 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700">
                        <View className="mb-6">
                            <Text className="text-xl font-semibold text-text-main-light dark:text-text-main-dark mb-1">
                                Bem-vindo de volta!
                            </Text>
                            <Text className="text-sm text-text-sub-light dark:text-text-sub-dark">
                                Faça login para gerenciar suas contas.
                            </Text>
                        </View>

                        <View className="space-y-5">
                            <View>
                                <Text className="block text-sm font-medium text-text-main-light dark:text-text-main-dark mb-2">
                                    Nome do Restaurante
                                </Text>
                                <View className="relative">
                                    <View className="absolute inset-y-0 left-0 pl-3 flex items-center justify-center pointer-events-none z-10 h-full">
                                        <MaterialIcons name="storefront" size={20} color="#9CA3AF" />
                                    </View>
                                    <TextInput
                                        className="block w-full pl-10 pr-3 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-input-bg-light dark:bg-input-bg-dark text-text-main-light dark:text-text-main-dark placeholder-gray-400 focus:border-primary sm:text-sm"
                                        placeholder="Ex: Cantina do Chef"
                                        value={restaurantName}
                                        onChangeText={setRestaurantName}
                                        placeholderTextColor="#9CA3AF"
                                    />
                                </View>
                            </View>

                            <View>
                                <View className="flex-row items-center justify-between mb-2">
                                    <Text className="block text-sm font-medium text-text-main-light dark:text-text-main-dark">
                                        Senha
                                    </Text>
                                    <TouchableOpacity>
                                        <Text className="text-xs font-medium text-primary hover:text-primary-hover">
                                            Esqueceu a senha?
                                        </Text>
                                    </TouchableOpacity>
                                </View>
                                <View className="relative">
                                    <View className="absolute inset-y-0 left-0 pl-3 flex items-center justify-center pointer-events-none z-10 h-full">
                                        <MaterialIcons name="lock" size={20} color="#9CA3AF" />
                                    </View>
                                    <TextInput
                                        className="block w-full pl-10 pr-3 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-input-bg-light dark:bg-input-bg-dark text-text-main-light dark:text-text-main-dark placeholder-gray-400 focus:border-primary sm:text-sm"
                                        placeholder="••••••••"
                                        secureTextEntry
                                        value={password}
                                        onChangeText={setPassword}
                                        placeholderTextColor="#9CA3AF"
                                    />
                                </View>
                            </View>

                            <TouchableOpacity
                                className="w-full flex items-center justify-center py-3.5 px-4 border border-transparent rounded-xl shadow-lg bg-primary active:bg-primary-hover mt-4"
                                onPress={handleLogin}
                            >
                                <Text className="text-base font-semibold text-white">
                                    Entrar
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View className="mt-8 flex-row justify-center">
                        <Text className="text-xs text-text-sub-light dark:text-text-sub-dark">
                            Não tem uma conta?{" "}
                        </Text>
                        <TouchableOpacity>
                            <Text className="text-xs font-medium text-primary hover:text-primary-hover">
                                Cadastre seu restaurante
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </SafeAreaView>
    );
}
