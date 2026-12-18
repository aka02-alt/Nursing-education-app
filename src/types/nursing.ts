export type Language = 'ar' | 'en';

export type SpecialtyId =
  | 'med_surg'
  | 'pediatrics'
  | 'critical_care'
  | 'ob_gyn'
  | 'psychiatric'
  | 'nursing_admin';

export type DifficultyId = 'recall' | 'application' | 'critical_thinking';

export type RubricRating = 'excellent' | 'satisfactory' | 'needs_improvement';

export interface MetricItem {
  label: string;
  value: string;
}

export interface LabOrKpiResult {
  testName: string;
  value: string;
  normalRange: string;
  flag: 'normal' | 'high' | 'low' | 'critical';
}

export interface CaseDiagnosis {
  code: string;
  diagnosis: string;
  relatedTo: string;
  evidencedBy: string;
  priority: 'urgent' | 'moderate' | 'routine';
}

export interface CaseIntervention {
  title: string;
  action: string;
  rationale: string;
  expectedOutcome: string;
}

export interface ClinicalCase {
  id: string;
  language: Language;
  title: string;
  specialtyId: SpecialtyId;
  isAdministrative: boolean;
  subjectProfile: {
    name: string;
    roleOrAge: string;
    contextLabel: string;
    unit: string;
    chiefIssue: string;
  };
  scenarioSummary: string;
  backgroundHistory: string[];
  metrics: MetricItem[];
  indicators: LabOrKpiResult[];
  diagnoses: CaseDiagnosis[];
  interventions: CaseIntervention[];
  generatedBy?: 'ai' | 'sample';
}

export interface McqQuestion {
  id: string;
  stem: string;
  options: string[];
  correctIndex: number;
  rationale: string;
  clinicalDomain: string;
  difficultyId: DifficultyId;
}

export interface McqSet {
  id: string;
  language: Language;
  topic: string;
  specialtyId: SpecialtyId;
  difficultyId: DifficultyId;
  questions: McqQuestion[];
  generatedBy?: 'ai' | 'sample';
}

export interface RubricCriterion {
  id: string;
  weight: number;
  rating: RubricRating;
}

export interface SavedEvaluation {
  id: string;
  studentName: string;
  studentId: string;
  clinicalUnit: string;
  date: string;
  totalScore: number;
  gradeLabel: string;
  criteria: RubricCriterion[];
  feedback: string;
}
