import { CurriculumModule, CurriculumTaxonomyDefinition, Department } from "../../types";
import { THEMED_CONVERSATIONS } from "../themedConversations";

// Modular JSON Curriculum files
import taxonomyData from "./taxonomy.json";
import module01 from "./modules/module-01-front-office.json";
import module02 from "./modules/module-02-concierge.json";
import module03 from "./modules/module-03-food-beverage.json";
import module04 from "./modules/module-04-butler-service.json";
import module05 from "./modules/module-05-guest-relations.json";
import module06 from "./modules/module-06-housekeeping.json";
import module07 from "./modules/module-07-wellness-spa.json";
import module08 from "./modules/module-08-mice-events.json";
import module09 from "./modules/module-09-recreation-golf.json";
import module10 from "./modules/module-10-mixology-cigar.json";
import module11 from "./modules/module-11-private-aviation.json";
import module12 from "./modules/module-12-heritage-diplomacy.json";
import module13 from "./modules/module-13-specialty-cafe-gastronomy.json";

export const CURRICULUM_TAXONOMY: CurriculumTaxonomyDefinition = taxonomyData as unknown as CurriculumTaxonomyDefinition;

const RAW_JSON_MODULES: any[] = [
  module01,
  module02,
  module03,
  module04,
  module05,
  module06,
  module07,
  module08,
  module09,
  module10,
  module11,
  module12,
  module13,
];

// Enrich each modular JSON file with its themed conversations, contact hours, and full types
export const CURRICULUM_MODULES: CurriculumModule[] = RAW_JSON_MODULES.map((rawMod) => {
  return {
    ...rawMod,
    contactHours: rawMod.contactHours || 3,
    conversations: THEMED_CONVERSATIONS[rawMod.id] || [],
  } as CurriculumModule;
});

// Taxonomy & Curriculum Query Helpers
export function getModuleById(id: string): CurriculumModule | undefined {
  return CURRICULUM_MODULES.find((m) => m.id === id);
}

export function getModulesByDivision(divisionName: string): CurriculumModule[] {
  return CURRICULUM_MODULES.filter((m) => m.taxonomy?.division === divisionName);
}

export function getModulesByDepartment(department: Department): CurriculumModule[] {
  return CURRICULUM_MODULES.filter((m) => m.department === department);
}

export function getModulesByCompetency(level: string): CurriculumModule[] {
  return CURRICULUM_MODULES.filter((m) => m.taxonomy?.competencyLevel === level);
}

export function getTaxonomySummary() {
  const divisionCounts: Record<string, number> = {};
  const competencyCounts: Record<string, number> = {};

  CURRICULUM_MODULES.forEach((mod) => {
    if (mod.taxonomy?.division) {
      divisionCounts[mod.taxonomy.division] = (divisionCounts[mod.taxonomy.division] || 0) + 1;
    }
    if (mod.taxonomy?.competencyLevel) {
      competencyCounts[mod.taxonomy.competencyLevel] =
        (competencyCounts[mod.taxonomy.competencyLevel] || 0) + 1;
    }
  });

  return {
    totalModules: CURRICULUM_MODULES.length,
    totalContactHours: CURRICULUM_MODULES.reduce((acc, m) => acc + (m.contactHours || 3), 0),
    divisions: CURRICULUM_TAXONOMY.divisions,
    divisionCounts,
    competencyCounts,
    totalVocabulary: CURRICULUM_MODULES.reduce((acc, m) => acc + m.vocabulary.length, 0),
    totalDrills: CURRICULUM_MODULES.reduce((acc, m) => acc + m.pronunciationDrills.length, 0),
    totalScenarios: CURRICULUM_MODULES.reduce((acc, m) => acc + m.scenarios.length, 0),
    totalConversations: CURRICULUM_MODULES.reduce((acc, m) => acc + (m.conversations?.length || 0), 0),
  };
}
