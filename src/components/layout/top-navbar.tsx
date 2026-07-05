"use client";

import { Bell, ChevronDown, Menu, Search } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useApp } from "@/components/providers/app-provider";
import { communities } from "@/data/mock-data";

export function TopNavbar() {
  const { selectedCommunityId, setSelectedCommunityId, setSidebarOpen } = useApp();
  const selectedCommunity = communities.find((c) => c.id === selectedCommunityId);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-xl lg:px-8">
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden"
        onClick={() => setSidebarOpen(true)}
      >
        <Menu className="h-5 w-5" />
      </Button>

      <div className="relative hidden flex-1 max-w-md md:block">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search insights, reports, policies..."
          className="pl-9 bg-muted/50 border-0"
        />
      </div>

      <div className="flex flex-1 items-center justify-end gap-3">
        <Select value={selectedCommunityId} onValueChange={setSelectedCommunityId}>
          <SelectTrigger className="w-[200px] border-0 bg-muted/50">
            <SelectValue placeholder="Select community" />
          </SelectTrigger>
          <SelectContent>
            {communities.map((community) => (
              <SelectItem key={community.id} value={community.id}>
                {community.communityName}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-google-red" />
        </Button>

        <div className="flex items-center gap-2 rounded-xl bg-muted/50 px-3 py-1.5">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-primary text-primary-foreground text-xs">
              NA
            </AvatarFallback>
          </Avatar>
          <div className="hidden sm:block">
            <p className="text-sm font-medium leading-none">Admin</p>
            <p className="text-[10px] text-muted-foreground">
              {selectedCommunity?.communityName ?? "Community"}
            </p>
          </div>
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </div>
      </div>
    </header>
  );
}
