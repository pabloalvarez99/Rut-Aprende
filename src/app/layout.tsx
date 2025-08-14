import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
	title: "Rut Aprende",
	description: "Acceso a contenidos escolares por RUT",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="es">
			<head>
				<link rel="manifest" href="/manifest.json" />
				<meta name="theme-color" content="#0ea5e9" />
			</head>
			<body>{children}</body>
		</html>
	);
} 