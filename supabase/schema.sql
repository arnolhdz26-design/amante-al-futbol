-- Ejecuta este SQL en el editor SQL de TU proyecto Supabase.
-- Recomendación: crea el usuario administrador desde Authentication > Users.
create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  category text not null default 'Últimas noticias',
  author text not null default 'Redacción deportiva',
  body text not null,
  image_url text,
  status text not null default 'draft' check (status in ('draft','published')),
  created_at timestamptz not null default now()
);
alter table public.articles enable row level security;
create policy "Lectura pública solo de noticias publicadas"
on public.articles for select using (status = 'published');
create policy "Administrador puede leer sus noticias"
on public.articles for select to authenticated using (auth.uid() = user_id);
create policy "Administrador puede publicar noticias"
on public.articles for insert to authenticated with check (auth.uid() = user_id);
create policy "Administrador puede editar sus noticias"
on public.articles for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Administrador puede borrar sus noticias"
on public.articles for delete to authenticated using (auth.uid() = user_id);

insert into storage.buckets (id, name, public)
values ('article-images', 'article-images', true)
on conflict (id) do nothing;
create policy "Lectura pública de imágenes de artículos"
on storage.objects for select using (bucket_id = 'article-images');
create policy "Administrador sube sus imágenes"
on storage.objects for insert to authenticated
with check (bucket_id = 'article-images' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "Administrador actualiza sus imágenes"
on storage.objects for update to authenticated
using (bucket_id = 'article-images' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "Administrador elimina sus imágenes"
on storage.objects for delete to authenticated
using (bucket_id = 'article-images' and (storage.foldername(name))[1] = auth.uid()::text);