export interface ExecutionContext {
  workflowId: string;
  executionId: string;
  userId: string;
  variables: Record<string, any>;
  logs: string[];

  setVariable(key: string, value: any): void;
  getVariable(key: string): any;
  addLog(message: string): void;
}

export function createExecutionContext(
  workflowId: string,
  executionId: string,
  userId: string,
  initialVars: Record<string, any> = {}
): ExecutionContext {
  const variables: Record<string, any> = { ...initialVars };
  const logs: string[] = [];

  return {
    workflowId,
    executionId,
    userId,
    variables,
    logs,
    setVariable(key, value) {
      variables[key] = value;
    },
    getVariable(key) {
      return variables[key];
    },
    addLog(message) {
      logs.push(`[${new Date().toISOString()}] ${message}`);
    },
  };
}
