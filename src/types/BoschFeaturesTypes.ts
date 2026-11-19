import type { LovelaceCardFeatureConfig } from 'custom-card-helpers';

export type BoschDishwasherOptionsFeatureConfig = LovelaceCardFeatureConfig & {
  option_order?: string[];
  option_hidden?: string[];
};

export type BoschDishwasherTimeFeatureConfig = LovelaceCardFeatureConfig & {
  show_remaining_time?: boolean;
};

export type BoschDishwasherProgramsFeatureConfig = LovelaceCardFeatureConfig & {
  program_order?: string[];
  program_hidden?: string[];
};

export type BoschOvenControlsFeatureConfig = LovelaceCardFeatureConfig & {};

export type BoschCatalogItem = {
  name: string;
  icon?: string;
};

export type BoschEntity = {
  type: string;
  suffix: string;
};
