"use client";

import { useSession } from "next-auth/react";
import { Link } from "@/i18n/navigation";
import DeleteButton from "./DeleteButton";

export default function PostAdminActions({ type, id, title, listHref }: {
  type: "notice" | "cardNews"; id: string; title: string; listHref: string;
}) {
  const { data: session } = useSession();
  if ((session?.user as { role?: string } | undefined)?.role !== "admin") return null;
  const path = type === "notice" ? "notice" : "card-news";
  return <div className="flex items-center gap-2">
    <Link href={`/admin/${path}/${id}/edit`} className="inline-flex items-center text-sm font-medium text-primary-500 border border-primary-200 rounded-full px-4 py-1.5">수정</Link>
    <DeleteButton apiPath={`/api/${path}/${id}`} confirmMessage={`"${title}"을 삭제하시겠습니까? 되돌릴 수 없습니다.`} redirectTo={listHref}
      className="inline-flex items-center text-sm font-medium text-gray-400 hover:text-red-500 border border-gray-200 rounded-full px-4 py-1.5" />
  </div>;
}
