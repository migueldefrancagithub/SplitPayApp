import "../global.css";
import { Slot } from "expo-router";
import Head from "expo-router/head";

export default function Layout() {
    return (
        <>
            <Head>
                <link rel="manifest" href="/manifest.json" />
            </Head>
            <Slot />
        </>
    );
}
