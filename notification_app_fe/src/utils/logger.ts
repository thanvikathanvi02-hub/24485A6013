import { ACCESS_TOKEN, API_BASE } from '../config';

export async function Log(stack: string, level: string, packageName: string, message: string) {
  try {
    await fetch(`${API_BASE}/logs`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${ACCESS_TOKEN}`
      },
      body: JSON.stringify({ 
        stack, 
        level, 
        package: packageName, 
        message 
      })
    });
  } catch (error) {
    console.error("Logging failed:", error);
  }
}