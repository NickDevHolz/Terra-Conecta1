import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { login } from '../services/auth-api';
import { useSessionStore } from '../store/session-store';

const loginSchema = z.object({
  email: z.string().email('Informe um e-mail válido'),
  password: z.string().min(6, 'Senha deve ter no mínimo 6 caracteres')
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function LoginForm() {
  const setSession = useSessionStore((state) => state.setSession);
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: 'admin@terra.com',
      password: '123456'
    }
  });

  async function onSubmit(values: LoginFormValues) {
    setError(null);
    setIsSubmitting(true);

    try {
      const response = await login(values);
      setSession(response.data.user, response.data.accessToken);
      navigate('/');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao tentar entrar';
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-slate-200">E-mail</label>
        <input
          type="email"
          {...register('email')}
          className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-300"
        />
        {errors.email && <p className="mt-2 text-sm text-rose-400">{errors.email.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-200">Senha</label>
        <input
          type="password"
          {...register('password')}
          className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-300"
        />
        {errors.password && <p className="mt-2 text-sm text-rose-400">{errors.password.message}</p>}
      </div>

      {error && <p className="text-sm text-rose-400">{error}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center rounded-2xl bg-cyan-400 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? 'Entrando...' : 'Entrar'}
      </button>
    </form>
  );
}
