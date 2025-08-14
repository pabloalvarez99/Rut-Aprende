"use client";
import { useState, useMemo } from "react";
import LevelSelector from "@/components/LevelSelector";
import SubjectSelector from "@/components/SubjectSelector";
import { getMaterialsByLevelAndSubject, getMaterialsByLevel, getMaterialsBySubject, INITIAL_CURRICULUM_DATA } from "@/lib/curriculum-data";
import { getLevelById, getSubjectById, type CurriculumContent } from "@/lib/curriculum";

export default function MaterialsPage() {
	const [selectedLevel, setSelectedLevel] = useState<string>("");
	const [selectedSubject, setSelectedSubject] = useState<string>("");

	const filteredMaterials = useMemo(() => {
		if (selectedLevel && selectedSubject) {
			return getMaterialsByLevelAndSubject(selectedLevel, selectedSubject);
		} else if (selectedLevel) {
			return getMaterialsByLevel(selectedLevel);
		} else if (selectedSubject) {
			return getMaterialsBySubject(selectedSubject);
		} else {
			return INITIAL_CURRICULUM_DATA;
		}
	}, [selectedLevel, selectedSubject]);

	const selectedLevelName = selectedLevel ? getLevelById(selectedLevel)?.name : "";
	const selectedSubjectName = selectedSubject ? getSubjectById(selectedSubject)?.name : "";

	const getContentTypeLabel = (type: CurriculumContent['contentType']) => {
		const labels = {
			'objetivo': 'Objetivo de Aprendizaje',
			'programa': 'Programa de Estudio',
			'base_curricular': 'Bases Curriculares',
			'recurso': 'Recurso Didáctico',
			'evaluacion': 'Material de Evaluación'
		};
		return labels[type];
	};

	const getSourceLabel = (source: CurriculumContent['source']) => {
		const labels = {
			'mineduc': 'MINEDUC',
			'demre': 'DEMRE',
			'curriculumnacional': 'Currículum Nacional'
		};
		return labels[source];
	};

	return (
		<main className="max-w-7xl mx-auto p-6">
			<div className="mb-6">
				<h1 className="text-3xl font-bold text-gray-900 mb-2">Contenido Educativo Oficial</h1>
				<p className="text-gray-600">Accede al material oficial del Ministerio de Educación y DEMRE</p>
			</div>

			<div className="grid lg:grid-cols-4 gap-6">
				<div className="lg:col-span-1 space-y-6">
					<div className="bg-white rounded-lg border p-4">
						<LevelSelector 
							selectedLevel={selectedLevel}
							onLevelSelect={setSelectedLevel}
						/>
					</div>
					
					<div className="bg-white rounded-lg border p-4">
						<SubjectSelector 
							selectedSubject={selectedSubject}
							onSubjectSelect={setSelectedSubject}
						/>
					</div>
					
					{(selectedLevel || selectedSubject) && (
						<button 
							onClick={() => {
								setSelectedLevel("");
								setSelectedSubject("");
							}}
							className="w-full p-2 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200"
						>
							🔄 Limpiar filtros
						</button>
					)}
				</div>

				<div className="lg:col-span-3">
					<div className="bg-white rounded-lg border">
						<div className="p-4 border-b">
							<h2 className="text-xl font-semibold">
								{selectedLevel || selectedSubject 
									? `${selectedLevelName} ${selectedSubjectName}`.trim() 
									: "Todos los materiales"
								}
							</h2>
							<p className="text-sm text-gray-600 mt-1">
								{filteredMaterials.length} materiales encontrados
							</p>
						</div>

						<div className="p-4">
							{filteredMaterials.length === 0 ? (
								<div className="text-center py-8 text-gray-500">
									<p>No hay materiales disponibles para esta selección.</p>
									<p className="text-sm mt-2">Selecciona un nivel o asignatura diferente.</p>
								</div>
							) : (
								<div className="space-y-4">
									{filteredMaterials.map((material) => (
										<div key={material.id} className="border rounded-lg p-4 hover:shadow-sm transition-shadow">
											<div className="flex items-start justify-between">
												<div className="flex-1">
													<h3 className="font-semibold text-gray-900 mb-1">
														{material.title}
														{material.isBasal && <span className="ml-2 text-xs bg-red-100 text-red-700 px-2 py-1 rounded">BASAL</span>}
													</h3>
													<p className="text-gray-600 text-sm mb-3">{material.description}</p>
													
													<div className="flex flex-wrap gap-2 text-xs">
														<span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
															{getLevelById(material.level)?.name}
														</span>
														<span className="bg-green-100 text-green-800 px-2 py-1 rounded">
															{getSubjectById(material.subject)?.name}
														</span>
														<span className="bg-purple-100 text-purple-800 px-2 py-1 rounded">
															{getContentTypeLabel(material.contentType)}
														</span>
														<span className="bg-orange-100 text-orange-800 px-2 py-1 rounded">
															{getSourceLabel(material.source)}
														</span>
														{material.year && (
															<span className="bg-gray-100 text-gray-700 px-2 py-1 rounded">
																{material.year}
															</span>
														)}
													</div>
												</div>
											</div>

											<div className="flex gap-2 mt-4">
												<a 
													href={material.url} 
													target="_blank" 
													rel="noopener noreferrer"
													className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700 transition-colors"
												>
													🌐 Ver online
												</a>
												{material.pdfUrl && (
													<a 
														href={material.pdfUrl} 
														target="_blank" 
														rel="noopener noreferrer"
														className="bg-red-600 text-white px-4 py-2 rounded text-sm hover:bg-red-700 transition-colors"
													>
														📄 Descargar PDF
													</a>
												)}
											</div>
										</div>
									))}
								</div>
							)}
						</div>
					</div>
				</div>
			</div>
		</main>
	);
} 