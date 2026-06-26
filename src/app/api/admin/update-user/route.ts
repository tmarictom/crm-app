import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const adminSupabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: Request) {
  try {
    const {
      userId,
      fullName,
      email,
      role,
      password,
    } = await req.json();

    const { error: authError } =
      await adminSupabase.auth.admin.updateUserById(
        userId,
        {
          email,
          ...(password
            ? { password }
            : {}),
        }
      );

    if (authError) {
      return NextResponse.json(
        { error: authError.message },
        { status: 400 }
      );
    }

    const { error: profileError } =
      await adminSupabase
        .from("profiles")
        .update({
          full_name: fullName,
          email,
          role,
        })
        .eq("id", userId);

    if (profileError) {
      return NextResponse.json(
        { error: profileError.message },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}