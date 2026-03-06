
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Logo } from '@/components/icons/logo';
import { Loader2 } from 'lucide-react';

const verifySchema = z.object({
  code: z.string().length(6, { message: 'Verification code must be 6 digits.' }),
});

// A hardcoded code for simulation purposes. In a real app, this would be generated and sent via email.
const MOCK_VERIFICATION_CODE = '123456';

export default function VerifyEmailPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [userEmail, setUserEmail] = useState('');

  useEffect(() => {
    // This code runs only on the client
    const email = localStorage.getItem('user_email_pre_verify');
    if (email) {
      setUserEmail(email);
    } else {
        // If there's no email, the user shouldn't be here. Redirect to login.
        router.replace('/login');
    }
  }, [router]);

  const form = useForm<z.infer<typeof verifySchema>>({
    resolver: zodResolver(verifySchema),
    defaultValues: {
      code: '',
    },
  });

  const handleVerification = (values: z.infer<typeof verifySchema>) => {
    setIsLoading(true);
    setTimeout(() => {
      if (values.code === MOCK_VERIFICATION_CODE) {
        const role = localStorage.getItem('user_role_pre_verify');
        if (role) {
          localStorage.setItem('user_role', role);
          localStorage.removeItem('user_role_pre_verify');
          localStorage.removeItem('user_email_pre_verify');
          
          toast({
            title: 'Verification Successful',
            description: 'Welcome!',
          });
          
          if (role === 'admin') {
            router.push('/admin/dashboard');
          } else {
            router.push('/dashboard');
          }
        } else {
            // This case should ideally not happen
            toast({
                variant: 'destructive',
                title: 'Session Error',
                description: 'Your session has expired. Please log in again.',
            });
            router.push('/login');
        }

      } else {
        toast({
          variant: 'destructive',
          title: 'Verification Failed',
          description: 'The code you entered is incorrect. Please try again.',
        });
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-background p-4">
      <div className="mx-auto w-full max-w-md space-y-6">
        <div className="space-y-2 text-center">
          <Logo className="mx-auto h-8 w-auto text-primary" />
          <h1 className="text-3xl font-bold font-headline">Verify Your Account</h1>
          <p className="text-muted-foreground">
            We've sent a 6-digit code to <span className="font-medium text-foreground">{userEmail}</span>.
          </p>
          <p className="text-sm text-muted-foreground">(For this demo, the code is <span className="font-mono text-foreground">{MOCK_VERIFICATION_CODE}</span>)</p>
        </div>
        
        <div className="rounded-2xl p-8 shadow-lg border bg-card">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleVerification)} className="space-y-6">
              <FormField
                control={form.control}
                name="code"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Verification Code</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="_ _ _ _ _ _"
                        {...field}
                        disabled={isLoading}
                        maxLength={6}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isLoading ? 'Verifying...' : 'Verify Account'}
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}
