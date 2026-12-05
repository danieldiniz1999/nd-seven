export interface EvolutionInstanceInfo {
  instanceName: string;
  status: "open" | "close" | "connecting" | "unknown";
  qrcode?: {
    base64?: string;
    code?: string;
  };
}

export interface EvolutionSendTextOptions {
  number: string;
  text: string;
  delay?: number;
}

export const DEFAULT_EVOLUTION_URL = "https://api.nissidigital.com.br";
export const DEFAULT_EVOLUTION_INSTANCE = "ndseven";
export const DEFAULT_EVOLUTION_API_KEY = "B6D711FCDE4D4FD5936544120E713976";

export class EvolutionApiClient {
  private baseUrl: string;
  private apiKey: string;
  private defaultInstance: string;

  constructor(options?: { baseUrl?: string; apiKey?: string; defaultInstance?: string }) {
    const envUrl =
      typeof process !== "undefined"
        ? process.env?.["EVOLUTION_API_URL"] || process.env?.["VITE_EVOLUTION_API_URL"]
        : undefined;

    const envKey =
      typeof process !== "undefined"
        ? process.env?.["EVOLUTION_API_KEY"] || process.env?.["VITE_EVOLUTION_API_KEY"]
        : undefined;

    const envInstance =
      typeof process !== "undefined"
        ? process.env?.["EVOLUTION_INSTANCE_NAME"] || process.env?.["VITE_EVOLUTION_INSTANCE_NAME"]
        : undefined;

    this.baseUrl = (options?.baseUrl || envUrl || DEFAULT_EVOLUTION_URL).replace(/\/+$/, "");
    this.apiKey = options?.apiKey || envKey || DEFAULT_EVOLUTION_API_KEY;
    this.defaultInstance = options?.defaultInstance || envInstance || DEFAULT_EVOLUTION_INSTANCE;
  }

  private getHeaders(): Record<string, string> {
    return {
      "Content-Type": "application/json",
      apikey: this.apiKey,
    };
  }

  /**
   * Obtém status da conexão da instância WhatsApp
   */
  async getInstanceStatus(
    instanceName?: string,
  ): Promise<{ connected: boolean; state: string; data?: Record<string, unknown> }> {
    const inst = instanceName || this.defaultInstance;
    try {
      const response = await fetch(
        `${this.baseUrl}/instance/connectionState/${encodeURIComponent(inst)}`,
        {
          method: "GET",
          headers: this.getHeaders(),
          signal: AbortSignal.timeout(8000),
        },
      );

      if (!response.ok) {
        return { connected: false, state: "disconnected" };
      }

      let data: Record<string, unknown> = {};
      try {
        data = (await response.json()) as Record<string, unknown>;
      } catch {
        data = {};
      }
      const instance = data["instance"] as { state?: string } | undefined;
      const state = instance?.state ?? (data["state"] as string | undefined) ?? "unknown";
      return {
        connected: state === "open",
        state,
        data,
      };
    } catch (err) {
      console.warn(`[Evolution API] Erro ao consultar status da instância ${inst}:`, err);
      return { connected: false, state: "error" };
    }
  }

  /**
   * Cria a instância do WhatsApp neste servidor, quando ela ainda não
   * existe. Sem isso o connect devolve 404 e nenhum QR Code é gerado.
   */
  async createInstance(instanceName?: string): Promise<boolean> {
    const inst = instanceName || this.defaultInstance;
    try {
      const response = await fetch(`${this.baseUrl}/instance/create`, {
        method: "POST",
        headers: this.getHeaders(),
        body: JSON.stringify({
          instanceName: inst,
          qrcode: true,
          integration: "WHATSAPP-BAILEYS",
        }),
        signal: AbortSignal.timeout(15000),
      });
      return response.ok;
    } catch {
      return false;
    }
  }

  /**
   * Gera ou recupera o QR Code para conectar a instância do WhatsApp
   */
  async connectInstance(instanceName?: string): Promise<{
    base64?: string | undefined;
    code?: string | undefined;
    pairingCode?: string | undefined;
  }> {
    const inst = instanceName || this.defaultInstance;
    const fetchConnect = () =>
      fetch(`${this.baseUrl}/instance/connect/${encodeURIComponent(inst)}`, {
        method: "GET",
        headers: this.getHeaders(),
        signal: AbortSignal.timeout(15000),
      });
    let response = await fetchConnect();

    // Instância inexistente (404): cria e tenta de novo uma vez, para o
    // QR Code aparecer sem o administrador precisar criar na mão.
    if (response.status === 404) {
      const created = await this.createInstance(inst);
      if (!created) {
        throw new Error(
          `Evolution API retornou status 404: a instância "${inst}" não existe e não foi criada`,
        );
      }
      response = await fetchConnect();
    }

    if (!response.ok) {
      throw new Error(`Evolution API retornou status ${response.status}`);
    }

    let data: Record<string, unknown> = {};
    try {
      data = (await response.json()) as Record<string, unknown>;
    } catch {
      data = {};
    }
    const qrcode = data["qrcode"] as { base64?: string; code?: string } | undefined;
    return {
      base64: (data["base64"] as string | undefined) ?? qrcode?.base64,
      code: (data["code"] as string | undefined) ?? qrcode?.code,
      pairingCode: data["pairingCode"] as string | undefined,
    };
  }

  /**
   * Envia uma mensagem de texto via WhatsApp
   */
  async sendTextMessage(
    options: EvolutionSendTextOptions,
    instanceName?: string,
  ): Promise<{ success: boolean; data?: Record<string, unknown>; error?: string }> {
    const inst = instanceName || this.defaultInstance;
    const cleanNumber = options.number.replace(/\D/g, "");

    try {
      const response = await fetch(`${this.baseUrl}/message/sendText/${encodeURIComponent(inst)}`, {
        method: "POST",
        headers: this.getHeaders(),
        body: JSON.stringify({
          number: cleanNumber,
          text: options.text,
          delay: options.delay || 1200,
        }),
        signal: AbortSignal.timeout(15000),
      });

      let data: Record<string, unknown> = {};
      try {
        data = (await response.json()) as Record<string, unknown>;
      } catch {
        data = {};
      }
      if (!response.ok) {
        return {
          success: false,
          error: (data["message"] as string | undefined) ?? `Erro ${response.status}`,
          data,
        };
      }

      return { success: true, data };
    } catch (err) {
      const message = err instanceof Error ? err.message : "Erro ao enviar mensagem WhatsApp";
      return { success: false, error: message };
    }
  }

  /**
   * Desconecta o WhatsApp da instância
   */
  async logoutInstance(instanceName?: string): Promise<{ success: boolean }> {
    const inst = instanceName || this.defaultInstance;
    try {
      const response = await fetch(`${this.baseUrl}/instance/logout/${encodeURIComponent(inst)}`, {
        method: "DELETE",
        headers: this.getHeaders(),
        signal: AbortSignal.timeout(15000),
      });
      return { success: response.ok };
    } catch {
      return { success: false };
    }
  }
}

export const evolutionApi = new EvolutionApiClient();
