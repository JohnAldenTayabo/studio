'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Image from 'next/image';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { Logo } from '@/components/icons/logo';
import { Eye, EyeOff, Loader2, User } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const loginSchema = z.object({
  studentNumber: z.string().min(1, { message: 'Student Number is required.' }),
  password: z.string().min(1, { message: 'Password is required.' }),
  rememberMe: z.boolean().default(false),
});

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();

  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const backgroundUrl = PlaceHolderImages.find(img => img.id === 'login-background')?.imageUrl;

  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      studentNumber: '',
      password: '',
      rememberMe: false,
    },
  });

  const handleLogin = (values: z.infer<typeof loginSchema>) => {
    setIsLoading(true);
    // This is a mock login.
    // In a real app, you would authenticate against a backend.
    setTimeout(() => {
      // Allow admin login for testing purposes
      if (values.studentNumber === 'admin' && values.password === 'password') {
        toast({
          title: 'Login Successful',
          description: 'Welcome back, Admin! Redirecting to dashboard...',
        });
        localStorage.setItem('user_role', 'admin');
        router.push('/admin/dashboard');
      } else {
        toast({
          title: 'Login Successful',
          description: 'Welcome! Redirecting to your dashboard...',
        });
        localStorage.setItem('user_role', 'student');
        router.push('/dashboard');
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
      {/* Left Panel */}
      <div
        className="hidden md:flex flex-col justify-between p-12 bg-cover bg-center text-white"
        style={{ backgroundImage: `url(${backgroundUrl})` }}
      >
        <Logo className="h-8 w-auto" />
        <div/>
      </div>

      {/* Right Panel */}
      <div className="flex items-center justify-center p-8 bg-card">
        <div className="w-full max-w-sm">
          <div className="mb-8">
            <h1 className="text-3xl font-bold font-headline">Welcome</h1>
            <p className="text-muted-foreground">Skolaris Gateway</p>
          </div>

          <Button asChild variant="outline" className="w-full mb-2">
            <Link href="/signup">Application for Admission</Link>
          </Button>
          <p className="text-xs text-center text-muted-foreground mb-6">
            For new student application or resumed a saved application.
          </p>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleLogin)} className="space-y-4">
              <FormField
                control={form.control}
                name="studentNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Student Number / Application Number</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter your Student Number / Application Numt"
                        {...field}
                        disabled={isLoading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Enter your password"
                          {...field}
                          disabled={isLoading}
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="absolute right-1 top-1/2 h-7 w-7 -translate-y-1/2 text-muted-foreground"
                          onClick={() => setShowPassword(!showPassword)}
                          disabled={isLoading}
                        >
                          {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                        </Button>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <div className="flex items-center justify-between text-sm">
                 <FormField
                  control={form.control}
                  name="rememberMe"
                  render={({ field }) => (
                    <FormItem className="flex items-center space-x-2 space-y-0">
                      <FormControl>
                        <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                      </FormControl>
                      <FormLabel className="font-normal">
                        Remember me
                      </FormLabel>
                    </FormItem>
                  )}
                />
                <Link href="#" className="font-medium text-primary hover:underline">
                  Forgot Password?
                </Link>
              </div>

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isLoading ? 'Signing In...' : 'Sign In'}
              </Button>
            </form>
          </Form>
          
           <div className="mt-6 text-sm">
            <Link href="#" className="font-semibold text-primary hover:underline">
              <div className='flex items-center'>
                <User className="inline-block mr-2 h-4 w-4" />
                <span>Existing student? Complete your account activation.</span>
              </div>
            </Link>
            <p className="text-muted-foreground mt-1 pl-6">
              Confirm and sync your student record to unlock Skolaris.
            </p>
          </div>
          
          <div className="mt-8 pt-6 border-t text-center text-sm">
            <Link href="#" className="text-muted-foreground hover:text-primary">
              Helper Center / Support
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
