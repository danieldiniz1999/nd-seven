import { createClient } from "@supabase/supabase-js";
import { ResendClient } from "./resend";
import type { Database } from "../integrations/supabase/types";

export type ProvisionAccountParams = {
  legalName: string;
  document: string;
  email: string;
  fullName: string;
  phone?: string | undefined;
  asaasCustomerId?: string | undefined;
  asaasSubscriptionId?: string | undefined;
  planCode: string;
  amount: number;
  currentPeriodEnd?: string | undefined;
  resendApiKey?: string | undefined;
  resendFromEmail?: string | undefined;
  loginUrl?: string | undefined;
  skipEmail?: boolean | undefined;
};

export type ProvisionResult = {
  success: boolean;
  companyId?: string | undefined;
  workspaceId?: string | undefined;
  userId?: string | undefined;
  isNewUser?: boolean | undefined;
  tempPassword?: string | undefined;
  emailSent?: boolean | undefined;
  emailError?: string | undefined;
  error?: string | undefined;
};

const DEFAULT_SUPABASE_URL = "https://lyftfxlqngubskjqsbue.supabase.co";
const DEFAULT_SUPABASE_SERVICE_ROLE_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx5ZnRmeGxxbmd1YnNranFzYnVlIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4Nzc2NDc3NCwiZXhwIjoyMTAzMzQwNzc0fQ.38U5QQ0Wu1CbOUkY00uXp_qq9l7_pG0p2z44H-xjYBM";

const ALPHANUMERIC_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

function randomAlphanumeric(length: number): string {
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  let result = "";
  for (const byte of bytes) {
    result += ALPHANUMERIC_CHARS[byte % ALPHANUMERIC_CHARS.length];
  }
  return result;
}

function getAdminClient() {
  const supabaseUrl =
    (typeof process !== "undefined"
      ? process.env["SUPABASE_URL"] || process.env["VITE_SUPABASE_URL"]
      : "") || DEFAULT_SUPABASE_URL;

  const serviceRoleKey =
    (typeof process !== "undefined" ? process.env["SUPABASE_SERVICE_ROLE_KEY"] : "") ||
    DEFAULT_SUPABASE_SERVICE_ROLE_KEY;

  return createClient<Database>(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

function generateWorkspaceId(): string {
  return `nxs-${randomAlphanumeric(8)}`;
}

export async function provisionAccount(params: ProvisionAccountParams): Promise<ProvisionResult> {
  try {
    const supabase = getAdminClient();
    const cleanDoc = params.document.replace(/\D/g, "") || params.document;
    const cleanEmail = params.email.trim().toLowerCase();

    // 1. Check or create Company: first by document, then by email.
    // A document match wins; an OR query could match two different companies.
    let companyId: string | undefined;
    let workspaceId: string | undefined;

    const { data: companyByDocument } = await supabase
      .from("companies")
      .select("id, workspace_id")
      .eq("document", cleanDoc)
      .maybeSingle();

    const existingCompany =
      companyByDocument ??
      (
        await supabase
          .from("companies")
          .select("id, workspace_id")
          .eq("email", cleanEmail)
          .maybeSingle()
      ).data;

    if (existingCompany) {
      companyId = existingCompany.id;
      workspaceId = existingCompany.workspace_id;
    } else {
      // Create the company, retrying with a fresh workspace_id on unique collisions.
      let newCompany: { id: string; workspace_id: string } | null = null;
      let lastCompanyError: string | undefined;
      for (let attempt = 1; attempt <= 3; attempt += 1) {
        workspaceId = generateWorkspaceId();
        const { data, error: compErr } = await supabase
          .from("companies")
          .insert({
            legal_name: params.legalName,
            document: cleanDoc,
            email: cleanEmail,
            workspace_id: workspaceId,
            is_active: true,
          })
          .select("id, workspace_id")
          .single();

        if (!compErr && data) {
          newCompany = data;
          break;
        }

        lastCompanyError = compErr?.message;
        const isWorkspaceCollision =
          compErr?.code === "23505" && (compErr.message || "").includes("workspace_id");
        if (!isWorkspaceCollision || attempt === 3) {
          throw new Error(`Failed to create company: ${lastCompanyError}`);
        }
      }

      if (!newCompany) {
        throw new Error(`Failed to create company: ${lastCompanyError}`);
      }

      companyId = newCompany.id;
      workspaceId = newCompany.workspace_id;

      // Create default pipeline for new company
      const { data: pipeline, error: pipelineErr } = await supabase
        .from("pipelines")
        .insert({
          company_id: companyId,
          name: "Funil Geral",
          is_default: true,
        })
        .select("id")
        .single();

      if (pipelineErr || !pipeline) {
        throw new Error(`Failed to create default pipeline: ${pipelineErr?.message}`);
      }

      const defaultStages = [
        { name: "Prospecção", position: 1 },
        { name: "Contato Feito", position: 2 },
        { name: "Proposta Enviada", position: 3 },
        { name: "Negociação", position: 4 },
        { name: "Fechado Ganho", position: 5 },
      ];
      const { error: stagesErr } = await supabase.from("pipeline_stages").insert(
        defaultStages.map((s) => ({
          pipeline_id: pipeline.id,
          name: s.name,
          position: s.position,
        })),
      );

      if (stagesErr) {
        throw new Error(`Failed to create default pipeline stages: ${stagesErr.message}`);
      }
    }

    if (!companyId) {
      throw new Error("Failed to resolve company id during provisioning.");
    }

    // 2. Check or create Supabase Auth User (paginated search; listUsers defaults to 50)
    let userId: string | undefined;
    let isNewUser = false;

    let existingUser: { id: string; email?: string } | undefined;
    let page = 1;
    for (;;) {
      const { data: userList, error: listErr } = await supabase.auth.admin.listUsers({
        page,
        perPage: 100,
      });
      if (listErr) {
        throw new Error(`Failed to list users: ${listErr.message}`);
      }
      existingUser = userList?.users.find((u) => u.email?.toLowerCase() === cleanEmail);
      if (existingUser) break;
      if (!userList || userList.users.length < 100) break;
      page += 1;
    }

    let tempPassword: string | undefined;

    if (existingUser) {
      userId = existingUser.id;
    } else {
      isNewUser = true;
      // Generate temporary initial password
      tempPassword = `Nd7@${randomAlphanumeric(8)}!`;
      const { data: newUser, error: userErr } = await supabase.auth.admin.createUser({
        email: cleanEmail,
        password: tempPassword,
        email_confirm: true,
        user_metadata: {
          full_name: params.fullName,
          phone: params.phone,
          company_id: companyId,
          workspace_id: workspaceId,
        },
      });

      if (userErr || !newUser.user) {
        throw new Error(`Failed to create auth user: ${userErr?.message}`);
      }

      userId = newUser.user.id;
    }

    if (!userId) {
      throw new Error("Failed to resolve user id during provisioning.");
    }

    // 3. Create or update profile. Never downgrade an existing role: only
    // set owner when the current role is null; a new profile starts as owner.
    const { data: existingProfile } = await supabase
      .from("profiles")
      .select("id, role")
      .eq("id", userId)
      .maybeSingle();

    if (!existingProfile) {
      const { error: profileErr } = await supabase.from("profiles").insert({
        id: userId,
        company_id: companyId,
        full_name: params.fullName,
        role: "owner",
        is_active: true,
      });
      if (profileErr) {
        throw new Error(`Failed to create profile: ${profileErr.message}`);
      }
    } else {
      const profileUpdate: Database["public"]["Tables"]["profiles"]["Update"] = {
        company_id: companyId,
        full_name: params.fullName,
        is_active: true,
      };
      if (!existingProfile.role) {
        profileUpdate.role = "owner";
      }
      const { error: profileErr } = await supabase
        .from("profiles")
        .update(profileUpdate)
        .eq("id", userId);
      if (profileErr) {
        throw new Error(`Failed to update profile: ${profileErr.message}`);
      }
    }

    // 4. Create or update subscription
    const { data: existingSub } = await supabase
      .from("subscriptions")
      .select("id")
      .eq("company_id", companyId)
      .maybeSingle();

    const currentPeriodEnd =
      params.currentPeriodEnd || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();

    if (existingSub) {
      const { error: subErr } = await supabase
        .from("subscriptions")
        .update({
          asaas_customer_id: params.asaasCustomerId ?? null,
          asaas_subscription_id: params.asaasSubscriptionId ?? null,
          plan_code: params.planCode,
          amount: params.amount,
          status: "active",
          current_period_end: currentPeriodEnd,
          updated_at: new Date().toISOString(),
        })
        .eq("id", existingSub.id);
      if (subErr) {
        throw new Error(`Failed to update subscription: ${subErr.message}`);
      }
    } else {
      const { error: subErr } = await supabase.from("subscriptions").insert({
        company_id: companyId,
        asaas_customer_id: params.asaasCustomerId ?? null,
        asaas_subscription_id: params.asaasSubscriptionId ?? null,
        plan_code: params.planCode,
        amount: params.amount,
        status: "active",
        current_period_end: currentPeriodEnd,
      });
      if (subErr) {
        throw new Error(`Failed to create subscription: ${subErr.message}`);
      }
    }

    // 5. Send Welcome Email via Resend, only for new users. An existing
    // customer renewing must not receive the welcome email again.
    let emailSent = false;
    let emailError: string | undefined;

    if (!params.skipEmail && isNewUser) {
      try {
        const resendKey =
          params.resendApiKey ||
          (typeof process !== "undefined" ? process.env["RESEND_API_KEY"] : undefined);
        const resendFrom =
          params.resendFromEmail ||
          (typeof process !== "undefined" ? process.env["RESEND_FROM_EMAIL"] : undefined);

        if (resendKey) {
          const resend = new ResendClient(resendKey, resendFrom);
          const planMap: Record<string, string> = {
            "pro-monthly": "Mensal",
            "pro-quarterly": "Trimestral",
            "pro-semiannually": "Semestral",
            "pro-annually": "Anual",
          };
          const planName = planMap[params.planCode] || params.planCode || "Pro";

          await resend.sendWelcomeEmail({
            to: cleanEmail,
            fullName: params.fullName,
            email: cleanEmail,
            password: tempPassword,
            isNewUser,
            planName,
            workspaceId,
            loginUrl: params.loginUrl,
          });
          emailSent = true;
          console.info(`Welcome email sent to ${cleanEmail} via Resend.`);
        } else {
          console.warn("RESEND_API_KEY is not configured; skipping automatic welcome email.");
        }
      } catch (mailErr: unknown) {
        emailError = mailErr instanceof Error ? mailErr.message : String(mailErr);
        console.error("Failed to send welcome email via Resend:", emailError);
      }
    }

    return {
      success: true,
      companyId,
      workspaceId,
      userId,
      isNewUser,
      tempPassword,
      emailSent,
      emailError,
    };
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    console.error("Provisioning error:", errorMsg);
    return {
      success: false,
      error: errorMsg,
    };
  }
}

export async function updateSubscriptionStatus(
  asaasSubscriptionId: string,
  status: Database["public"]["Enums"]["subscription_status"],
) {
  try {
    const supabase = getAdminClient();
    await supabase
      .from("subscriptions")
      .update({
        status,
        updated_at: new Date().toISOString(),
      })
      .eq("asaas_subscription_id", asaasSubscriptionId);
  } catch (err) {
    console.error("Error updating subscription status:", err);
  }
}
