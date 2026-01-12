import { AuthProvider } from "@/lib/AuthContext";
import "../styles/globals.css";

export const metadata = {
    title: "Internship Activity Tracker",
    description: "Track your daily internship progress",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>
                <AuthProvider>{children}</AuthProvider>
            </body>
        </html>
    );
}
