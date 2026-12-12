export type ServicePlan = {
  id: number;
  name: string;
  summary: string;
  category: string;
};

export type Consultation = {
  id: number;
  fullName: string;
  email: string;
  message: string;
};

export async function fetchPlans(): Promise<ServicePlan[]> {
  const response = await fetch("/api/plans");
  if (!response.ok) {
    throw new Error("Request failed");
  }
  return response.json() as Promise<ServicePlan[]>;
}

export async function createConsultation(input: Omit<Consultation, "id">): Promise<Consultation> {
  const response = await fetch("/api/consultations", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input)
  });
  if (!response.ok) {
    throw new Error("Request failed");
  }
  return response.json() as Promise<Consultation>;
}