"use client";

import { useState } from "react";
import { User } from "lucide-react";
import { EditProfileModal } from "@/components/shared/edit-profile-modal";

export function EditProfileButton({ studentName }: { studentName: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 bg-brand-600 hover:bg-brand-500 text-white text-sm font-semibold rounded-lg transition-colors flex items-center gap-2"
      >
        <User className="w-4 h-4" />
        Edit Profile Details
      </button>
      
      <EditProfileModal 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)} 
        studentName={studentName} 
      />
    </>
  );
}
