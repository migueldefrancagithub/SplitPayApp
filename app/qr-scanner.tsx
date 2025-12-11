import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { CameraView, CameraType, useCameraPermissions } from "expo-camera";
import { useRouter } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

export default function QRScannerScreen() {
    const router = useRouter();
    const [permission, requestPermission] = useCameraPermissions();
    const [scanned, setScanned] = useState(false);
    const [facing, setFacing] = useState<CameraType>("back");

    useEffect(() => {
        if (!permission) {
            requestPermission();
        }
    }, [permission]);

    if (!permission) {
        // Camera permissions are still loading.
        return <View />;
    }

    if (!permission.granted) {
        // Camera permissions are not granted yet.
        return (
            <View className="flex-1 justify-center items-center bg-black">
                <Text className="text-white text-center mb-4">
                    Precisamos da sua permissão para usar a câmera
                </Text>
                <TouchableOpacity
                    onPress={requestPermission}
                    className="bg-primary px-4 py-2 rounded-lg"
                >
                    <Text className="text-white font-bold">Conceder Permissão</Text>
                </TouchableOpacity>
            </View>
        );
    }

    const handleBarCodeScanned = ({ type, data }: { type: string; data: string }) => {
        setScanned(true);
        // Navigate to split bill or handle the data
        // For now, just go to split bill
        router.push("/split-bill");
    };

    return (
        <View className="flex-1 bg-black">
            <CameraView
                style={StyleSheet.absoluteFillObject}
                facing={facing}
                onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
                barcodeScannerSettings={{
                    barcodeTypes: ["qr"],
                }}
            />

            {/* Overlay */}
            <SafeAreaView className="flex-1 justify-between">
                {/* Header */}
                <View className="items-center pt-4">
                    <View className="flex-row items-center gap-2 mb-4">
                        <Text className="text-3xl font-bold tracking-tight text-white drop-shadow-md">
                            SplitPay
                        </Text>
                        <MaterialIcons name="qr-code-scanner" size={24} color="white" style={{ opacity: 0.9 }} />
                    </View>
                </View>

                {/* Scanner Frame */}
                <View className="items-center justify-center relative">
                    <View className="w-[280px] h-[280px] relative">
                        <View className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-white rounded-tl-3xl" />
                        <View className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-white rounded-tr-3xl" />
                        <View className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-white rounded-bl-3xl" />
                        <View className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-white rounded-br-3xl" />

                        {/* Scan Line Animation (Static for now) */}
                        <View className="absolute left-4 right-4 top-1/2 h-1 bg-blue-400 rounded-full opacity-80 shadow-[0_0_15px_rgba(96,165,250,0.8)]" />
                    </View>
                    <View className="absolute -bottom-24">
                        <Text className="text-6xl text-white font-bold opacity-80 rotate-[-5deg] drop-shadow-lg">
                            table 7
                        </Text>
                    </View>
                </View>

                {/* Footer Controls */}
                <View className="items-center pb-12 px-8">
                    <View className="bg-black/40 backdrop-blur-md rounded-2xl p-4 w-full max-w-sm border border-white/10 mb-8">
                        <Text className="text-white/90 font-medium text-sm text-center">
                            Por favor, alinhe o código QR dentro das linhas para digitalizar e prosseguir.
                        </Text>
                        <Text className="text-white/60 text-xs mt-2 text-center">
                            Funciona com códigos de mesa e comanda.
                        </Text>
                    </View>

                    <View className="flex-row items-center gap-10">
                        <TouchableOpacity className="items-center gap-1">
                            <View className="w-12 h-12 rounded-full bg-white/10 items-center justify-center border border-white/10">
                                <MaterialIcons name="flash-on" size={24} color="white" />
                            </View>
                            <Text className="text-xs text-white/70">Flash</Text>
                        </TouchableOpacity>

                        <View className="w-16 h-16 rounded-full border-4 border-white items-center justify-center bg-white/10">
                            <View className="w-12 h-12 bg-white rounded-full" />
                        </View>

                        <TouchableOpacity className="items-center gap-1">
                            <View className="w-12 h-12 rounded-full bg-white/10 items-center justify-center border border-white/10">
                                <MaterialIcons name="image" size={24} color="white" />
                            </View>
                            <Text className="text-xs text-white/70">Galeria</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </SafeAreaView>

            {/* Close Button */}
            <TouchableOpacity
                className="absolute top-12 left-6 z-50 bg-black/20 p-2 rounded-full"
                onPress={() => router.back()}
            >
                <MaterialIcons name="close" size={24} color="white" />
            </TouchableOpacity>
        </View>
    );
}
