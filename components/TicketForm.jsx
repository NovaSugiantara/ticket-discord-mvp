
'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { submitTicket } from '@/app/actions/submit';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? 'Submitting...' : 'Submit Ticket'}
    </Button>
  );
}

const initialState = {
  success: false,
  message: '',
  errors: {}
};

export default function TicketForm({ user }) {
  const [state, formAction] = useFormState(submitTicket, initialState);

  if (state.success) {
    return (
      <Card className="w-full max-w-md mx-auto border-green-200 bg-green-50 animate-in fade-in zoom-in duration-300">
        <CardContent className="pt-6 text-center space-y-4">
          <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-green-900">Received!</h3>
            <p className="text-green-700 mt-2">{state.message}</p>
          </div>
          <Button 
            variant="outline" 
            className="w-full bg-white hover:bg-green-100 border-green-200 text-green-800"
            onClick={() => window.location.reload()}
          >
            Submit Another
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md mx-auto shadow-lg bg-white/95 backdrop-blur-sm">
      <CardHeader>
        <CardTitle>Submit a Ticket</CardTitle>
        <CardDescription>
          Select a category so we can notify the right team.
        </CardDescription>
      </CardHeader>
      <form action={formAction}>
        <CardContent className="space-y-4">
          
          <div className="space-y-2">
            <Label htmlFor="product">Product / Category</Label>
            <Select name="product" required>
              <SelectTrigger>
                <SelectValue placeholder="Select what this is about..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="frontend">Frontend Issue</SelectItem>
                <SelectItem value="backend">Backend API</SelectItem>
                <SelectItem value="billing">Billing & Account</SelectItem>
                <SelectItem value="feature">Feature Request</SelectItem>
              </SelectContent>
            </Select>
            {state.errors?.product && (
              <p className="text-sm text-red-500 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {state.errors.product}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="title">Issue Title</Label>
            <Input 
              id="title" 
              name="title" 
              placeholder="Brief summary..." 
              required 
            />
            {state.errors?.title && (
              <p className="text-sm text-red-500 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {state.errors.title}
              </p>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="contact">Contact Info</Label>
            <Input 
              id="contact" 
              name="contact" 
              defaultValue={user ? `${user.email} (Verified)` : ''}
              readOnly={!!user}
              placeholder="Email or Discord username" 
              className={user ? "bg-slate-100 text-slate-500" : ""}
            />
            {user && <p className="text-xs text-slate-500">Auto-filled from Discord Login</p>}
            {state.errors?.contact && (
              <p className="text-sm text-red-500">{state.errors.contact}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea 
              id="description" 
              name="description" 
              placeholder="Please provide details..." 
              className="min-h-[120px]"
              required
            />
            {state.errors?.description && (
              <p className="text-sm text-red-500 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {state.errors.description}
              </p>
            )}
          </div>
          
          {state.message && !state.success && (
            <div className="p-3 rounded-md bg-red-50 text-red-800 text-sm flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              {state.message}
            </div>
          )}
        </CardContent>
        <CardFooter>
          <SubmitButton />
        </CardFooter>
      </form>
    </Card>
  );
}
