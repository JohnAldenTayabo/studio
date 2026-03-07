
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
import { PlaceHolderImages } from '@/lib/placeholder-images';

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
        let role = '';
        // Using placeholder credentials for demo
        const ADMIN_EMAIL = "BigDaddyKenneth@gmail.com";
        const ADMIN_PASSWORD = "Hamburger99";

        if (!isStudent && values.email.toLowerCase() === ADMIN_EMAIL.toLowerCase() && values.password === ADMIN_PASSWORD) {
            role = 'admin';
        } else if (isStudent) {
            // For the prototype, any student login is accepted
            role = 'student';
        }

        if (role) {
            toast({
              title: 'Login Successful',
              description: 'Please verify your email to continue.',
            });
            localStorage.setItem('user_role_pre_verify', role);
            localStorage.setItem('user_email_pre_verify', values.email); // Store email to show on verify page
            router.push('/verify-email');
        } else {
            toast({
              variant: 'destructive',
              title: 'Login Failed',
              description: 'Invalid credentials. Please check your details and try again.',
            });
        }
        setIsLoading(false);
    }, 1000);
  };
  
  const backgroundUrl = PlaceHolderImages.find(p => p.id === 'login-background')?.imageUrl || '';

  return (
    <div className="w-full lg:grid lg:min-h-screen lg:grid-cols-5">
      <div className="hidden lg:block lg:col-span-2 py-32">
        <div 
          className="w-full h-full bg-cover bg-center rounded-r-2xl"
          style={{ backgroundImage: `url(${backgroundUrl})` }}
        />
      </div>
      <div className="flex items-center justify-center py-12 lg:col-span-3">
        <div className="mx-auto w-[450px] space-y-6">
          <div className="space-y-2 text-center">
            <Logo className="mx-auto h-8 w-auto text-primary" />
            <h1 className="text-3xl font-bold font-headline">{isStudent ? 'Student Login' : 'Admin Login'}</h1>
            <p className="text-muted-foreground">
                Enter your credentials to access your account
            </p>
          </div>
          
          <div className="relative rounded-2xl p-8 shadow-lg border bg-card">
            <Button 
                variant="outline"
                size="sm"
                className="absolute top-4 right-4 h-8 text-xs"
                onClick={() => {
                setIsStudent(!isStudent);
                form.reset();
                }}
            >
                {isStudent ? 'Admin Login' : 'Student Login'}
            </Button>
            
            <Form {...form}>
                <form onSubmit={form.handleSubmit(handleLogin)} className="space-y-4 pt-6">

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
                            placeholder={isStudent ? "you@example.com" : "BigDaddyKenneth@gmail.com"}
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
                    <Link href="/help-center" className="text-primary hover:underline">
                        Help Center / Support
                    </Link>
                    <Link href="/forgot-password" className="font-medium text-primary hover:underline">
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
    </div>
  );
}
