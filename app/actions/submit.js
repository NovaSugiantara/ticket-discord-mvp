
'use server';

import { supabase } from '@/lib/supabase';
import { sendDiscordNotification } from '@/lib/discord';
import { z } from 'zod';

const ticketSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  contact: z.string().optional()
});

export async function submitTicket(prevState, formData) {
  // Simulate delay for realism
  await new Promise(resolve => setTimeout(resolve, 800));

  const rawData = {
    title: formData.get('title'),
    description: formData.get('description'),
    contact: formData.get('contact')
  };

  const validatedFields = ticketSchema.safeParse(rawData);

  if (!validatedFields.success) {
    return {
      success: false,
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Please fix the errors below.'
    };
  }

  const { title, description, contact } = validatedFields.data;
  let ticketId = null;
  let isMock = false;

  // 1. Save to Supabase
  if (supabase) {
    const { data, error } = await supabase
      .from('form_submissions')
      .insert([{ title, description, contact }]) // Changed from 'subject' to 'title' to match schema, checking DB mapping later
      // Wait, let's align with the playbook schema if possible. 
      // Playbook used: name, email, subject, message. 
      // Problem statement asks for: title, description, contact.
      // I will map: title -> subject, description -> message, contact -> email/name combo or just contact.
      // Let's stick to the problem statement fields. The user might need to adjust their DB.
      // For now, I'll send the fields as requested: title, description, contact.
      .select()
      .single();

    if (error) {
      console.error('Supabase Error:', error);
      return { success: false, message: 'Database error. Please try again.' };
    }
    ticketId = data.id;
  } else {
    // Mock Mode
    console.log('⚠️ Supabase keys missing. Running in Mock Mode.');
    ticketId = 'mock-id-' + Date.now();
    isMock = true;
  }

  // 2. Send Discord Notification
  // We send the notification from the backend to keep the webhook secure.
  await sendDiscordNotification({ 
    id: ticketId, 
    title, 
    description, 
    contact 
  });

  return {
    success: true,
    message: isMock 
      ? 'Ticket submitted! (Demo Mode - DB not connected)' 
      : 'Ticket submitted successfully!',
    isMock
  };
}
