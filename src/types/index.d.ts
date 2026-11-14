import type { CustomCardFeatureEntry } from 'custom-card-helpers';

export {};

declare global {
  interface Window {
    customCardFeatures: CustomCardFeatureEntry[];
  }
}
