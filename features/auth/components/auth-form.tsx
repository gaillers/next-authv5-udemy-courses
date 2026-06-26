'use client';

import type {
  FieldValues,
  Path,
  SubmitHandler,
  UseFormReturn,
} from 'react-hook-form';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';

export type AuthFormField<TValues extends FieldValues> = {
  name: Path<TValues>;
  label: string;
  type?: React.HTMLInputTypeAttribute;
  placeholder?: string;
  autoComplete?: string;
};

type AuthFormProps<TValues extends FieldValues> = {
  title: string;
  description: string;
  submitLabel: string;
  submittingLabel?: string;
  form: UseFormReturn<TValues>;
  fields: AuthFormField<TValues>[];
  onSubmit: SubmitHandler<TValues>;
  footer?: React.ReactNode;
};

export const AuthForm = <TValues extends FieldValues,>({
  title,
  description,
  submitLabel,
  submittingLabel = 'Loading...',
  form,
  fields,
  onSubmit,
  footer,
}: AuthFormProps<TValues>) => {
  const isSubmitting = form.formState.isSubmitting;

  return (
    <Card className="w-full max-w-87.5">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>

      <CardContent>
        <Form {...form}>
          <form
            className="space-y-4"
            onSubmit={form.handleSubmit(onSubmit)}
            noValidate
          >
            {fields.map((field) => (
              <FormField
                key={field.name}
                control={form.control}
                name={field.name}
                render={({ field: formField }) => {
                  if (field.type === 'hidden') {
                    return <Input {...formField} type="hidden" />;
                  }

                  return (
                    <FormItem>
                      <FormLabel>{field.label}</FormLabel>

                      <FormControl>
                        <Input
                          {...formField}
                          type={field.type ?? 'text'}
                          placeholder={field.placeholder}
                          autoComplete={field.autoComplete}
                          disabled={isSubmitting}
                        />
                      </FormControl>

                      <FormMessage />
                    </FormItem>
                  );
                }}
              />
            ))}

            {form.formState.errors.root?.message && (
              <p className="text-sm font-medium text-destructive">
                {form.formState.errors.root.message}
              </p>
            )}

            <Button type="submit" className="w-full cursor-pointer" disabled={isSubmitting}>
              {isSubmitting ? submittingLabel : submitLabel}
            </Button>

            {footer}
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};
