"use client";

import { useState } from "react";

import { supabase } from "../../lib/auth";

export function UploadFileModal({
  customerId,
  onSuccess,
}: {
  customerId: string;

  onSuccess: () => void;
}) {
  const [file, setFile] =
    useState<File | null>(null);

  const [loading, setLoading] =
    useState(false);

  async function uploadFile() {
    if (!file) return;

    setLoading(true);

    const filePath = `${Date.now()}-${file.name}`;

    const uploadResponse =
      await supabase.storage
        .from("customer-files")
        .upload(filePath, file);

    if (uploadResponse.error) {
      console.error(
        uploadResponse.error
      );

      setLoading(false);
      return;
    }

    const {
      data: publicUrlData,
    } = supabase.storage
      .from("customer-files")
      .getPublicUrl(filePath);

    const { error } = await supabase
      .from("customer_files")
      .insert({
        customer_id: customerId,
        file_name: file.name,
        file_url:
          publicUrlData.publicUrl,
      });

    if (error) {
      console.error(error);

      setLoading(false);
      return;
    }

    setLoading(false);

    setFile(null);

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
      <div className="flex flex-col gap-4">
        <input
          type="file"
          onChange={(e) =>
            setFile(
              e.target.files?.[0] || null
            )
          }
        />

        <button
          onClick={uploadFile}
          disabled={loading}
          className="
            h-12
            rounded-2xl
            bg-indigo-600
            hover:bg-indigo-700
            text-white
            font-medium
          "
        >
          {loading
            ? "Uploading..."
            : "Upload File"}
        </button>
      </div>
    </div>
  );
}