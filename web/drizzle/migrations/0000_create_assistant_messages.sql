CREATE TABLE public.assistant_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  seq bigint GENERATED ALWAYS AS IDENTITY,
  user_id uuid NOT NULL,
  role text NOT NULL CHECK (role IN ('user', 'assistant')),
  content text NOT NULL CHECK (char_length(content) <= 30000),
  details jsonb NOT NULL DEFAULT '[]'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX assistant_messages_user_seq_idx ON public.assistant_messages (user_id, seq);

GRANT SELECT, INSERT, DELETE ON public.assistant_messages TO authenticated;
GRANT ALL ON public.assistant_messages TO service_role;

ALTER TABLE public.assistant_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users read own assistant messages" ON public.assistant_messages
  FOR SELECT TO authenticated USING ((select auth.uid()) = user_id);
CREATE POLICY "Users add own assistant messages" ON public.assistant_messages
  FOR INSERT TO authenticated WITH CHECK ((select auth.uid()) = user_id);
CREATE POLICY "Users delete own assistant messages" ON public.assistant_messages
  FOR DELETE TO authenticated USING ((select auth.uid()) = user_id);