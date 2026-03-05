'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Logo } from '@/components/icons/logo';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isStudentLogin, setIsStudentLogin] = useState(true);

  const backgroundUrl = PlaceHolderImages.find(img => img.id === 'login-background')?.imageUrl;

  const loginSchema = useMemo(() => z.object({
    email: z.string().email({ message: "Please enter a valid email." }),
    studentId: isStudentLogin 
      ? z.string().min(1, { message: "Student ID is required." }) 
      : z.string().optional(),
    password: z.string().min(1, { message: "Password is required." }),
  }), [isStudentLogin]);

  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      studentId: '',
      password: '',
    },
  });

  const toggleLoginMode = () => {
    setIsStudentLogin(!isStudentLogin);
    form.reset({ email: '', studentId: '', password: '' });
  };

  const handleLogin = (values: z.infer<typeof loginSchema>) => {
    setIsLoading(true);
    const { email, studentId, password } = values;

    setTimeout(() => {
      if (!isStudentLogin && email.toLowerCase() === 'bigdaddykenneth@gmail.com' && password === 'Hamburger99') {
        toast({
          title: 'Login Successful',
          description: "Welcome back, Admin! Redirecting to dashboard...",
        });
        localStorage.setItem('user_role', 'admin');
        router.push('/admin/dashboard');
      } else if (isStudentLogin && email && studentId && password) {
        toast({
          title: 'Login Successful',
          description: "Welcome! Redirecting to your dashboard...",
        });
        localStorage.setItem('user_role', 'student');
        router.push('/dashboard');
      } else {
        toast({
          variant: 'destructive',
          title: 'Login Failed',
          description: 'Invalid credentials. Please check your details.',
        });
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div 
      className="flex min-h-screen items-center justify-center p-4 bg-cover bg-center"
      style={{
        backgroundImage: `url(${backgroundUrl})`,
      }}
    >
      <Card className="w-full max-w-sm relative bg-card/80 backdrop-blur-sm border-2 border-primary/30">
        <Button 
            type="button" 
            variant="outline"
            className="absolute top-4 right-4 text-xs h-auto px-2 py-1"
            onClick={toggleLoginMode}
        >
            {isStudentLogin ? 'Admin Login' : 'Student Login'}
        </Button>
        <CardHeader className="text-center pt-10">
          <div className="mx-auto mb-4">
            <Logo className="h-8 w-auto text-primary"/>
          </div>
          <CardTitle className="font-headline text-2xl">{isStudentLogin ? 'Student Login' : 'Admin Login'}</CardTitle>
          <CardDescription>Enter your credentials to access your account</CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleLogin)}>
            <CardContent className="space-y-4">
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
            
              {isStudentLogin && (
                <FormField
                  control={form.control}
                  name="studentId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Student ID</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground text-sm">
                            Ex.
                          </span>
                          <Input
                            placeholder="UA20237847"
                            {...field}
                            disabled={isLoading}
                            className="pl-10"
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}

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
                          {showPassword ? <EyeOff /> : <Eye />}
                        </Button>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter className="flex-col gap-4">
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isLoading ? 'Signing In...' : 'Sign In'}
              </Button>
              {isStudentLogin && (
                <p className="text-sm text-muted-foreground">
                  Don't have an account?{' '}
                  <Link href="/signup" className="font-medium text-primary hover:underline">
                    Sign up
                  </Link>
                </p>
              )}
            </CardFooter>
          </form>
        </Form>
      </Card>
    </div>
  );
}
