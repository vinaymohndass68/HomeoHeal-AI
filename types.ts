
export interface MedicineDetails {
  name: string;
  usage: string;
  indications: string[];
  dosage: string;
}

export interface GroundingSource {
  title?: string;
  uri?: string;
}

export interface AnalysisResult {
  text: string;
  sources: GroundingSource[];
}

export enum AppMode {
  SYMPTOM_CHECKER = 'SYMPTOM_CHECKER',
  MEDICINE_IDENTIFIER = 'MEDICINE_IDENTIFIER',
  IMAGE_EDITOR = 'IMAGE_EDITOR'
}
