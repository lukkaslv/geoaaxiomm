
export interface Axiom {
  id: string;
  title: string;
  essence: string;
  depth: string;
  practice: string;
}

export interface Level {
  id: number;
  title: string;
  subtitle: string;
  axioms: Axiom[];
}

export interface ProgressState {
  completedAxioms: string[];
  notes: Record<string, string>;
}
