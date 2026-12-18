import type { TransmissionEditorial } from "../lib/current-transmission";
export type { TransmissionEditorial } from "../lib/current-transmission";

/** Editable launch drafts; update the date when revising the manual signals. */
export const currentTransmission: TransmissionEditorial = {
  updatedOn: "2026-12-17",
  nowBuilding: {
    headline: "BIRDSVIEW",
    supportingText: "Explore a 3D globe, bird's-eye views, and surprising geography facts.",
    destination: "/work/birdsview",
  },
  nextExperiment: {
    headline: "PIRATE WORLD",
    supportingText: "Exploring a 3D pirate adventure for players of all ages.",
  },
};
