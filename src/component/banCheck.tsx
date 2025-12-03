"use client";

import { ReactNode } from "react";
// import { useAuth } from "@/contexts/authContext";
// import BannedComponent from "@/app/banned/page";

interface BanCheckProps {
  children: ReactNode;
}

export default function BanCheck({ children }: BanCheckProps) {
  // const { user, accessToken } = useAuth();

  // // If the user is banned, show the banned page
  // if (user?.is_banned) {
  //   return (
  //     <BannedComponent
  //       isBanned={user.is_banned}
  //       isPermanent={user.is_permanent_ban}
  //       reason={user.ban_reason}
  //       bannedUntil={user.ban_until}
  //       accessToken={accessToken}
  //       userEmail={user.email}
  //     />
  //   );
  // }

  // Normal users see the app
  return <>{children}</>;
}
