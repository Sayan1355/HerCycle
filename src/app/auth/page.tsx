"use client"

import { SignIn, SignUp } from '@clerk/nextjs'
import { Card, CardContent } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export default function AuthPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-purple-50 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold font-headline text-pink-600 mb-2">HerCycle</h1>
          <p className="text-gray-600">Your personal cycle tracking companion</p>
        </div>
        
        <Tabs defaultValue="signin" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="signin">Sign In</TabsTrigger>
            <TabsTrigger value="signup">Sign Up</TabsTrigger>
          </TabsList>
          
          <TabsContent value="signin" className="mt-6">
            <Card>
              <CardContent className="pt-6">
                <SignIn 
                  appearance={{
                    elements: {
                      formButtonPrimary: "bg-pink-600 hover:bg-pink-700",
                      card: "shadow-none border-0",
                      headerTitle: "hidden",
                      headerSubtitle: "hidden"
                    }
                  }}
                  redirectUrl="/onboarding"
                />
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="signup" className="mt-6">
            <Card>
              <CardContent className="pt-6">
                <SignUp 
                  appearance={{
                    elements: {
                      formButtonPrimary: "bg-pink-600 hover:bg-pink-700",
                      card: "shadow-none border-0",
                      headerTitle: "hidden",
                      headerSubtitle: "hidden"
                    }
                  }}
                  redirectUrl="/onboarding"
                />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
