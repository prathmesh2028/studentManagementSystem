import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import LoginFormClient from '@/components/auth/login-form-client';

export default function Home() {
  const loginImage = PlaceHolderImages.find(p => p.id === 'login-hero');

  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-6xl rounded-2xl shadow-2xl md:grid md:grid-cols-2 overflow-hidden">
        <div className="relative hidden h-full md:block">
          {loginImage && (
            <Image
              src={loginImage.imageUrl}
              alt={loginImage.description}
              width={1280}
              height={1280}
              data-ai-hint={loginImage.imageHint}
              className="h-full w-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent p-8 flex flex-col justify-end">
            <h1 className="text-4xl font-bold text-white shadow-lg">Welcome to CampusConnect</h1>
            <p className="mt-2 text-lg text-white/90 shadow-md">Your all-in-one solution for managing academic life.</p>
          </div>
        </div>
        <div className="bg-card p-8 flex flex-col justify-center">
          <Card className="border-0 shadow-none">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 h-12 w-12">
                <svg className="h-full w-full text-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2 7L12 12L22 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 22V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <CardTitle className="font-headline text-3xl">Sign In</CardTitle>
              <CardDescription>Select your role to access your dashboard</CardDescription>
            </CardHeader>
            <CardContent>
              <LoginFormClient />
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
