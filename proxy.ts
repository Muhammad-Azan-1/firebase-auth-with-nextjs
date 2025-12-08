
import { NextRequest, NextResponse } from "next/server";


// when the websites run by default home page will be accssed !
export function proxy(request: NextRequest) {
  console.log("proxy running")

  const path = request.nextUrl.pathname; // pathname of the url which user requested

  
  // Define public paths (Auth routes)
  const isPublicPath = path === '/Login' || path === '/Signup';
  
  // Check for the token cookie we set in AuthProvider
  const token = request.cookies.get('token')?.value || '';


      console.log( "path name ",path)
      console.log( "Nexturl " ,request.nextUrl)
      

  // 1. If user is trying to access Login/Signup but HAS a token -> Redirect to Dashboard or Redirect URL
    // ye if sirf tab chaly ga jab user login  hu
  if (isPublicPath && token) {
      console.log("running first if")

    const redirect = request.nextUrl.searchParams.get('redirect') || '/'; // jab user login kry ga to agr redirect ki key main koi value hoi to i.e( About , Contact etc) to ham user ko os 
                                                                          // os page per bhejden ge but if redirect ki key main koi value na hoi to ham user ko home page per bhej den gy

    return NextResponse.redirect(new URL(redirect, request.nextUrl));
  }

  // 2. If user is trying to access a protected path but has NO token -> Redirect to Login
  // ye if sirf tab chaly ga jab user login na hu
  if (!isPublicPath && !token) {
    console.log("running second if")

    const loginUrl = new URL("/Login", request.nextUrl); 

                                                    
      //* Problem jab user login kr raha tha to oper wala if statement os ko hamesha  home page per bhej raha tha magr ham chate they ke user ko os 
      //* page per wapis bheja jaye jiss ke leye os ne request ki the so we use  searchParams

    loginUrl.searchParams.set('redirect', path); // ham login url ke andr ek redirect key ko set kr rahe hay ye redirect key apne andr os url ka pathname hold kry ga jiss ke leye
                                                   // user ne request ki the take jab user login hu jaye to ose path per wapis bhej den osko jiss path ke leye os ne request ki


    return NextResponse.redirect(loginUrl);   
  }


  // 3. If both upper condotions were failed then   NextResponse.next(); allow user to acess the page they request for
  console.log("both if conditions failed")
  return NextResponse.next();


}

export const config = {
  matcher: [
    // Apply to all routes EXCEPT static files and api
    '/((?!api|_next/static|_next/image|favicon.ico).+)',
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

//* note that  new URL('/Login', request.nextUrl); 

// new URl takes 2 things 1.(To which url we want to send the user) 2.(from which url is user is coming)

// yani user kiss url se raha tha  (request.nextUrl) ab os url se user ko kiss user per phenkna hay ('/Login')