"use client";

import { useState } from "react";

import { supabase } from "../../lib/auth";

export function AddEmailLogModal({
  customerId,
  onSuccess,
}: {
  customerId: string;

  onSuccess: () => void;
}) {
  const [subject, setSubject] =
    useState("");

  const [message, setMessage] =
    useState("");

  const [recipient, setRecipient] =
    useState("");

  async function addEmailLog() {
    const { error } = await supabase
      .from("email_logs")
      .insert({
        customer_id: customerId,
        subject,
        message,
        recipient,
      });

    if (error) {
      console.error(error);
      return;
    }

    setSubject("");
    setMessage("");
    setRecipient("");

    onSuccess();
  }

  return (
    <div
      className="
        bg-white
        border
        border-slate-200
        rounded-3xl
        p-5
      "
    >
      <div className="space-y-4">
        <input
          value={recipient}
          onChange={(e) =>
            setRecipient(e.target.value)
          }
          placeholder="Recipient email"
          className="
            w-full
            h-12
            rounded-2xl
            border
            border-slate-200
            px-4
          "
        />

        <input
          value={subject}
          onChange={(e) =>
            setSubject(e.target.value)
          }
          placeholder="Email subject"
          className="
            w-full
            h-12
            rounded-2xl
            border
            border-slate-200
            px-4
          "
        />

        <textarea
          value={message}
          onChange={(e) =>
            setMessage(e.target.value)
          }
          placeholder="Email message"
          rows={5}
          className="
            w-full
            rounded-2xl
            border
            border-slate-200
            px-4
            py-3
          "
        />

        <button
          onClick={addEmailLog}
          className="
            w-full
            h-12
            rounded-2xl
            bg-indigo-600
            hover:bg-indigo-700
            text-white
            font-medium
          "
        >
          Save Email Log
        </button>
      </div>
    </div>
  );
}