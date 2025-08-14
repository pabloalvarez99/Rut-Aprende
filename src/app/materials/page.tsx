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
		<div className="min-h-screen bg-gray-50">
			<div className="bg-white border-b">
				<div className="max-w-7xl mx-auto p-6">
					<div className="flex items-center justify-between">
						<div>
							<h1 className="text-3xl font-bold text-gray-900 mb-2">
								📚 Contenido Educativo Oficial
							</h1>
							<p className="text-gray-600">
								Material del Ministerio de Educación y DEMRE
							</p>
						</div>
						<a 
							href="/"
							className="text-blue-600 hover:text-blue-700 text-sm font-medium"
						>
							← Volver al inicio
						</a>
					</div>
				</div>
			</div>

			<div className="max-w-7xl mx-auto p-6">
				<div className="grid lg:grid-cols-4 gap-6">
					<div className="lg:col-span-1 space-y-6">
						<div className="bg-white rounded-lg border shadow-sm p-4">
							<LevelSelector 
								selectedLevel={selectedLevel}
								onLevelSelect={setSelectedLevel}
							/>
						</div>
						
						<div className="bg-white rounded-lg border shadow-sm p-4">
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
								className="w-full p-3 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
							>
								🔄 Limpiar filtros
							</button>
						)}
					</div>

					<div className="lg:col-span-3">
						<div className="bg-white rounded-lg border shadow-sm">
							<div className="p-6 border-b bg-gray-50 rounded-t-lg">
								<h2 className="text-xl font-semibold text-gray-900">
									{selectedLevel || selectedSubject 
										? `${selectedLevelName} ${selectedSubjectName}`.trim() 
										: "Todos los materiales disponibles"
									}
								</h2>
								<p className="text-sm text-gray-600 mt-1">
									{filteredMaterials.length} materiales encontrados
								</p>
							</div>

							<div className="p-6">
								{filteredMaterials.length === 0 ? (
									<div className="text-center py-12 text-gray-500">
										<div className="text-4xl mb-4">📚</div>
										<p className="text-lg font-medium mb-2">No hay materiales disponibles</p>
										<p className="text-sm">Selecciona un nivel o asignatura diferente.</p>
									</div>
								) : (
									<div className="space-y-6">
										{filteredMaterials.map((material) => (
											<div key={material.id} className="border rounded-lg p-6 hover:shadow-md transition-shadow bg-white">
												<div className="flex items-start justify-between">
													<div className="flex-1">
														<h3 className="font-semibold text-gray-900 mb-2 text-lg">
															{material.title}
															{material.isBasal && (
																<span className="ml-2 text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full font-medium">
																	BASAL
																</span>
															)}
														</h3>
														<p className="text-gray-600 text-sm mb-4 leading-relaxed">
															{material.description}
														</p>
														
														<div className="flex flex-wrap gap-2 text-xs mb-4">
															<span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-medium">
																{getLevelById(material.level)?.name}
															</span>
															<span className="bg-green-100 text-green-800 px-3 py-1 rounded-full font-medium">
																{getSubjectById(material.subject)?.name}
															</span>
															<span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full font-medium">
																{getContentTypeLabel(material.contentType)}
															</span>
															<span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full font-medium">
																{getSourceLabel(material.source)}
															</span>
															{material.year && (
																<span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full font-medium">
																	{material.year}
																</span>
															)}
														</div>
													</div>
												</div>

												<div className="flex gap-3 pt-4 border-t">
													<a 
														href={material.url} 
														target="_blank" 
														rel="noopener noreferrer"
														className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition-colors font-medium flex items-center gap-2"
													>
														🌐 Ver contenido oficial
													</a>
													{material.pdfUrl && (
														<a 
															href={material.pdfUrl} 
															target="_blank" 
															rel="noopener noreferrer"
															className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-red-700 transition-colors font-medium flex items-center gap-2"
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
			</div>
		</div>
	);
} 