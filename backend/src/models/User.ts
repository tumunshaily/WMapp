import mongoose from 'mongoose';

export interface User {
    id: string,
    firstName:string,
    lastName:string,
    email:string,
    token:string,

    hashPassword(password: string): Promise<string>;
    validatePassword(password: string): Promise<boolean>;
}

export type UserRegistration = Omit<User, 'id' | 'token'> & { password: string };

const userSchema = new mongoose.Schema<UserRegistration>({
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
}, {
    timestamps: true,
});


export default userSchema;