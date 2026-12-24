export type ServiceId =
  | "plumbing"
  | "electrics"
  | "doors"
  | "handyman"
  | "finishing"
  | "appliances";

export interface Service {
  id: ServiceId;
  icon: string;
  title: string;
  description: string;
}
