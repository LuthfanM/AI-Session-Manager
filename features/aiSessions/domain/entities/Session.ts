import type { Message } from "./Message";

export type SessionSummary = {
  id: string;
  title: string;
  createdAt: string; 
  updatedAt: string; 
};

export type SessionDetail = SessionSummary & {
  messages: Message[];
};
