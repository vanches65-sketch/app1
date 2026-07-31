import { clerkMiddleware } from "@clerk/nextjs/server";

const isProtectedRoute = (pathname: string) => pathname.startsWith("/chat");

const proxy = clerkMiddleware(async (auth, req) => {
  if (!isProtectedRoute(req.nextUrl.pathname)) {
    return;
  }

  const { userId, redirectToSignIn } = await auth();

  if (!userId) {
    return redirectToSignIn();
  }
});

export default proxy;

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico).*)",
    "/(api|trpc)(.*)",
  ],
};
