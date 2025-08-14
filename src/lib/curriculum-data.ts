import type { CurriculumContent } from './curriculum';

export const INITIAL_CURRICULUM_DATA: CurriculumContent[] = [
	// 1° BÁSICO - MATEMÁTICA
	{
		id: '1b-mat-base',
		title: 'Bases Curriculares Matemática 1° Básico',
		level: '1B',
		subject: 'matematica',
		contentType: 'base_curricular',
		description: 'Bases curriculares oficiales para Matemática 1° básico',
		url: 'https://www.curriculumnacional.cl/curriculum/1o-6o-basico/matematica/1-basico',
		source: 'curriculumnacional',
		pdfUrl: 'https://www.curriculumnacional.cl/614/articles-22394_bases.pdf',
		year: 2024,
		createdAt: new Date(),
		updatedAt: new Date(),
	},
	{
		id: '1b-mat-programa',
		title: 'Programa de Estudio Matemática 1° Básico',
		level: '1B',
		subject: 'matematica',
		contentType: 'programa',
		description: 'Programa de estudio oficial con actividades y orientaciones',
		url: 'https://www.curriculumnacional.cl/curriculum/1o-6o-basico/matematica/1-basico',
		source: 'curriculumnacional',
		pdfUrl: 'https://www.curriculumnacional.cl/614/articles-22392_programa.pdf',
		year: 2024,
		createdAt: new Date(),
		updatedAt: new Date(),
	},
	{
		id: '1b-mat-oa01',
		title: 'OA 01: Contar números del 0 al 100',
		level: '1B',
		subject: 'matematica',
		contentType: 'objetivo',
		description: 'Contar números del 0 al 100 de 1 en 1, de 2 en 2, de 5 en 5 y de 10 en 10',
		url: 'https://www.curriculumnacional.cl/curriculum/1o-6o-basico/matematica/1-basico',
		source: 'curriculumnacional',
		isBasal: false,
		year: 2024,
		createdAt: new Date(),
		updatedAt: new Date(),
	},
	{
		id: '1b-mat-oa03',
		title: 'OA 03: Leer números del 0 al 20 (BASAL)',
		level: '1B',
		subject: 'matematica',
		contentType: 'objetivo',
		description: 'Leer números del 0 al 20 y representarlos en forma concreta, pictórica y simbólica',
		url: 'https://www.curriculumnacional.cl/curriculum/1o-6o-basico/matematica/1-basico',
		source: 'curriculumnacional',
		isBasal: true,
		year: 2024,
		createdAt: new Date(),
		updatedAt: new Date(),
	},

	// 1° BÁSICO - LENGUAJE
	{
		id: '1b-len-base',
		title: 'Bases Curriculares Lenguaje 1° Básico',
		level: '1B',
		subject: 'lenguaje',
		contentType: 'base_curricular',
		description: 'Bases curriculares oficiales para Lenguaje y Comunicación 1° básico',
		url: 'https://www.curriculumnacional.cl/curriculum/1o-6o-basico/lenguaje-y-comunicacion/1-basico',
		source: 'curriculumnacional',
		pdfUrl: 'https://www.curriculumnacional.cl/614/articles-22394_bases.pdf',
		year: 2024,
		createdAt: new Date(),
		updatedAt: new Date(),
	},

	// 3° MEDIO - MATEMÁTICA
	{
		id: '3m-mat-base',
		title: 'Bases Curriculares Matemática 3° Medio',
		level: '3M',
		subject: 'matematica',
		contentType: 'base_curricular',
		description: 'Bases curriculares oficiales para Matemática 3° medio',
		url: 'https://www.curriculumnacional.cl/curriculum/3o-4o-medio/matematica-3o-medio/3-medio-fg',
		source: 'curriculumnacional',
		pdfUrl: 'https://www.curriculumnacional.cl/614/articles-89957_bases.pdf',
		year: 2024,
		createdAt: new Date(),
		updatedAt: new Date(),
	},
	{
		id: '3m-mat-oa01',
		title: 'OA 01: Números Complejos',
		level: '3M',
		subject: 'matematica',
		contentType: 'objetivo',
		description: 'Resolver problemas de adición, sustracción, multiplicación y división de números complejos',
		url: 'https://www.curriculumnacional.cl/curriculum/3o-4o-medio/matematica-3o-medio/3-medio-fg',
		source: 'curriculumnacional',
		year: 2024,
		createdAt: new Date(),
		updatedAt: new Date(),
	},
	{
		id: '3m-mat-oa03',
		title: 'OA 03: Funciones Exponencial y Logarítmica',
		level: '3M',
		subject: 'matematica',
		contentType: 'objetivo',
		description: 'Aplicar modelos matemáticos que involucran funciones exponencial y logarítmica',
		url: 'https://www.curriculumnacional.cl/curriculum/3o-4o-medio/matematica-3o-medio/3-medio-fg',
		source: 'curriculumnacional',
		year: 2024,
		createdAt: new Date(),
		updatedAt: new Date(),
	},

	// CONTENIDO DEMRE/PAES
	{
		id: 'paes-mat-temario',
		title: 'Temario PAES Matemática 2024',
		level: '4M',
		subject: 'matematica',
		contentType: 'evaluacion',
		description: 'Temario oficial PAES Matemática para preparación universitaria',
		url: 'https://demre.cl/publicaciones/temarios-2024',
		source: 'demre',
		pdfUrl: 'https://demre.cl/wp-content/uploads/2023/06/temario-matematica-2024.pdf',
		year: 2024,
		createdAt: new Date(),
		updatedAt: new Date(),
	},
	{
		id: 'paes-len-temario',
		title: 'Temario PAES Comprensión Lectora 2024',
		level: '4M',
		subject: 'lenguaje',
		contentType: 'evaluacion',
		description: 'Temario oficial PAES Comprensión Lectora para preparación universitaria',
		url: 'https://demre.cl/publicaciones/temarios-2024',
		source: 'demre',
		pdfUrl: 'https://demre.cl/wp-content/uploads/2023/06/temario-comprension-lectora-2024.pdf',
		year: 2024,
		createdAt: new Date(),
		updatedAt: new Date(),
	},
];

export const SAMPLE_MATERIALS_BY_LEVEL = {
	'1B': INITIAL_CURRICULUM_DATA.filter(item => item.level === '1B'),
	'2B': [],
	'3B': [],
	'4B': [],
	'5B': [],
	'6B': [],
	'7B': [],
	'8B': [],
	'1M': [],
	'2M': [],
	'3M': INITIAL_CURRICULUM_DATA.filter(item => item.level === '3M'),
	'4M': INITIAL_CURRICULUM_DATA.filter(item => item.level === '4M'),
};

export function getMaterialsByLevel(levelId: string): CurriculumContent[] {
	return INITIAL_CURRICULUM_DATA.filter(item => item.level === levelId);
}

export function getMaterialsBySubject(subjectId: string): CurriculumContent[] {
	return INITIAL_CURRICULUM_DATA.filter(item => item.subject === subjectId);
}

export function getMaterialsByLevelAndSubject(levelId: string, subjectId: string): CurriculumContent[] {
	return INITIAL_CURRICULUM_DATA.filter(item => item.level === levelId && item.subject === subjectId);
} 