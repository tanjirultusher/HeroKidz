"use server"

import { collections, dbConnect } from "@/lib/dbConnect"
import bcrypt from 'bcryptjs';

export const postUser = async (payload) => {
    console.log(payload)

    // Get users collection
    const usersCollection = dbConnect(collections.USERS);

    //1. Check if user exists
    const isExist = await usersCollection.findOne({ email: payload.email })
    if(isExist){
        return {
            success: false,
            message: "User already exists"
        }
    }

    //2. Hash password
    const hashPassword = await bcrypt.hash(payload.password, 10)
    
    //3. Create new user
    const newUser = {
        ...payload,
        createdAt: new Date().toISOString(),
        role: "user",
        password: hashPassword,
    }

    console.log(newUser)

    //4. Insert to database
    const result = await usersCollection.insertOne(newUser);
    if(result.acknowledged){
        return {
            success: true,
            message: `User successfully created with ID: ${result.insertedId.toString()}`
        }
    } else {
        return {
            success: false,
            message: 'Something went wrong'
        }
    }
}

export const getUserByEmail = async (email) => {
    // Get users collection
    const usersCollection = dbConnect(collections.USERS);
    
    // Find user by email
    const user = await usersCollection.findOne({ email });
    
    return user;
}