// middleware.js
import { withAuth } from "next-auth/middleware";

export default withAuth({
  pages: {
    signIn: "/login", // redirect here if user is not authenticated
  },
});

export const config = {
  matcher: ["/dashboard/add-product"], // protect this route
};
