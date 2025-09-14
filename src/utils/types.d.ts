import Bank from "../components/Bank";

export enum UpdateMode {
    DEFAULT, EDIT_PROFILE, CHANGE_PASSWORD, BANK
}


export interface UserData {
    login: any;
    firstName: string,
    lastName: string
}

export interface UserRegister extends UserData {
    login: string,
    password: string,
}

export interface UserProfile extends UserData {
    login: string,
    roles: string[]
}
export interface ChangePasswordParams {
    login: string;
    password: string;
    newPassword: string;
    token: string;
}

