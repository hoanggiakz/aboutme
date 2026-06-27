"use server";

import { redirect } from "next/navigation";
import { authenticateAdmin, clearAuthCookie, createSessionToken, setAuthCookie } from "@/lib/auth";
import { formDataToObject, loginSchema } from "@/lib/validations/admin";

export type ActionState = {
  ok: boolean;
  message?: string;
};

export async function loginAction(
  _previousState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = loginSchema.safeParse(formDataToObject(formData));
  if (!parsed.success) {
    return { ok: false, message: "Enter a valid email and password." };
  }

  const admin = await authenticateAdmin(parsed.data.email, parsed.data.password);
  if (!admin) {
    return { ok: false, message: "Invalid email or password." };
  }

  const token = await createSessionToken({
    userId: admin.id,
    email: admin.email,
  });
  await setAuthCookie(token);
  redirect("/admin/dashboard");
}

export async function logoutAction() {
  await clearAuthCookie();
  redirect("/admin/login");
}
