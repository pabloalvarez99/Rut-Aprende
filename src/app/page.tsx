export default function Home() {
	return (
		<main className="p-6">
			<h1 className="text-3xl font-bold">Rut Aprende</h1>
			<p className="mt-2 text-gray-600">Accede al contenido escolar oficial por RUT.</p>
			<div className="mt-6 flex gap-3">
				<a href="/login" className="bg-sky-600 text-white px-4 py-2 rounded">Ingresar</a>
				<a href="/materials" className="border px-4 py-2 rounded">Explorar materiales</a>
			</div>
		</main>
	);
} 