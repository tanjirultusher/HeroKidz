import { collections, dbConnect } from "@/lib/dbConnect";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import bcrypt from "bcryptjs";

export const authOptions = {
  // Configure one or more authentication providers
  providers: [
    // Credentials Provider
    CredentialsProvider({
      // 'Sign in with {name}' button
      name: "Credentials",

      //form input
      credentials: {
        email: { label: "Email", type: "email", placeholder: "enter email" },
        password: {
          label: "Password",
          type: "password",
          placeholder: "enter password",
        },
      },
      async authorize(credentials) {
        const { email, password } = credentials;

        // Get users collection
        const usersCollection = dbConnect(collections.USERS);

        // Find user by email
        const user = await usersCollection.findOne({ email });
        
        if (!user) return null;

        // Check password
        const isPasswordOK = await bcrypt.compare(password, user.password);

        if (isPasswordOK) {
          return user;
        }

        // Return null if user data could not be retrieved
        return null;
      },
    }),
    
    // Google Provider
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],
  
  // Custom pages - Use your custom login page instead of NextAuth default
  pages: {
    signIn: '/login',  // Custom login page
  },
  
  callbacks: {
    // Handle sign in - Save Google users to database
    async signIn({ user, account, profile }) {
      // If signing in with Google
      if (account.provider === "google") {
        try {
          // Get users collection
          const usersCollection = dbConnect(collections.USERS);
          
          // Check if user already exists
          const existingUser = await usersCollection.findOne({ 
            email: user.email 
          });
          
          if (!existingUser) {
            // Create new user from Google data
            const newUser = {
              name: user.name,
              email: user.email,
              image: user.image,
              role: "user",
              provider: "google",
              createdAt: new Date().toISOString(),
            };
            
            // Save to database
            await usersCollection.insertOne(newUser);
            console.log("New Google user saved to database:", user.email);
          } else {
            console.log("Google user already exists:", user.email);
          }
        } catch (error) {
          console.error("Error saving Google user to database:", error);
          // Still allow sign in even if database save fails
        }
      }
      
      return true;
    },
    
    async session({ session, token }) {
      if (token) {
        session.role = token.role;
      }
      return session;
    },
    
    async jwt({ token, user }) {
      if (user) {
        token.email = user.email;
        token.role = user.role || "user";
      }
      return token;
    },
  },
};