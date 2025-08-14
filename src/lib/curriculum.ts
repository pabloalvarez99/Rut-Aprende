export interface CurriculumLevel {
	id: string;
	name: string;
	order: number;
	category: 'basica' | 'media';
}

export interface Subject {
	id: string;
	name: string;
	icon?: string;
	color?: string;
}

export interface CurriculumContent {
	id: string;
	title: string;
	level: string;
	subject: string;
	contentType: 'objetivo' | 'programa' | 'base_curricular' | 'recurso' | 'evaluacion';
	description?: string;
	url: string;
	source: 'mineduc' | 'demre' | 'curriculumnacional';
	pdfUrl?: string;
	year?: number;
	isBasal?: boolean;
	createdAt: Date;
	updatedAt: Date;
}

export const CURRICULUM_LEVELS: CurriculumLevel[] = [
	// Educación Básica
	{ id: '1B', name: '1° Básico', order: 1, category: 'basica' },
	{ id: '2B', name: '2° Básico', order: 2, category: 'basica' },
	{ id: '3B', name: '3° Básico', order: 3, category: 'basica' },
	{ id: '4B', name: '4° Básico', order: 4, category: 'basica' },
	{ id: '5B', name: '5° Básico', order: 5, category: 'basica' },
	{ id: '6B', name: '6° Básico', order: 6, category: 'basica' },
	{ id: '7B', name: '7° Básico', order: 7, category: 'basica' },
	{ id: '8B', name: '8° Básico', order: 8, category: 'basica' },
	
	// Educación Media
	{ id: '1M', name: '1° Medio', order: 9, category: 'media' },
	{ id: '2M', name: '2° Medio', order: 10, category: 'media' },
	{ id: '3M', name: '3° Medio', order: 11, category: 'media' },
	{ id: '4M', name: '4° Medio', order: 12, category: 'media' },
];

export const SUBJECTS: Subject[] = [
	{ id: 'matematica', name: 'Matemática', icon: '🔢', color: 'bg-blue-100 text-blue-800' },
	{ id: 'lenguaje', name: 'Lenguaje y Comunicación', icon: '📚', color: 'bg-green-100 text-green-800' },
	{ id: 'ciencias', name: 'Ciencias Naturales', icon: '🔬', color: 'bg-purple-100 text-purple-800' },
	{ id: 'historia', name: 'Historia, Geografía y Cs. Sociales', icon: '🌍', color: 'bg-orange-100 text-orange-800' },
	{ id: 'ingles', name: 'Inglés', icon: '🗣️', color: 'bg-pink-100 text-pink-800' },
	{ id: 'educacion_fisica', name: 'Educación Física y Salud', icon: '⚽', color: 'bg-red-100 text-red-800' },
	{ id: 'artes_visuales', name: 'Artes Visuales', icon: '🎨', color: 'bg-yellow-100 text-yellow-800' },
	{ id: 'musica', name: 'Música', icon: '🎵', color: 'bg-indigo-100 text-indigo-800' },
	{ id: 'tecnologia', name: 'Tecnología', icon: '💻', color: 'bg-gray-100 text-gray-800' },
	{ id: 'orientacion', name: 'Orientación', icon: '🧭', color: 'bg-cyan-100 text-cyan-800' },
];

export const CURRICULUM_URLS = {
	basica_1_6: 'https://www.curriculumnacional.cl/curriculum/1o-6o-basico/',
	basica_7_8: 'https://www.curriculumnacional.cl/curriculum/7o-8o-basico/',
	media: 'https://www.curriculumnacional.cl/curriculum/3o-4o-medio/',
	demre: 'https://demre.cl/publicaciones/temarios-2024',
	paes: 'https://demre.cl/publicaciones/paes'
} as const;

export function getLevelsByCategory(category: 'basica' | 'media'): CurriculumLevel[] {
	return CURRICULUM_LEVELS.filter(level => level.category === category);
}

export function getSubjectById(id: string): Subject | undefined {
	return SUBJECTS.find(subject => subject.id === id);
}

export function getLevelById(id: string): CurriculumLevel | undefined {
	return CURRICULUM_LEVELS.find(level => level.id === id);
}

export function buildCurriculumUrl(levelId: string, subjectId: string): string {
	const level = getLevelById(levelId);
	if (!level) return '';
	
	const baseUrl = 'https://www.curriculumnacional.cl/curriculum';
	
	if (['1B', '2B', '3B', '4B', '5B', '6B'].includes(levelId)) {
		return `${baseUrl}/1o-6o-basico/${subjectId}/${levelId.toLowerCase().replace('b', '-basico')}`;
	} else if (['7B', '8B'].includes(levelId)) {
		return `${baseUrl}/7o-8o-basico/${subjectId}/${levelId.toLowerCase().replace('b', '-basico')}`;
	} else if (['1M', '2M'].includes(levelId)) {
		return `${baseUrl}/1o-2o-medio/${subjectId}/${levelId.toLowerCase().replace('m', '-medio')}`;
	} else if (['3M', '4M'].includes(levelId)) {
		return `${baseUrl}/3o-4o-medio/${subjectId}/${levelId.toLowerCase().replace('m', '-medio')}`;
	}
	
	return '';
} 