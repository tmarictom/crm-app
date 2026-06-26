"use client";

import { Plus, Search, LogOut } from "lucide-react";

import { supabase } from "../../lib/auth";

export function Topbar() {
  async function handleLogout() {
    await supabase.auth.signOut();

    window.location.href = "/login";
  }

  return (
    <header
      className="
        h-24
        px-10
        flex
        items-center
        justify-between
      "
    >
      <div className="flex items-center gap-5">
        <div className="relative w-[420px]">
          <Search
            size={20}
            className="
              absolute
              left-5
              top-1/2
              -translate-y-1/2
              text-slate-400
            "
          />

          <input
            placeholder="Search customers..."
            className="
              w-full
              h-16
              rounded-3xl
              border
              border-slate-200
              bg-white
              pl-14
              pr-5
              text-lg
              outline-none
              shadow-sm
              focus:border-indigo-400
            "
          />
        </div>

        <button
          className="
            w-16 h-16
            rounded-3xl
            bg-indigo-600
            hover:bg-indigo-700
            text-white
            flex items-center justify-center
            shadow-lg
          "
        >
          <Plus size={28} />
        </button>
      </div>

      <div className="flex items-center gap-5">
        <button
          onClick={handleLogout}
          className="
            h-16
            px-8
            rounded-3xl
            bg-white
            border
            border-slate-200
            flex
            items-center
            gap-3
            font-medium
            shadow-sm
            hover:bg-slate-50
          "
        >
          <LogOut size={20} />
          Logout
        </button>

        <div
          className="
            w-16 h-16
            rounded-full
            bg-slate-300
          "
        />
      </div>
    </header>
  );
}