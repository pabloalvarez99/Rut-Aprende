"use client";
import { SUBJECTS, type Subject } from '@/lib/curriculum';

interface SubjectSelectorProps {
	selectedSubject?: string;
	onSubjectSelect: (subjectId: string) => void;
}

export default function SubjectSelector({ selectedSubject, onSubjectSelect }: SubjectSelectorProps) {
	return (
		<div className="space-y-2">
			<h3 className="font-semibold text-gray-700 mb-3">Asignaturas</h3>
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
				{SUBJECTS.map((subject) => (
					<button
						key={subject.id}
						onClick={() => onSubjectSelect(subject.id)}
						className={`p-4 rounded-lg border text-left transition-all hover:shadow-md ${
							selectedSubject === subject.id
								? `${subject.color} border-gray-400 shadow-md`
								: 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
						}`}
					>
						<div className="flex items-center space-x-3">
							<span className="text-2xl">{subject.icon}</span>
							<span className="font-medium text-sm">{subject.name}</span>
						</div>
					</button>
				))}
			</div>
		</div>
	);
} 