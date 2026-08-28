"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LIST_COLORS } from "@/lib/colors";

interface List {
  id: string;
  name: string;
  color: string;
  keywords?: string;
}

interface EditListDialogProps {
  open: boolean;
  list: List | null;
  onOpenChange: (open: boolean) => void;
  onSubmit: (id: string, name: string, color: string, keywords: string) => void;
  onDelete: (id: string) => void;
}

export function EditListDialog({
  open,
  list,
  onOpenChange,
  onSubmit,
  onDelete,
}: EditListDialogProps) {
  const t = useTranslations("list");
  const tCommon = useTranslations("common");
  const [name, setName] = useState("");
  const [keywords, setKeywords] = useState("");
  const [color, setColor] = useState(LIST_COLORS[11]);
  const [loading, setLoading] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Reset form when list changes
  useEffect(() => {
    if (list) {
      setName(list.name);
      setKeywords(list.keywords || "");
      setColor(list.color);
    }
    setShowDeleteConfirm(false);
  }, [list]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !list) return;

    setLoading(true);
    try {
      await onSubmit(list.id, name.trim(), color, keywords.trim());
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!list) return;
    setLoading(true);
    try {
      await onDelete(list.id);
    } finally {
      setLoading(false);
    }
  };

  if (!list) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[400px]">
        {showDeleteConfirm ? (
          <>
            <DialogHeader>
              <DialogTitle>{t("deleteTitle")}</DialogTitle>
              <DialogDescription>
                {t("deleteConfirm")}
              </DialogDescription>
            </DialogHeader>
            <DialogFooter className="gap-2 sm:gap-0">
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowDeleteConfirm(false)}
                disabled={loading}
              >
                {tCommon("cancel")}
              </Button>
              <Button
                type="button"
                variant="destructive"
                onClick={handleDelete}
                disabled={loading}
              >
                {loading ? t("deleting") : t("confirmDelete")}
              </Button>
            </DialogFooter>
          </>
        ) : (
          <form onSubmit={handleSubmit}>
            <DialogHeader>
              <DialogTitle>{t("edit")}</DialogTitle>
              <DialogDescription>
                {t("editDescription")}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-name">{t("name")}</Label>
                <Input
                  id="edit-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t("namePlaceholder")}
                  autoFocus
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-keywords">{t("keywords")}</Label>
                <Input
                  id="edit-keywords"
                  value={keywords}
                  onChange={(e) => setKeywords(e.target.value)}
                  placeholder={t("keywordsPlaceholder")}
                />
                <p className="text-xs text-muted-foreground">{t("keywordsHint")}</p>
              </div>
              <div className="grid gap-2">
                <Label>{t("color")}</Label>
                <div className="flex gap-2 flex-wrap">
                  {LIST_COLORS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setColor(c)}
                      className={`w-8 h-8 rounded-full transition-transform ${
                        color === c ? "ring-2 ring-offset-2 ring-primary scale-110" : ""
                      }`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              </div>
            </div>
            <DialogFooter className="flex-col sm:flex-row gap-2">
              <Button
                type="button"
                variant="destructive"
                onClick={() => setShowDeleteConfirm(true)}
                className="sm:mr-auto"
              >
                {tCommon("delete")}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
              >
                {tCommon("cancel")}
              </Button>
              <Button type="submit" disabled={!name.trim() || loading}>
                {loading ? t("saving") : tCommon("save")}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
