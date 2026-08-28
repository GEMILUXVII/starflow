"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import {
  Star,
  FolderOpen,
  ChevronDown,
  ChevronRight,
  Plus,
  Code,
  Pencil,
} from "lucide-react";

interface SidebarProps {
  lists: Array<{
    id: string;
    name: string;
    color: string;
    keywords?: string;
    count: number;
  }>;
  languages: Array<{
    name: string;
    count: number;
  }>;
  totalStars: number;
  uncategorizedCount: number;
  selectedList?: string;
  selectedLanguage?: string;
  onCreateList?: () => void;
  onEditList?: (list: { id: string; name: string; color: string; keywords?: string }) => void;
}

export function Sidebar({
  lists,
  languages,
  totalStars,
  uncategorizedCount,
  selectedList,
  selectedLanguage,
  onCreateList,
  onEditList,
}: SidebarProps) {
  const t = useTranslations("sidebar");
  const [listsExpanded, setListsExpanded] = useState(true);
  const [languagesExpanded, setLanguagesExpanded] = useState(true);

  return (
    <aside className="w-64 border-r bg-muted/10 flex flex-col h-full overflow-hidden">
      <ScrollArea className="flex-1 h-full">
        <div className="p-4 space-y-4">
          {/* 全部 Stars */}
          <div className="space-y-1">
            <Link href="/stars">
              <Button
                variant={!selectedList && !selectedLanguage ? "secondary" : "ghost"}
                className="w-full justify-start"
              >
                <Star className="mr-2 h-4 w-4" />
                {t("allStars")}
                <Badge variant="secondary" className="ml-auto">
                  {totalStars}
                </Badge>
              </Button>
            </Link>
            <Link href="/stars?list=uncategorized">
              <Button
                variant={selectedList === "uncategorized" ? "secondary" : "ghost"}
                className="w-full justify-start"
              >
                <FolderOpen className="mr-2 h-4 w-4" />
                {t("uncategorized")}
                <Badge variant="secondary" className="ml-auto">
                  {uncategorizedCount}
                </Badge>
              </Button>
            </Link>
          </div>

          {/* Lists */}
          <div>
            <button
              onClick={() => setListsExpanded(!listsExpanded)}
              className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground w-full"
            >
              {listsExpanded ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
              {t("lists")}
            </button>
            {listsExpanded && (
              <div className="mt-2 space-y-1">
                {lists.map((list) => (
                  <div key={list.id} className="flex items-center group">
                    <Link href={`/stars?list=${list.id}`} className="flex-1 min-w-0">
                      <Button
                        variant={selectedList === list.id ? "secondary" : "ghost"}
                        className="w-full justify-start"
                      >
                        <div
                          className="w-3 h-3 rounded-full mr-2 flex-shrink-0"
                          style={{ backgroundColor: list.color }}
                        />
                        <span className="truncate">{list.name}</span>
                        <Badge variant="secondary" className="ml-auto">
                          {list.count}
                        </Badge>
                      </Button>
                    </Link>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        onEditList?.({ id: list.id, name: list.name, color: list.color, keywords: list.keywords });
                      }}
                    >
                      <Pencil className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
                <Button
                  variant="ghost"
                  className="w-full justify-start text-muted-foreground"
                  onClick={onCreateList}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  {t("newList")}
                </Button>
              </div>
            )}
          </div>

          {/* Languages */}
          <div>
            <button
              onClick={() => setLanguagesExpanded(!languagesExpanded)}
              className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground w-full"
            >
              {languagesExpanded ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
              {t("languages")}
            </button>
            {languagesExpanded && (
              <div className="mt-2 space-y-1">
                {languages.slice(0, 10).map((lang) => (
                  <Link key={lang.name} href={`/stars?language=${encodeURIComponent(lang.name)}`}>
                    <Button
                      variant={selectedLanguage === lang.name ? "secondary" : "ghost"}
                      className="w-full justify-start"
                    >
                      <Code className="mr-2 h-4 w-4" />
                      <span className="truncate">{lang.name}</span>
                      <Badge variant="secondary" className="ml-auto">
                        {lang.count}
                      </Badge>
                    </Button>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </ScrollArea>
    </aside>
  );
}
