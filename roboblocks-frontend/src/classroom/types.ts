export type ClassroomView =
  | "blocks"
  | "circuits"
  | "split";

export type UserRole =
  | "teacher"
  | "student";

export interface Participant {
  id: string;
  name: string;
  role: UserRole;
}

export interface ClassroomState {
  roomId: string;

  readonly: boolean;

  view: ClassroomView;

  participants: Participant[];

  blocklyXml: string;

  nodes: any[];

  edges: any[];
}