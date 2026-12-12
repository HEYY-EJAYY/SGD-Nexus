import type { ServicePlan } from "../api";

type ServicesPageProps = { plans: ServicePlan[] };

export function ServicesPage({ plans }: ServicesPageProps) {
  return (
    <main className="panel">
      <h1>Services</h1>
      <ul className="cards">
        {plans.map((plan) => (
          <li key={plan.id}>
            <span>{plan.category}</span>
            <h2>{plan.name}</h2>
            <p>{plan.summary}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}