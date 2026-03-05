'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Logo } from '@/components/icons/logo';
import { Eye, EyeOff, Loader2 } from 'lucide-react';

const loginSchema = z.object({
  studentNumber: z.string().optional(),
  email: z.string().min(1, { message: 'Email is required.' }),
  password: z.string().min(1, { message: 'Password is required.' }),
});

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();

  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isStudent, setIsStudent] = useState(true);

  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema.refine(
        (data) => {
            if (isStudent) {
                return !!data.studentNumber && data.studentNumber.length > 0;
            }
            return true;
        },
        {
            message: "Student ID is required.",
            path: ["studentNumber"],
        }
    )),
    defaultValues: {
      studentNumber: '',
      email: '',
      password: '',
    },
  });

  const handleLogin = (values: z.infer<typeof loginSchema>) => {
    setIsLoading(true);
    setTimeout(() => {
      if (!isStudent && values.email === 'admin@example.com' && values.password === 'password') {
        toast({
          title: 'Login Successful',
          description: 'Welcome back, Admin! Redirecting to dashboard...',
        });
        localStorage.setItem('user_role', 'admin');
        router.push('/admin/dashboard');
      } else if (isStudent) {
        toast({
          title: 'Login Successful',
          description: 'Welcome! Redirecting to your dashboard...',
        });
        localStorage.setItem('user_role', 'student');
        router.push('/dashboard');
      } else {
        toast({
          variant: 'destructive',
          title: 'Login Failed',
          description: 'Invalid credentials. Please try again.',
        });
      }
      setIsLoading(false);
    }, 1000);
  };
  
  const backgroundUrl = 'https://i.pinimg.com/564x/44/89/36/448936153676c82302c3b7ed6a125345.jpg';

  return (
    <div
      className="flex min-h-screen items-center justify-center p-4 bg-cover bg-center bg-blue-950/50 bg-blend-multiply"
      style={{ backgroundImage: `url(${backgroundUrl})` }}
    >
      <div className="w-full max-w-md space-y-6">
        <div className="text-center text-primary-foreground">
          <Logo className="mx-auto h-8 w-auto fill-current" />
        </div>
        
        <div className="relative bg-card/60 backdrop-blur-lg border border-primary/20 rounded-xl p-8 shadow-2xl">
          <Button 
            variant="outline"
            size="sm"
            className="absolute top-4 right-4 h-8 text-xs bg-transparent border-primary/50 text-foreground hover:bg-primary/20"
            onClick={() => {
              setIsStudent(!isStudent);
              form.reset();
            }}
          >
            {isStudent ? 'Admin Login' : 'Student Login'}
          </Button>
        
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleLogin)} className="space-y-4">
              <h2 className="text-xl font-semibold font-headline text-center">{isStudent ? 'Student Login' : 'Admin Login'}</h2>

              {isStudent && (
                 <FormField
                    control={form.control}
                    name="studentNumber"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Student ID</FormLabel>
                        <FormControl>
                        <Input
                            placeholder="Ex. UA20237847"
                            {...field}
                            disabled={isLoading}
                        />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
              )}

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="you@example.com"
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
              
              <div className="flex items-center justify-end text-sm">
                <Link href="#" className="font-medium text-primary hover:underline">
                  Forgot Password?
                </Link>
              </div>

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isLoading ? 'Signing In...' : 'Sign In'}
              </Button>

              {isStudent && (
                 <p className="mt-6 text-center text-sm text-muted-foreground">
                    Don't have an account?{' '}
                    <Link href="/signup" className="font-medium text-primary hover:underline">
                        Sign up
                    </Link>
                </p>
              )}
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}
