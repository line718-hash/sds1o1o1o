export enum InteractionState {
  SCATTERED = 'SCATTERED',
  TREE_SHAPE = 'TREE_SHAPE'
}

export interface ParticleData {
  initialPosition: [number, number, number];
  treePosition: [number, number, number];
  scatterPosition: [number, number, number];
  color: string;
  size: number;
  speed: number;
  phase: number;
}