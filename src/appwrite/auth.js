import config from "../config/config";
import { Client, Account, ID } from "appwrite";

export class AuthService {
    client = new Client();
    account;

    constructor(){
        this.client
            .setProject(config.appwriteProjectID);
        this.account = new Account(this.client);
    }

    async createUser({email,password,name}){
        try {
            const userCreated = await this.account.create(ID.unique(),email,password,name);
            if(userCreated){
                return this.loginUser({email, password})
            }else{
                return userCreated;
            }
        } catch (error) {
            throw error
        }
    }

    async loginUser({email,password}){
        try {
            return this.account.createEmailPasswordSession(email, password);
        } catch (error) {
            throw error
        }
    }

    async getCurrentuser(){
        try {
            return this.account.get();
        } catch (error) {
             console.log("Appwrite serive :: getCurrentUser :: error", error);
        }

        return null;
    }

    async logout(){
        try {
            return this.account.deleteSession()
        } catch (error) {
             console.log("Appwrite serive :: logout :: error", error);
        }
    }
}

const authService = new AuthService();

export default authService