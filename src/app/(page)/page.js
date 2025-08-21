import { getServerSession } from "next-auth/next";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { Spin } from "antd";
import Banner from "../components/banner";

export default async function Home() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return (
      <div className="flex flex-col items-center justify-center h-screen space-y-4">
        <Spin size="large" />
        <p className="text-gray-500 text-lg">Checking authentication...</p>
      </div>
    );
  }
  // console.log("Session Data:", session);
  return (
    <div className="">
      <Banner></Banner>
    </div>
  );
}
