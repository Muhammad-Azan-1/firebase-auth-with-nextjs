interface InputProps {
  id : string,
  name : string,
  type : string,
  autoComplete : string,
  value: string,
  label:string,
  onChange : (e: React.ChangeEvent<HTMLInputElement>) => void,
  
}


interface userSignUp {
  name:string , 
  email:string , 
  password:string , 
}


interface LoginUser {
  email : string,
  password : string
}

export type {InputProps , userSignUp , LoginUser }