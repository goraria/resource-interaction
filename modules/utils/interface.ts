import type { Event as HonoEvent, Binding as HonoBinding } from "@gorth-com/principle/utils/interface";
import type { Session } from "@/utils/interface";
import type { User } from "@/database/schema";

export type Event = HonoEvent<Binding["Variables"]>;

export type ServiceAccess = "read" | "write";

export type Binding = HonoBinding<Partial<Session>>;

export interface AuthContext {
  application: string;
  clientId: string;
  scopes: string[];
  sessionId: string | null;
  user: User;
}
