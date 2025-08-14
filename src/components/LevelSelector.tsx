"use client";
import { CURRICULUM_LEVELS, getLevelsByCategory, type CurriculumLevel } from '@/lib/curriculum';

interface LevelSelectorProps {
	selectedLevel?: string;
	onLevelSelect: (levelId: string) => void;
}

export default function LevelSelector({ selectedLevel, onLevelSelect }: LevelSelectorProps) {
	const basicaLevels = getLevelsByCategory('basica');
	const mediaLevels = getLevelsByCategory('media');

	return (
		<div className="space-y-4">
			<div>
				<h3 className="font-semibold text-gray-700 mb-2">Educación Básica</h3>
				<div className="grid grid-cols-4 gap-2">
					{basicaLevels.map((level) => (
						<button
							key={level.id}
							onClick={() => onLevelSelect(level.id)}
							className={`p-3 text-sm rounded-lg border transition-colors ${
								selectedLevel === level.id
									? 'bg-blue-600 text-white border-blue-600'
									: 'bg-white text-gray-700 border-gray-300 hover:bg-blue-50'
							}`}
						>
							{level.name}
						</button>
					))}
				</div>
			</div>

			<div>
				<h3 className="font-semibold text-gray-700 mb-2">Educación Media</h3>
				<div className="grid grid-cols-4 gap-2">
					{mediaLevels.map((level) => (
						<button
							key={level.id}
							onClick={() => onLevelSelect(level.id)}
							className={`p-3 text-sm rounded-lg border transition-colors ${
								selectedLevel === level.id
									? 'bg-green-600 text-white border-green-600'
									: 'bg-white text-gray-700 border-gray-300 hover:bg-green-50'
							}`}
						>
							{level.name}
						</button>
					))}
				</div>
			</div>
		</div>
	);
} 