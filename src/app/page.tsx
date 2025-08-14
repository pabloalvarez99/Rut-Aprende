export default function Home() {
	return (
		<main className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
			<div className="max-w-4xl mx-auto p-6 pt-12">
				<div className="text-center mb-12">
					<h1 className="text-5xl font-bold text-gray-900 mb-4">
						📚 Rut Aprende
					</h1>
					<p className="text-xl text-gray-600 mb-8">
						Accede a todo el contenido educativo oficial de Chile con tu RUT
					</p>
					<p className="text-gray-500 max-w-2xl mx-auto">
						Material oficial del Ministerio de Educación, DEMRE y Currículum Nacional. 
						Desde 1° Básico hasta 4° Medio, todo en un solo lugar.
					</p>
				</div>

				<div className="grid md:grid-cols-2 gap-6 mb-12">
					<div className="bg-white rounded-lg border shadow-sm p-6">
						<h3 className="text-xl font-semibold mb-3 text-gray-900">🎓 Educación Básica</h3>
						<p className="text-gray-600 mb-4">
							Contenido oficial para 1° a 8° básico en todas las asignaturas principales.
						</p>
						<ul className="text-sm text-gray-500 space-y-1">
							<li>• Bases Curriculares oficiales</li>
							<li>• Programas de Estudio</li>
							<li>• Objetivos de Aprendizaje</li>
							<li>• Material didáctico</li>
						</ul>
					</div>

					<div className="bg-white rounded-lg border shadow-sm p-6">
						<h3 className="text-xl font-semibold mb-3 text-gray-900">🎯 Educación Media</h3>
						<p className="text-gray-600 mb-4">
							Preparación completa para 1° a 4° medio, incluyendo material PAES y DEMRE.
						</p>
						<ul className="text-sm text-gray-500 space-y-1">
							<li>• Temarios PAES actualizados</li>
							<li>• Contenido DEMRE oficial</li>
							<li>• Preparación universitaria</li>
							<li>• Material especializado por área</li>
						</ul>
					</div>
				</div>

				<div className="text-center space-y-4">
					<div className="flex flex-col sm:flex-row gap-4 justify-center">
						<a 
							href="/materials" 
							className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors shadow-md"
						>
							🌐 Explorar contenido
						</a>
						<a 
							href="/login" 
							className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-colors"
						>
							🔐 Acceder con RUT
						</a>
					</div>
					<p className="text-sm text-gray-500">
						No se requiere registro para explorar el contenido público
					</p>
				</div>

				<div className="mt-16 bg-gray-50 rounded-lg p-8">
					<h3 className="text-2xl font-semibold text-center mb-6 text-gray-900">
						📋 Asignaturas Disponibles
					</h3>
					<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 text-center">
						{[
							{ icon: '🔢', name: 'Matemática' },
							{ icon: '📚', name: 'Lenguaje' },
							{ icon: '🔬', name: 'Ciencias' },
							{ icon: '🌍', name: 'Historia' },
							{ icon: '🗣️', name: 'Inglés' },
							{ icon: '⚽', name: 'Ed. Física' },
							{ icon: '🎨', name: 'Artes' },
							{ icon: '🎵', name: 'Música' },
							{ icon: '💻', name: 'Tecnología' },
							{ icon: '🧭', name: 'Orientación' },
						].map((subject) => (
							<div key={subject.name} className="p-3">
								<div className="text-3xl mb-2">{subject.icon}</div>
								<div className="text-sm font-medium text-gray-700">{subject.name}</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</main>
	);
} 