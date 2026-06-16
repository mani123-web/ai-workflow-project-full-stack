import { ExecutionContext } from "../executor/executionContext";

export async function handleConditionNode(
  node: any,
  ctx: ExecutionContext
): Promise<boolean> {
  const { conditionType, field, value } = node.data || {};

  if (!field) {
    ctx.addLog("Condition node: no field configured, defaulting to true");
    ctx.setVariable("__conditionResult", true);
    return true;
  }

  const actual = String(ctx.getVariable(field) ?? "");
  const expected = String(value ?? "");

  let result = false;
  switch (conditionType) {
    case "equals":
      result = actual === expected;
      break;
    case "contains":
      result = actual.toLowerCase().includes(expected.toLowerCase());
      break;
    case "greaterThan":
      result = parseFloat(actual) > parseFloat(expected);
      break;
    case "lessThan":
      result = parseFloat(actual) < parseFloat(expected);
      break;
    default:
      result = Boolean(actual);
  }

  ctx.setVariable("__conditionResult", result);
  ctx.addLog(
    `Condition [${field} ${conditionType} "${expected}"]: actual="${actual}" → ${result}`
  );
  return result;
}
