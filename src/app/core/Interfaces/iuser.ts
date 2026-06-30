export interface IUser {
  userId: number;
  emailId: string;
  password: string;
  createdDate: string;
  projectName: string;
  fullName: string;
  mobileNo: string;
  extraId: number | null;
}

export interface IRegisterRequest {
  emailId: string,
  password: string,
  fullName: string,
  mobileNo: string
}

export interface ILoginRequest {
  emailId: string,
  password: string,
}

export type IUpdateUserRequest = IUser;