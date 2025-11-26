export interface StoryboardScene {
  id: number;
  time_location: string;
  action: string;
  emotion: string;
  visual_description: string;
  midjourney_prompt: string;
  sora_prompt: string;
}

export interface GenerationResult {
  scenes: StoryboardScene[];
}

export enum AppStatus {
  IDLE = 'IDLE',
  GENERATING = 'GENERATING',
  COMPLETE = 'COMPLETE',
  ERROR = 'ERROR'
}