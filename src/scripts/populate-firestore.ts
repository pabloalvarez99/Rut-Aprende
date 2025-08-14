// Script para poblar Firestore con el contenido del currículum chileno
// Se debe ejecutar con admin SDK (no incluido para mantener MVP simple)

import { INITIAL_CURRICULUM_DATA } from '../lib/curriculum-data';

export async function populateFirestore() {
	console.log('Poblando Firestore con contenido del currículum chileno...');
	
	// Esta función se puede usar con Admin SDK de Firebase para poblar datos iniciales
	// Por ahora, la app funciona con datos locales para el MVP
	
	const materials = INITIAL_CURRICULUM_DATA.map(item => ({
		...item,
		// Convertir dates a timestamps para Firestore
		createdAt: new Date(item.createdAt),
		updatedAt: new Date(item.updatedAt),
	}));
	
	console.log(`${materials.length} materiales listos para sincronizar`);
	
	// En producción, aquí iría el código para agregar a Firestore:
	// const batch = admin.firestore().batch();
	// materials.forEach(material => {
	//   const ref = admin.firestore().collection('materials').doc(material.id);
	//   batch.set(ref, material);
	// });
	// await batch.commit();
	
	return materials;
}

// Función para sincronizar contenido de fuentes oficiales
export async function syncOfficialContent() {
	console.log('Sincronizando con fuentes oficiales...');
	
	// TODO: Implementar scraping/API calls a:
	// - curriculumnacional.cl
	// - demre.cl
	// - Otros sitios oficiales
	
	// Por ahora retorna datos mock
	return INITIAL_CURRICULUM_DATA;
}

if (require.main === module) {
	populateFirestore().then(() => console.log('Script completado'));
} 