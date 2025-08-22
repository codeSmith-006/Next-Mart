import React from "react";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { getServerSession } from "next-auth";

export default async function getSession() {
  const session = await getServerSession(authOptions);
  return session;
}
