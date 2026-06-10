export interface CollaborationProvider {
  connect(): Promise<void>;

  disconnect(): Promise<void>;

  send(event: string, data: any): void;

  on(
    event: string,
    callback: (data: any) => void
  ): void;
}