import { useState, useCallback } from "react";

export interface Execution {
  _id: string;
  workflowId: string;
  status: "running" | "success" | "failed";
  logs: { message: string; timestamp: string }[];
  result: any;
  error: string | null;
  startedAt: string;
  completedAt: string | null;
}

export function useExecution(workflowId: string) {
  const [executing, setExecuting] = useState(false);
  const [execution, setExecution] = useState<Execution | null>(null);
  const [history, setHistory] = useState<Execution[]>([]);
  const [error, setError] = useState<string | null>(null);

  const execute = useCallback(async (initialVars?: Record<string, any>) => {
    setExecuting(true);
    setError(null);
    setExecution(null);
    try {
      const res = await fetch(`/api/workflows/${workflowId}/execute`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ initialVars: initialVars || {} }),
      });
      const data = await res.json();
      if (data.success) {
        setExecution(data.data);
      } else {
        setError(data.message || "Execution failed");
        setExecution(data.data ?? null);
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setExecuting(false);
    }
  }, [workflowId]);

  const fetchHistory = useCallback(async () => {
    try {
      const res = await fetch(`/api/workflows/${workflowId}/executions`);
      const data = await res.json();
      if (data.success) setHistory(data.data);
    } catch {
      // silent
    }
  }, [workflowId]);

  return { execute, executing, execution, history, fetchHistory, error };
}
