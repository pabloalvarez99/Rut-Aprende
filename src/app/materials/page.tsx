"use client";
import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, getDocs, limit, orderBy, query } from "firebase/firestore";

interface Material {
	id: string;
	title: string;
	grade: string;
	subject: string;
	type: string;
	url?: string;
	storagePath?: string;
	source?: string;
}

export default function MaterialsPage() {
	const [items, setItems] = useState<Material[]>([]);

	useEffect(() => {
		(async () => {
			try {
				const q = query(collection(db, "materials"), orderBy("updatedAt", "desc"), limit(50));
				const snap = await getDocs(q);
				setItems(snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) })) as Material[]);
			} catch (e) {
				console.warn("Firestore no disponible aún. Muestra demo.");
				setItems([]);
			}
		})();
	}, []);

	return (
		<main className="p-6">
			<h1 className="text-2xl font-semibold mb-4">Materiales</h1>
			{items.length === 0 && <p className="text-gray-600">Aún no hay materiales cargados.</p>}
			<ul className="space-y-2">
				{items.map((m) => (
					<li key={m.id} className="border rounded p-3">
						<div className="font-medium">{m.title}</div>
						<div className="text-sm text-gray-600">{m.grade} • {m.subject} • {m.source}</div>
						{m.url && (
							<a className="text-sky-600 underline" href={m.url} target="_blank" rel="noreferrer">Abrir</a>
						)}
					</li>
				))}
			</ul>
		</main>
	);
} 