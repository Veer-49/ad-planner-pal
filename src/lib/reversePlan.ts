/** Delivery a new budget buys at the estimate's cost per unit. */
export const reverseFromBudget = (cost: number, metric: number, budget: number) =>
  cost > 0 ? (budget * metric) / cost : 0;
/** Budget needed for a delivery goal at the estimate's cost per unit. */
export const reverseFromGoal = (cost: number, metric: number, goal: number) =>
  metric > 0 ? (goal * cost) / metric : 0;
