
import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  console.log(path , "path 1")
  
  // Define public paths (Auth routes)
  const isPublicPath = path === '/Login' || path === '/Signup';
  
  // Check for the token cookie we set in AuthProvider
  const token = request.cookies.get('token')?.value || '';

  // console.log("outside" , token , isPublicPath)

    console.log(isPublicPath , "path 2")

  // 1. If user is trying to access Login/Signup but HAS a token -> Redirect to Dashboard or Redirect URL
  if (isPublicPath && token) {
    const redirect = request.nextUrl.searchParams.get('redirect') || '/';
    return NextResponse.redirect(new URL(redirect, request.nextUrl));
  }



  // 2. If user is trying to access a protected path but has NO token -> Redirect to Login
  if (!isPublicPath && !token) {
    console.log(!isPublicPath && !token , "condition checked 2")
    console.log(isPublicPath , token)
    
    const loginUrl = new URL('/Login', request.nextUrl);
    loginUrl.searchParams.set('redirect', path);
    return NextResponse.redirect(loginUrl);
  }

  console.log("condition checked else")
  return NextResponse.next();


}

export const config = {
  matcher: [
    // Apply to all routes EXCEPT static files and api
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}
















//* Practice

// import { NextRequest , NextResponse } from "next/server";




// export function middleware(request:NextRequest){
//   return NextResponse.json({
//     message: "Middleware is working"
//   })

    
// }



//* jo bhe files es config main define hu ge middleware srif on ko intercept kry ga baqi files ko nhi
// export const config = {
//   /*
//    * Match everything  EXCEPT static files (images, css, etc.)
//    * This ensures the middleware runs on every page load so we can check auth.
//    */
//   matcher: [

//     '/((?!api|_next/static|_next/image|favicon.ico).*)',

//     //* for Testing
//     // '/Login',
//     // '/Signup',
//   ],
// }


// config main matcher ke andr jo path define hay agr request es type ki aye ge server per browser se
//  to middleware run nhi hu ga , en ke elawa per run hu ga









// export function middleware(request: NextRequest) {
//   const path = request.nextUrl.pathname
  
//   // 1. Define your lists
//   const isPublicPath = path === '/login' || path === '/signup' || path === '/'
//   const token = request.cookies.get('token')?.value || ''

//   // 2. SCENARIO: User is already logged in, but tries to visit Login/Signup
//   // We redirect them away from login, straight to the dashboard.
//   if (isPublicPath && token) {
//     return NextResponse.redirect(new URL('/dashboard', request.nextUrl))
//   }

//   // 3. SCENARIO: User is NOT logged in, but tries to visit a private path
//   // (We assume anything NOT public is private here)
//   if (!isPublicPath && !token) {
//     return NextResponse.redirect(new URL('/login', request.nextUrl))
//   }

//   // 4. Otherwise, let them proceed
//   return NextResponse.next()
// }

// export const config = {
//   /*
//    * Match everything EXCEPT static files (images, css, etc.)
//    * This ensures the middleware runs on every page load so we can check auth.
//    */
//   matcher: [
//     '/((?!api|_next/static|_next/image|favicon.ico).*)',
//   ],
// }