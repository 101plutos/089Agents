export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface Lead {
  id: string;
  name: string;
  company: string;
  email: string;
  phone?: string;
  message: string;
  package?: "audit" | "build" | "enterprise" | "managed";
  createdAt: string;
}

export interface PipelineClient {
  id: string;
  company: string;
  contact: string;
  email: string;
  package:
    | "AI Readiness Audit"
    | "Core Automation Build"
    | "Enterprise Integration"
    | "Managed AI Infrastructure";
  value: number;
  stage: PipelineStage;
  notes: string;
  createdAt: string;
}

export type PipelineStage =
  | "Prospect"
  | "Discovery Call"
  | "Audit Delivered"
  | "Proposal Sent"
  | "Pilot Active"
  | "Retainer";

export interface ServiceTier {
  id: string;
  name: string;
  germanName: string;
  price: string;
  priceNote: string;
  description: string;
  features: string[];
  cta: string;
  highlighted: boolean;
}

export interface ChatRequest {
  messages: Array<{
    role: "user" | "assistant";
    content: string;
  }>;
}
