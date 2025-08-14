import RutLogin from "@/components/RutLogin";

export default function LoginPage() {
	return (
		<main className="min-h-screen bg-gradient-to-b from-blue-50 to-white p-6">
			<div className="max-w-md mx-auto pt-12">
				<div className="text-center mb-8">
					<h1 className="text-3xl font-bold text-gray-900 mb-2">
						📚 Rut Aprende
					</h1>
					<p className="text-gray-600">
						Ingresa con tu RUT para acceder al contenido personalizado
					</p>
				</div>
				<div className="bg-white rounded-lg shadow-lg border p-6">
					<RutLogin />
				</div>
				<div className="text-center mt-6">
					<a 
						href="/materials" 
						className="text-blue-600 text-sm hover:underline"
					>
						← Ver materiales sin registrarse
					</a>
				</div>
			</div>
		</main>
	);
} 