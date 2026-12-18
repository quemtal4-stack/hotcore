--
-- PostgreSQL database dump
--

\restrict PuGuB06k5Sr5hTTTCcgXKb3KoTgugNf4gkg0uZeyOmBtSBRmpGvg1Tk0bZL6Tb3

-- Dumped from database version 17.11
-- Dumped by pg_dump version 17.12

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: auth; Type: SCHEMA; Schema: -; Owner: -
--

CREATE SCHEMA auth;


--
-- Name: extensions; Type: SCHEMA; Schema: -; Owner: -
--

CREATE SCHEMA extensions;


--
-- Name: graphql; Type: SCHEMA; Schema: -; Owner: -
--

CREATE SCHEMA graphql;


--
-- Name: graphql_public; Type: SCHEMA; Schema: -; Owner: -
--

CREATE SCHEMA graphql_public;


--
-- Name: pgbouncer; Type: SCHEMA; Schema: -; Owner: -
--

CREATE SCHEMA pgbouncer;


--
-- Name: public; Type: SCHEMA; Schema: -; Owner: -
--

-- *not* creating schema, since initdb creates it


--
-- Name: SCHEMA public; Type: COMMENT; Schema: -; Owner: -
--

COMMENT ON SCHEMA public IS '';


--
-- Name: realtime; Type: SCHEMA; Schema: -; Owner: -
--

CREATE SCHEMA realtime;


--
-- Name: storage; Type: SCHEMA; Schema: -; Owner: -
--

CREATE SCHEMA storage;


--
-- Name: vault; Type: SCHEMA; Schema: -; Owner: -
--

CREATE SCHEMA vault;


--
-- Name: pg_stat_statements; Type: EXTENSION; Schema: -; Owner: -
--

CREATE EXTENSION IF NOT EXISTS pg_stat_statements WITH SCHEMA extensions;


--
-- Name: EXTENSION pg_stat_statements; Type: COMMENT; Schema: -; Owner: -
--

COMMENT ON EXTENSION pg_stat_statements IS 'track planning and execution statistics of all SQL statements executed';


--
-- Name: pgcrypto; Type: EXTENSION; Schema: -; Owner: -
--

CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA extensions;


--
-- Name: EXTENSION pgcrypto; Type: COMMENT; Schema: -; Owner: -
--

COMMENT ON EXTENSION pgcrypto IS 'cryptographic functions';


--
-- Name: supabase_vault; Type: EXTENSION; Schema: -; Owner: -
--

CREATE EXTENSION IF NOT EXISTS supabase_vault WITH SCHEMA vault;


--
-- Name: EXTENSION supabase_vault; Type: COMMENT; Schema: -; Owner: -
--

COMMENT ON EXTENSION supabase_vault IS 'Supabase Vault Extension';


--
-- Name: uuid-ossp; Type: EXTENSION; Schema: -; Owner: -
--

CREATE EXTENSION IF NOT EXISTS "uuid-ossp" WITH SCHEMA extensions;


--
-- Name: EXTENSION "uuid-ossp"; Type: COMMENT; Schema: -; Owner: -
--

COMMENT ON EXTENSION "uuid-ossp" IS 'generate universally unique identifiers (UUIDs)';


--
-- Name: aal_level; Type: TYPE; Schema: auth; Owner: -
--

CREATE TYPE auth.aal_level AS ENUM (
    'aal1',
    'aal2',
    'aal3'
);


--
-- Name: code_challenge_method; Type: TYPE; Schema: auth; Owner: -
--

CREATE TYPE auth.code_challenge_method AS ENUM (
    's256',
    'plain'
);


--
-- Name: factor_status; Type: TYPE; Schema: auth; Owner: -
--

CREATE TYPE auth.factor_status AS ENUM (
    'unverified',
    'verified'
);


--
-- Name: factor_type; Type: TYPE; Schema: auth; Owner: -
--

CREATE TYPE auth.factor_type AS ENUM (
    'totp',
    'webauthn',
    'phone',
    'recovery_code'
);


--
-- Name: oauth_authorization_status; Type: TYPE; Schema: auth; Owner: -
--

CREATE TYPE auth.oauth_authorization_status AS ENUM (
    'pending',
    'approved',
    'denied',
    'expired'
);


--
-- Name: oauth_client_type; Type: TYPE; Schema: auth; Owner: -
--

CREATE TYPE auth.oauth_client_type AS ENUM (
    'public',
    'confidential'
);


--
-- Name: oauth_registration_type; Type: TYPE; Schema: auth; Owner: -
--

CREATE TYPE auth.oauth_registration_type AS ENUM (
    'dynamic',
    'manual'
);


--
-- Name: oauth_response_type; Type: TYPE; Schema: auth; Owner: -
--

CREATE TYPE auth.oauth_response_type AS ENUM (
    'code'
);


--
-- Name: one_time_token_type; Type: TYPE; Schema: auth; Owner: -
--

CREATE TYPE auth.one_time_token_type AS ENUM (
    'confirmation_token',
    'reauthentication_token',
    'recovery_token',
    'email_change_token_new',
    'email_change_token_current',
    'phone_change_token'
);


--
-- Name: CategoriaLivro; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public."CategoriaLivro" AS ENUM (
    'JORNADA_HOT_DOGUERES',
    'INFANTIL',
    'INFANTO_JUVENIL'
);


--
-- Name: action; Type: TYPE; Schema: realtime; Owner: -
--

CREATE TYPE realtime.action AS ENUM (
    'INSERT',
    'UPDATE',
    'DELETE',
    'TRUNCATE',
    'ERROR'
);


--
-- Name: equality_op; Type: TYPE; Schema: realtime; Owner: -
--

CREATE TYPE realtime.equality_op AS ENUM (
    'eq',
    'neq',
    'lt',
    'lte',
    'gt',
    'gte',
    'in',
    'like',
    'ilike',
    'is',
    'match',
    'imatch',
    'isdistinct'
);


--
-- Name: user_defined_filter; Type: TYPE; Schema: realtime; Owner: -
--

CREATE TYPE realtime.user_defined_filter AS (
	column_name text,
	op realtime.equality_op,
	value text,
	negate boolean
);


--
-- Name: wal_column; Type: TYPE; Schema: realtime; Owner: -
--

CREATE TYPE realtime.wal_column AS (
	name text,
	type_name text,
	type_oid oid,
	value jsonb,
	is_pkey boolean,
	is_selectable boolean
);


--
-- Name: wal_rls; Type: TYPE; Schema: realtime; Owner: -
--

CREATE TYPE realtime.wal_rls AS (
	wal jsonb,
	is_rls_enabled boolean,
	subscription_ids uuid[],
	errors text[]
);


--
-- Name: buckettype; Type: TYPE; Schema: storage; Owner: -
--

CREATE TYPE storage.buckettype AS ENUM (
    'STANDARD',
    'ANALYTICS',
    'VECTOR'
);


--
-- Name: email(); Type: FUNCTION; Schema: auth; Owner: -
--

CREATE FUNCTION auth.email() RETURNS text
    LANGUAGE sql STABLE
    AS $$
  select 
  coalesce(
    nullif(current_setting('request.jwt.claim.email', true), ''),
    (nullif(current_setting('request.jwt.claims', true), '')::jsonb ->> 'email')
  )::text
$$;


--
-- Name: FUNCTION email(); Type: COMMENT; Schema: auth; Owner: -
--

COMMENT ON FUNCTION auth.email() IS 'Deprecated. Use auth.jwt() -> ''email'' instead.';


--
-- Name: jwt(); Type: FUNCTION; Schema: auth; Owner: -
--

CREATE FUNCTION auth.jwt() RETURNS jsonb
    LANGUAGE sql STABLE
    AS $$
  select 
    coalesce(
        nullif(current_setting('request.jwt.claim', true), ''),
        nullif(current_setting('request.jwt.claims', true), '')
    )::jsonb
$$;


--
-- Name: role(); Type: FUNCTION; Schema: auth; Owner: -
--

CREATE FUNCTION auth.role() RETURNS text
    LANGUAGE sql STABLE
    AS $$
  select 
  coalesce(
    nullif(current_setting('request.jwt.claim.role', true), ''),
    (nullif(current_setting('request.jwt.claims', true), '')::jsonb ->> 'role')
  )::text
$$;


--
-- Name: FUNCTION role(); Type: COMMENT; Schema: auth; Owner: -
--

COMMENT ON FUNCTION auth.role() IS 'Deprecated. Use auth.jwt() -> ''role'' instead.';


--
-- Name: uid(); Type: FUNCTION; Schema: auth; Owner: -
--

CREATE FUNCTION auth.uid() RETURNS uuid
    LANGUAGE sql STABLE
    AS $$
  select 
  coalesce(
    nullif(current_setting('request.jwt.claim.sub', true), ''),
    (nullif(current_setting('request.jwt.claims', true), '')::jsonb ->> 'sub')
  )::uuid
$$;


--
-- Name: FUNCTION uid(); Type: COMMENT; Schema: auth; Owner: -
--

COMMENT ON FUNCTION auth.uid() IS 'Deprecated. Use auth.jwt() -> ''sub'' instead.';


--
-- Name: grant_pg_cron_access(); Type: FUNCTION; Schema: extensions; Owner: -
--

CREATE FUNCTION extensions.grant_pg_cron_access() RETURNS event_trigger
    LANGUAGE plpgsql
    SET search_path TO 'pg_catalog', 'pg_temp'
    AS $$
BEGIN
  IF EXISTS (
    SELECT
    FROM pg_event_trigger_ddl_commands() AS ev
    JOIN pg_extension AS ext
    ON ev.objid = ext.oid
    WHERE ext.extname = 'pg_cron'
  )
  THEN
    grant usage on schema cron to postgres with grant option;

    alter default privileges in schema cron grant all on tables to postgres with grant option;
    alter default privileges in schema cron grant all on functions to postgres with grant option;
    alter default privileges in schema cron grant all on sequences to postgres with grant option;

    alter default privileges for user supabase_admin in schema cron grant all
        on sequences to postgres with grant option;
    alter default privileges for user supabase_admin in schema cron grant all
        on tables to postgres with grant option;
    alter default privileges for user supabase_admin in schema cron grant all
        on functions to postgres with grant option;

    grant all privileges on all tables in schema cron to postgres with grant option;
    revoke all on table cron.job from postgres;
    grant select on table cron.job to postgres with grant option;
    revoke trigger on cron.job_run_details from postgres;
  END IF;
END;
$$;


--
-- Name: FUNCTION grant_pg_cron_access(); Type: COMMENT; Schema: extensions; Owner: -
--

COMMENT ON FUNCTION extensions.grant_pg_cron_access() IS 'Grants access to pg_cron';


--
-- Name: grant_pg_graphql_access(); Type: FUNCTION; Schema: extensions; Owner: -
--

CREATE FUNCTION extensions.grant_pg_graphql_access() RETURNS event_trigger
    LANGUAGE plpgsql
    SET search_path TO 'pg_catalog', 'pg_temp'
    AS $_$
begin
    if not exists (
        select 1
        from pg_catalog.pg_event_trigger_ddl_commands() ev
        join pg_catalog.pg_extension e on ev.objid = e.oid
        where e.extname = 'pg_graphql'
    ) then
        return;
    end if;

    drop function if exists graphql_public.graphql;
    create or replace function graphql_public.graphql(
        "operationName" text default null,
        query text default null,
        variables jsonb default null,
        extensions jsonb default null
    )
        returns jsonb
        language sql
    as $$
        select graphql.resolve(
            query := query,
            variables := coalesce(variables, '{}'),
            "operationName" := "operationName",
            extensions := extensions
        );
    $$;

    -- Attach the wrapper to the extension so DROP EXTENSION cascades to it,
    -- which in turn triggers set_graphql_placeholder to reinstall the "not enabled" stub.
    alter extension pg_graphql add function graphql_public.graphql(text, text, jsonb, jsonb);

    grant usage on schema graphql to postgres, anon, authenticated, service_role;
    grant execute on function graphql.resolve to postgres, anon, authenticated, service_role;
    grant usage on schema graphql to postgres with grant option;
    grant usage on schema graphql_public to postgres with grant option;
end;
$_$;


--
-- Name: FUNCTION grant_pg_graphql_access(); Type: COMMENT; Schema: extensions; Owner: -
--

COMMENT ON FUNCTION extensions.grant_pg_graphql_access() IS 'Grants access to pg_graphql';


--
-- Name: grant_pg_net_access(); Type: FUNCTION; Schema: extensions; Owner: -
--

CREATE FUNCTION extensions.grant_pg_net_access() RETURNS event_trigger
    LANGUAGE plpgsql
    SET search_path TO 'pg_catalog', 'pg_temp'
    AS $$
BEGIN
  IF EXISTS (
    SELECT 1
    FROM pg_event_trigger_ddl_commands() AS ev
    JOIN pg_extension AS ext
    ON ev.objid = ext.oid
    WHERE ext.extname = 'pg_net'
  )
  THEN
    IF NOT EXISTS (
      SELECT 1
      FROM pg_roles
      WHERE rolname = 'supabase_functions_admin'
    )
    THEN
      CREATE USER supabase_functions_admin NOINHERIT CREATEROLE LOGIN NOREPLICATION;
    END IF;

    GRANT USAGE ON SCHEMA net TO supabase_functions_admin, postgres, anon, authenticated, service_role;

    IF EXISTS (
      SELECT FROM pg_extension
      WHERE extname = 'pg_net'
      -- all versions in use on existing projects as of 2025-02-20
      -- version 0.12.0 onwards don't need these applied
      AND extversion IN ('0.2', '0.6', '0.7', '0.7.1', '0.8.0', '0.10.0', '0.11.0')
    ) THEN
      ALTER function net.http_get(url text, params jsonb, headers jsonb, timeout_milliseconds integer) SECURITY DEFINER;
      ALTER function net.http_post(url text, body jsonb, params jsonb, headers jsonb, timeout_milliseconds integer) SECURITY DEFINER;

      ALTER function net.http_get(url text, params jsonb, headers jsonb, timeout_milliseconds integer) SET search_path = net;
      ALTER function net.http_post(url text, body jsonb, params jsonb, headers jsonb, timeout_milliseconds integer) SET search_path = net;

      REVOKE ALL ON FUNCTION net.http_get(url text, params jsonb, headers jsonb, timeout_milliseconds integer) FROM PUBLIC;
      REVOKE ALL ON FUNCTION net.http_post(url text, body jsonb, params jsonb, headers jsonb, timeout_milliseconds integer) FROM PUBLIC;

      GRANT EXECUTE ON FUNCTION net.http_get(url text, params jsonb, headers jsonb, timeout_milliseconds integer) TO supabase_functions_admin, postgres, anon, authenticated, service_role;
      GRANT EXECUTE ON FUNCTION net.http_post(url text, body jsonb, params jsonb, headers jsonb, timeout_milliseconds integer) TO supabase_functions_admin, postgres, anon, authenticated, service_role;
    END IF;
  END IF;
END;
$$;


--
-- Name: FUNCTION grant_pg_net_access(); Type: COMMENT; Schema: extensions; Owner: -
--

COMMENT ON FUNCTION extensions.grant_pg_net_access() IS 'Grants access to pg_net';


--
-- Name: pgrst_ddl_watch(); Type: FUNCTION; Schema: extensions; Owner: -
--

CREATE FUNCTION extensions.pgrst_ddl_watch() RETURNS event_trigger
    LANGUAGE plpgsql
    SET search_path TO 'pg_catalog', 'pg_temp'
    AS $$
DECLARE
  cmd record;
  obj_schema text;
BEGIN
  FOR cmd IN SELECT * FROM pg_event_trigger_ddl_commands()
  LOOP
    -- triggers and rules have no schema of their own (schema_name is NULL),
    -- so use the schema of the table they belong to
    obj_schema := CASE
      WHEN cmd.object_type IN ('trigger', 'rule')
        THEN (pg_identify_object_as_address(cmd.classid, cmd.objid, cmd.objsubid)).object_names[1]
      ELSE cmd.schema_name
    END;

    IF cmd.command_tag IN (
      'CREATE SCHEMA', 'ALTER SCHEMA'
    , 'CREATE TABLE', 'CREATE TABLE AS', 'SELECT INTO', 'ALTER TABLE'
    , 'CREATE FOREIGN TABLE', 'ALTER FOREIGN TABLE'
    , 'CREATE VIEW', 'ALTER VIEW'
    , 'CREATE MATERIALIZED VIEW', 'ALTER MATERIALIZED VIEW'
    , 'CREATE FUNCTION', 'ALTER FUNCTION'
    , 'CREATE TRIGGER'
    , 'CREATE TYPE', 'ALTER TYPE'
    , 'CREATE RULE'
    , 'COMMENT'
    )
    -- don't notify in case of CREATE TEMP table or other objects created on pg_temp
    -- also exclude any objects inside Supabase schemas
    AND COALESCE(obj_schema, '') NOT IN ('pg_temp', 'auth', 'realtime', '_realtime', 'storage')
    THEN
      NOTIFY pgrst, 'reload schema';
    END IF;
  END LOOP;
END; $$;


--
-- Name: pgrst_drop_watch(); Type: FUNCTION; Schema: extensions; Owner: -
--

CREATE FUNCTION extensions.pgrst_drop_watch() RETURNS event_trigger
    LANGUAGE plpgsql
    SET search_path TO 'pg_catalog', 'pg_temp'
    AS $$
DECLARE
  obj record;
  obj_schema text;
BEGIN
  FOR obj IN SELECT * FROM pg_event_trigger_dropped_objects()
  LOOP
    -- triggers and rules have no schema of their own (schema_name is NULL),
    -- so use the schema of the table they belonged to
    obj_schema := CASE
      WHEN obj.object_type IN ('trigger', 'rule') THEN obj.address_names[1]
      ELSE obj.schema_name
    END;

    IF obj.object_type IN (
      'schema'
    , 'table'
    , 'foreign table'
    , 'view'
    , 'materialized view'
    , 'function'
    , 'trigger'
    , 'type'
    , 'rule'
    )
    AND obj.is_temporary IS false -- no pg_temp objects
    -- also exclude any objects inside Supabase schemas
    AND COALESCE(obj_schema, '') NOT IN ('pg_temp', 'auth', 'realtime', '_realtime', 'storage')
    THEN
      NOTIFY pgrst, 'reload schema';
    END IF;
  END LOOP;
END; $$;


--
-- Name: set_graphql_placeholder(); Type: FUNCTION; Schema: extensions; Owner: -
--

CREATE FUNCTION extensions.set_graphql_placeholder() RETURNS event_trigger
    LANGUAGE plpgsql
    SET search_path TO 'pg_catalog', 'pg_temp'
    AS $_$
    DECLARE
    graphql_is_dropped bool;
    BEGIN
    graphql_is_dropped = (
        SELECT ev.schema_name = 'graphql_public'
        FROM pg_event_trigger_dropped_objects() AS ev
        WHERE ev.schema_name = 'graphql_public'
    );

    IF graphql_is_dropped
    THEN
        create or replace function graphql_public.graphql(
            "operationName" text default null,
            query text default null,
            variables jsonb default null,
            extensions jsonb default null
        )
            returns jsonb
            language plpgsql
            set search_path to ''
        as $$
            DECLARE
                server_version float;
            BEGIN
                server_version = (SELECT (SPLIT_PART((select version()), ' ', 2))::float);

                IF server_version >= 14 THEN
                    RETURN jsonb_build_object(
                        'errors', jsonb_build_array(
                            jsonb_build_object(
                                'message', 'pg_graphql extension is not enabled.'
                            )
                        )
                    );
                ELSE
                    RETURN jsonb_build_object(
                        'errors', jsonb_build_array(
                            jsonb_build_object(
                                'message', 'pg_graphql is only available on projects running Postgres 14 onwards.'
                            )
                        )
                    );
                END IF;
            END;
        $$;
    END IF;

    END;
$_$;


--
-- Name: FUNCTION set_graphql_placeholder(); Type: COMMENT; Schema: extensions; Owner: -
--

COMMENT ON FUNCTION extensions.set_graphql_placeholder() IS 'Reintroduces placeholder function for graphql_public.graphql';


--
-- Name: graphql(text, text, jsonb, jsonb); Type: FUNCTION; Schema: graphql_public; Owner: -
--

CREATE FUNCTION graphql_public.graphql("operationName" text DEFAULT NULL::text, query text DEFAULT NULL::text, variables jsonb DEFAULT NULL::jsonb, extensions jsonb DEFAULT NULL::jsonb) RETURNS jsonb
    LANGUAGE plpgsql
    AS $$
            DECLARE
                server_version float;
            BEGIN
                server_version = (SELECT (SPLIT_PART((select version()), ' ', 2))::float);

                IF server_version >= 14 THEN
                    RETURN jsonb_build_object(
                        'errors', jsonb_build_array(
                            jsonb_build_object(
                                'message', 'pg_graphql extension is not enabled.'
                            )
                        )
                    );
                ELSE
                    RETURN jsonb_build_object(
                        'errors', jsonb_build_array(
                            jsonb_build_object(
                                'message', 'pg_graphql is only available on projects running Postgres 14 onwards.'
                            )
                        )
                    );
                END IF;
            END;
        $$;


--
-- Name: get_auth(text); Type: FUNCTION; Schema: pgbouncer; Owner: -
--

CREATE FUNCTION pgbouncer.get_auth(p_usename text) RETURNS TABLE(username text, password text)
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO ''
    AS $_$
  BEGIN
      RAISE DEBUG 'PgBouncer auth request: %', p_usename;

      RETURN QUERY
      SELECT
          rolname::text,
          CASE WHEN rolvaliduntil < now()
              THEN null
              ELSE rolpassword::text
          END
      FROM pg_authid
      WHERE rolname=$1 and rolcanlogin;
  END;
  $_$;


--
-- Name: atualizar_updated_at(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.atualizar_updated_at() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
begin
  new.updated_at = now();
  return new;
end;
$$;


--
-- Name: atualizar_updated_at_contador_paginas(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.atualizar_updated_at_contador_paginas() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;


--
-- Name: atualizar_updated_at_parceiros_empresas(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.atualizar_updated_at_parceiros_empresas() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
begin
  new.updated_at = now();
  return new;
end;
$$;


--
-- Name: calcular_pontos_contribuicao_empresa(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.calcular_pontos_contribuicao_empresa() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
declare
  item record;
begin
  select
    tipo_ranking,
    categoria_item,
    nome,
    unidade,
    pontos_por_unidade
  into item
  from public.ranking_itens_pontuacao
  where id = new.item_id
    and ativo = true;

  if item is null then
    raise exception 'Item de pontuação não encontrado ou inativo.';
  end if;

  new.tipo_ranking = item.tipo_ranking;
  new.item_nome = item.nome;
  new.categoria_item = item.categoria_item;
  new.unidade = item.unidade;
  new.pontos_por_unidade = item.pontos_por_unidade;
  new.pontos_total = round(new.quantidade * item.pontos_por_unidade, 2);

  return new;
end;
$$;


--
-- Name: criar_pedido_clube(text, text, text, jsonb, boolean); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.criar_pedido_clube(p_cpf text, p_nome text, p_email text, p_ingressos jsonb, p_incluir_especial boolean DEFAULT false) RETURNS jsonb
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
declare
  v_cpf text;
  v_membro membros_clube%rowtype;
  v_pedido_id uuid;

  v_item record;
  v_estoque record;

  v_total_comum int := 0;
  v_quantidade_total int := 0;
  v_valor_total numeric(10,2) := 0;
  v_alimento_total_kg int := 0;

  v_quantidade int;
begin
  v_cpf := regexp_replace(coalesce(p_cpf, ''), '\D', '', 'g');

  if length(v_cpf) <> 11 then
    raise exception 'CPF inválido.';
  end if;

  /*
    Bloqueio por CPF.
    Evita duas compras simultâneas do mesmo CPF passando pela regra
    do ingresso especial ao mesmo tempo.
  */
  perform pg_advisory_xact_lock(hashtextextended(v_cpf, 0));

  select *
  into v_membro
  from membros_clube
  where cpf = v_cpf
    and status = 'ativo'
  limit 1;

  if not found then
    raise exception 'CPF não encontrado no clube de membros ou membro inativo.';
  end if;

  if p_ingressos is null or jsonb_typeof(p_ingressos) <> 'array' then
    raise exception 'Lista de ingressos inválida.';
  end if;

  /*
    Primeiro valida a quantidade total de ingressos comuns.
  */
  for v_item in
    select *
    from jsonb_to_recordset(p_ingressos) as x(numero int, quantidade int)
  loop
    if v_item.numero is null or v_item.quantidade is null then
      raise exception 'Item de ingresso inválido.';
    end if;

    if v_item.numero < 1 or v_item.numero > 5 then
      raise exception 'Somente ingressos comuns de 1 a 5 são aceitos nesta lista.';
    end if;

    if v_item.quantidade <= 0 then
      raise exception 'Quantidade precisa ser maior que zero.';
    end if;

    v_total_comum := v_total_comum + v_item.quantidade;
  end loop;

  if v_total_comum <= 0 then
    raise exception 'Selecione pelo menos um ingresso comum.';
  end if;

  if v_total_comum > 5 then
    raise exception 'O limite é de 5 ingressos comuns por compra.';
  end if;

  if p_incluir_especial = true and v_total_comum <> 5 then
    raise exception 'O ingresso especial só é liberado com exatamente 5 ingressos comuns.';
  end if;

  insert into pedidos_clube (
    membro_id,
    cpf,
    nome,
    email,
    status,
    quantidade_comum,
    incluir_especial
  )
  values (
    v_membro.id,
    v_cpf,
    coalesce(nullif(p_nome, ''), v_membro.nome),
    coalesce(nullif(p_email, ''), v_membro.email),
    'reservado',
    v_total_comum,
    p_incluir_especial
  )
  returning id into v_pedido_id;

  /*
    Agora bloqueia o estoque dos ingressos comuns.
    O FOR UPDATE garante segurança com várias pessoas comprando ao mesmo tempo.
  */
  for v_item in
    select *
    from jsonb_to_recordset(p_ingressos) as x(numero int, quantidade int)
  loop
    select *
    into v_estoque
    from ingressos_estoque
    where numero = v_item.numero
    for update;

    if not found then
      raise exception 'Ingresso % não encontrado.', v_item.numero;
    end if;

    if v_estoque.quantidade_disponivel < v_item.quantidade then
      raise exception 'Estoque insuficiente para o ingresso %.', v_estoque.nome;
    end if;

    update ingressos_estoque
    set quantidade_disponivel = quantidade_disponivel - v_item.quantidade
    where numero = v_item.numero;

    insert into pedido_itens_clube (
      pedido_id,
      numero,
      nome,
      quantidade,
      valor_unitario,
      alimento_kg_unitario,
      valor_total,
      alimento_total_kg
    )
    values (
      v_pedido_id,
      v_estoque.numero,
      v_estoque.nome,
      v_item.quantidade,
      v_estoque.preco,
      v_estoque.alimento_kg,
      v_estoque.preco * v_item.quantidade,
      v_estoque.alimento_kg * v_item.quantidade
    );

    v_quantidade_total := v_quantidade_total + v_item.quantidade;
    v_valor_total := v_valor_total + v_estoque.preco * v_item.quantidade;
    v_alimento_total_kg := v_alimento_total_kg + v_estoque.alimento_kg * v_item.quantidade;
  end loop;

  /*
    Ingresso especial.
  */
  if p_incluir_especial = true then
    select *
    into v_estoque
    from ingressos_estoque
    where numero = 6
    for update;

    if not found then
      raise exception 'Ingresso especial não encontrado.';
    end if;

    if v_estoque.quantidade_disponivel < 1 then
      raise exception 'Estoque insuficiente para o ingresso especial.';
    end if;

    update ingressos_estoque
    set quantidade_disponivel = quantidade_disponivel - 1
    where numero = 6;

    insert into pedido_itens_clube (
      pedido_id,
      numero,
      nome,
      quantidade,
      valor_unitario,
      alimento_kg_unitario,
      valor_total,
      alimento_total_kg
    )
    values (
      v_pedido_id,
      v_estoque.numero,
      v_estoque.nome,
      1,
      v_estoque.preco,
      v_estoque.alimento_kg,
      v_estoque.preco,
      v_estoque.alimento_kg
    );

    v_quantidade_total := v_quantidade_total + 1;
    v_valor_total := v_valor_total + v_estoque.preco;
    v_alimento_total_kg := v_alimento_total_kg + v_estoque.alimento_kg;
  end if;

  update pedidos_clube
  set
    quantidade_total = v_quantidade_total,
    valor_total = v_valor_total,
    alimento_total_kg = v_alimento_total_kg
  where id = v_pedido_id;

  return jsonb_build_object(
    'sucesso', true,
    'pedidoId', v_pedido_id,
    'cpf', v_cpf,
    'quantidadeComum', v_total_comum,
    'incluirEspecial', p_incluir_especial,
    'quantidadeTotal', v_quantidade_total,
    'valorTotal', v_valor_total,
    'alimentoTotalKg', v_alimento_total_kg
  );
end;
$$;


--
-- Name: hd_numero_seguro(text); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.hd_numero_seguro(valor text) RETURNS numeric
    LANGUAGE plpgsql IMMUTABLE
    AS $$
declare
  texto_limpo text;
begin
  if valor is null or btrim(valor) = '' then
    return 0;
  end if;

  texto_limpo := regexp_replace(valor, '[^0-9,.\-]', '', 'g');
  texto_limpo := replace(texto_limpo, ',', '.');

  if texto_limpo is null or btrim(texto_limpo) = '' then
    return 0;
  end if;

  return texto_limpo::numeric;
exception
  when others then
    return 0;
end;
$$;


--
-- Name: obter_contador_pagina(text); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.obter_contador_pagina(p_path text) RETURNS TABLE(path text, titulo text, total_acessos bigint, visitantes_unicos bigint, updated_at timestamp with time zone)
    LANGUAGE sql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
  SELECT
    cp.path,
    cp.titulo,
    cp.total_acessos,
    cp.visitantes_unicos,
    cp.updated_at
  FROM public.contador_paginas cp
  WHERE cp.path = COALESCE(NULLIF(trim(p_path), ''), '/');
$$;


--
-- Name: processa_pagamento_aprovado(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.processa_pagamento_aprovado() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
BEGIN
  -- Só executa se o status mudou para approved
  IF NEW.status = 'approved' AND OLD.status IS DISTINCT FROM NEW.status THEN
    -- Aqui você pode:
    -- 1. Gerar/atualizar ingresso
    -- 2. Inserir no colecionador
    -- 3. Adicionar pontos no ranking
    -- 4. Atualizar termômetros

    -- Exemplo: adicionar pontos no ranking
    INSERT INTO ranking_pontuacoes (
      usuario_id,
      participante_nome,
      tipo_acao,
      descricao,
      pontos,
      status,
      aprovado
    )
    SELECT
      NEW.usuario_id,
      u.nome,
      'compra_ingresso',
      'Pontos por compra de ingresso aprovada',
      100,
      'aprovado',
      true
    FROM usuarios u
    WHERE u.id = NEW.usuario_id;
  END IF;

  RETURN NEW;
END;
$$;


--
-- Name: registrar_acesso_pagina(text, text, text); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.registrar_acesso_pagina(p_path text, p_titulo text DEFAULT NULL::text, p_visitante_id text DEFAULT NULL::text) RETURNS TABLE(pagina_path text, pagina_titulo text, pagina_total_acessos bigint, pagina_visitantes_unicos bigint)
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
DECLARE
  v_path text;
  v_titulo text;
  v_visitante_id text;
  v_linhas integer := 0;
BEGIN
  v_path := COALESCE(NULLIF(trim(p_path), ''), '/');
  v_titulo := NULLIF(trim(COALESCE(p_titulo, '')), '');
  v_visitante_id := NULLIF(trim(COALESCE(p_visitante_id, '')), '');

  INSERT INTO public.contador_paginas AS cp (
    path,
    titulo,
    total_acessos,
    visitantes_unicos
  )
  VALUES (
    v_path,
    v_titulo,
    1,
    0
  )
  ON CONFLICT (path)
  DO UPDATE SET
    titulo = COALESCE(EXCLUDED.titulo, cp.titulo),
    total_acessos = cp.total_acessos + 1,
    updated_at = now();

  IF v_visitante_id IS NOT NULL THEN
    INSERT INTO public.contador_paginas_visitantes (
      path,
      visitante_id
    )
    VALUES (
      v_path,
      v_visitante_id
    )
    ON CONFLICT DO NOTHING;

    GET DIAGNOSTICS v_linhas = ROW_COUNT;

    IF v_linhas > 0 THEN
      UPDATE public.contador_paginas AS cp
      SET
        visitantes_unicos = cp.visitantes_unicos + 1,
        updated_at = now()
      WHERE cp.path = v_path;
    END IF;
  END IF;

  RETURN QUERY
  SELECT
    cp.path AS pagina_path,
    cp.titulo AS pagina_titulo,
    cp.total_acessos AS pagina_total_acessos,
    cp.visitantes_unicos AS pagina_visitantes_unicos
  FROM public.contador_paginas AS cp
  WHERE cp.path = v_path;
END;
$$;


--
-- Name: registrar_compra_clube_membro_teste(uuid, uuid, text, text, text, text, text, text, numeric, text); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.registrar_compra_clube_membro_teste(p_usuario_id uuid, p_plano_id uuid, p_external_reference text, p_nome text, p_cpf text, p_email text, p_telefone text, p_plano text DEFAULT 'Guardião'::text, p_valor numeric DEFAULT 89.90, p_ciclo text DEFAULT 'MENSAL'::text) RETURNS jsonb
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
DECLARE
  v_cpf_limpo text;
  v_plano_normalizado text;
  v_kg_alimentos numeric;
  v_membro_id uuid;
  v_compra_id uuid;
BEGIN
  IF p_usuario_id IS NULL THEN
    RAISE EXCEPTION 'usuario_id é obrigatório';
  END IF;

  IF p_plano_id IS NULL THEN
    RAISE EXCEPTION 'plano_id é obrigatório';
  END IF;

  IF p_external_reference IS NULL OR trim(p_external_reference) = '' THEN
    RAISE EXCEPTION 'external_reference é obrigatória';
  END IF;

  IF p_cpf IS NULL OR trim(p_cpf) = '' THEN
    RAISE EXCEPTION 'CPF é obrigatório';
  END IF;

  v_cpf_limpo := regexp_replace(p_cpf, '[^0-9]', '', 'g');

  IF length(v_cpf_limpo) <> 11 THEN
    RAISE EXCEPTION 'CPF inválido. Informe 11 dígitos.';
  END IF;

  v_plano_normalizado := lower(trim(coalesce(p_plano, 'Guardião')));

  v_plano_normalizado := replace(v_plano_normalizado, 'ã', 'a');
  v_plano_normalizado := replace(v_plano_normalizado, 'á', 'a');
  v_plano_normalizado := replace(v_plano_normalizado, 'à', 'a');
  v_plano_normalizado := replace(v_plano_normalizado, 'â', 'a');
  v_plano_normalizado := replace(v_plano_normalizado, 'é', 'e');
  v_plano_normalizado := replace(v_plano_normalizado, 'ê', 'e');
  v_plano_normalizado := replace(v_plano_normalizado, 'í', 'i');
  v_plano_normalizado := replace(v_plano_normalizado, 'ó', 'o');
  v_plano_normalizado := replace(v_plano_normalizado, 'ô', 'o');
  v_plano_normalizado := replace(v_plano_normalizado, 'ú', 'u');
  v_plano_normalizado := replace(v_plano_normalizado, 'ç', 'c');

  v_kg_alimentos := CASE
    WHEN v_plano_normalizado = 'guardiao' THEN 3
    WHEN v_plano_normalizado IN ('eternizados', 'eternizado') THEN 14
    ELSE 1
  END;

  INSERT INTO public.membros_clube (
    usuario_id,
    plano_id,
    nome,
    cpf,
    email,
    telefone,
    plano,
    status,
    kg_alimentos,
    total_contribuido,
    updated_at
  )
  VALUES (
    p_usuario_id,
    p_plano_id,
    p_nome,
    v_cpf_limpo,
    p_email,
    p_telefone,
    p_plano,
    'ativo',
    v_kg_alimentos,
    p_valor,
    now()
  )
  ON CONFLICT (cpf) DO UPDATE SET
    usuario_id = excluded.usuario_id,
    plano_id = excluded.plano_id,
    nome = excluded.nome,
    email = excluded.email,
    telefone = excluded.telefone,
    plano = excluded.plano,
    status = 'ativo',
    kg_alimentos = excluded.kg_alimentos,
    total_contribuido = coalesce(public.membros_clube.total_contribuido, 0) + excluded.total_contribuido,
    updated_at = now()
  RETURNING id INTO v_membro_id;

  INSERT INTO public.compras_clube (
    external_reference,
    usuario_id,
    membro_id,
    plano_id,
    nome,
    cpf,
    email,
    telefone,
    plano,
    valor,
    ciclo,
    kg_alimentos,
    status,
    updated_at
  )
  VALUES (
    p_external_reference,
    p_usuario_id,
    v_membro_id,
    p_plano_id,
    p_nome,
    v_cpf_limpo,
    p_email,
    p_telefone,
    p_plano,
    p_valor,
    p_ciclo,
    v_kg_alimentos,
    'pago',
    now()
  )
  ON CONFLICT (external_reference) DO UPDATE SET
    usuario_id = excluded.usuario_id,
    membro_id = excluded.membro_id,
    plano_id = excluded.plano_id,
    nome = excluded.nome,
    cpf = excluded.cpf,
    email = excluded.email,
    telefone = excluded.telefone,
    plano = excluded.plano,
    valor = excluded.valor,
    ciclo = excluded.ciclo,
    kg_alimentos = excluded.kg_alimentos,
    status = excluded.status,
    updated_at = now()
  RETURNING id INTO v_compra_id;

  RETURN jsonb_build_object(
    'success', true,
    'membro_id', v_membro_id,
    'compra_id', v_compra_id,
    'external_reference', p_external_reference,
    'cpf', v_cpf_limpo,
    'plano', p_plano,
    'valor', p_valor,
    'kg_alimentos', v_kg_alimentos
  );
END;
$$;


--
-- Name: set_updated_at(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.set_updated_at() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;


--
-- Name: set_updated_at_parceiros_empresas(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.set_updated_at_parceiros_empresas() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;


--
-- Name: set_updated_at_ranking_pontuacoes(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.set_updated_at_ranking_pontuacoes() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;


--
-- Name: apply_rls(jsonb, integer); Type: FUNCTION; Schema: realtime; Owner: -
--

CREATE FUNCTION realtime.apply_rls(wal jsonb, max_record_bytes integer DEFAULT (1024 * 1024)) RETURNS SETOF realtime.wal_rls
    LANGUAGE plpgsql
    AS $$
declare
    -- Regclass of the table e.g. public.notes
    entity_ regclass = (quote_ident(wal ->> 'schema') || '.' || quote_ident(wal ->> 'table'))::regclass;

    -- I, U, D, T: insert, update ...
    action realtime.action = (
        case wal ->> 'action'
            when 'I' then 'INSERT'
            when 'U' then 'UPDATE'
            when 'D' then 'DELETE'
            else 'ERROR'
        end
    );

    -- Is row level security enabled for the table
    is_rls_enabled bool = relrowsecurity from pg_class where oid = entity_;

    subscriptions realtime.subscription[] = array_agg(subs)
        from
            realtime.subscription subs
        where
            subs.entity = entity_
            -- Filter by action early - only get subscriptions interested in this action
            -- action_filter column can be: '*' (all), 'INSERT', 'UPDATE', or 'DELETE'
            and (subs.action_filter = '*' or subs.action_filter = action::text);

    -- Subscription vars
    working_role regrole;
    working_selected_columns text[];
    claimed_role regrole;

    sub realtime.subscription;
    subscription_has_access bool;
    visible_to_subscription_ids uuid[] = '{}';

    -- structured info for wal's columns
    columns realtime.wal_column[];
    -- previous identity values for update/delete
    old_columns realtime.wal_column[];

    -- the same values as wal2json sent them, which is what filters compare against
    raw_columns realtime.wal_column[] =
        array_agg((x->>'name', x->>'type', x->>'typeoid', x->'value', null, null)::realtime.wal_column)
        from jsonb_array_elements(wal -> 'columns') x;
    raw_old_columns realtime.wal_column[] =
        array_agg((x->>'name', x->>'type', x->>'typeoid', x->'value', null, null)::realtime.wal_column)
        from jsonb_array_elements(wal -> 'identity') x;

    error_record_exceeds_max_size boolean = octet_length(wal::text) > max_record_bytes;

    -- Primary jsonb output for record
    output jsonb;

    -- Loop record for iterating unique roles (outer loop)
    role_record record;
    -- Loop record for iterating unique selected_columns within a role (inner loop)
    cols_record record;
    -- Subscriptions visible at the role level (before fanning out by selected_columns)
    visible_role_subs realtime.subscription[] = '{}';

begin
    perform set_config('role', null, true);

    columns =
        array_agg(
            (
                x->>'name',
                x->>'type',
                x->>'typeoid',
                realtime.cast(
                    (x->'value') #>> '{}',
                    coalesce(
                        (x->>'typeoid')::regtype, -- null when wal2json version <= 2.4
                        (x->>'type')::regtype
                    )
                ),
                (pks ->> 'name') is not null,
                true
            )::realtime.wal_column
        )
        from
            jsonb_array_elements(wal -> 'columns') x
            left join jsonb_array_elements(wal -> 'pk') pks
                on (x ->> 'name') = (pks ->> 'name');

    old_columns =
        array_agg(
            (
                x->>'name',
                x->>'type',
                x->>'typeoid',
                realtime.cast(
                    (x->'value') #>> '{}',
                    coalesce(
                        (x->>'typeoid')::regtype, -- null when wal2json version <= 2.4
                        (x->>'type')::regtype
                    )
                ),
                (pks ->> 'name') is not null,
                true
            )::realtime.wal_column
        )
        from
            jsonb_array_elements(wal -> 'identity') x
            left join jsonb_array_elements(wal -> 'pk') pks
                on (x ->> 'name') = (pks ->> 'name');

    for role_record in
        select claims_role
        from (select distinct claims_role from unnest(subscriptions)) t
        order by claims_role::text
    loop
        working_role := role_record.claims_role;

        -- Update `is_selectable` for columns and old_columns (once per role)
        columns =
            array_agg(
                (
                    c.name,
                    c.type_name,
                    c.type_oid,
                    c.value,
                    c.is_pkey,
                    pg_catalog.has_column_privilege(working_role, entity_, c.name, 'SELECT')
                )::realtime.wal_column
            )
            from
                unnest(columns) c;

        old_columns =
                array_agg(
                    (
                        c.name,
                        c.type_name,
                        c.type_oid,
                        c.value,
                        c.is_pkey,
                        pg_catalog.has_column_privilege(working_role, entity_, c.name, 'SELECT')
                    )::realtime.wal_column
                )
                from
                    unnest(old_columns) c;

        if action <> 'DELETE' and count(1) = 0 from unnest(columns) c where c.is_pkey then
            -- Fan out 400 error per distinct selected_columns for this role
            for cols_record in
                select selected_columns
                from (select distinct selected_columns from unnest(subscriptions) s where s.claims_role = working_role) t
                order by coalesce(array_to_string(selected_columns, ','), '')
            loop
                working_selected_columns := cols_record.selected_columns;
                return next (
                    jsonb_build_object(
                        'schema', wal ->> 'schema',
                        'table', wal ->> 'table',
                        'type', action
                    ),
                    is_rls_enabled,
                    (select array_agg(s.subscription_id) from unnest(subscriptions) as s where s.claims_role = working_role and (s.selected_columns is not distinct from working_selected_columns)),
                    array['Error 400: Bad Request, no primary key']
                )::realtime.wal_rls;
            end loop;

        -- The claims role does not have SELECT permission to the primary key of entity
        elsif action <> 'DELETE' and sum(c.is_selectable::int) <> count(1) from unnest(columns) c where c.is_pkey then
            -- Fan out 401 error per distinct selected_columns for this role
            for cols_record in
                select selected_columns
                from (select distinct selected_columns from unnest(subscriptions) s where s.claims_role = working_role) t
                order by coalesce(array_to_string(selected_columns, ','), '')
            loop
                working_selected_columns := cols_record.selected_columns;
                return next (
                    jsonb_build_object(
                        'schema', wal ->> 'schema',
                        'table', wal ->> 'table',
                        'type', action
                    ),
                    is_rls_enabled,
                    (select array_agg(s.subscription_id) from unnest(subscriptions) as s where s.claims_role = working_role and (s.selected_columns is not distinct from working_selected_columns)),
                    array['Error 401: Unauthorized']
                )::realtime.wal_rls;
            end loop;

        else
            -- Create the prepared statement (once per role)
            if is_rls_enabled and action <> 'DELETE' then
                if (select 1 from pg_prepared_statements where name = 'walrus_rls_stmt' limit 1) > 0 then
                    deallocate walrus_rls_stmt;
                end if;
                execute realtime.build_prepared_statement_sql('walrus_rls_stmt', entity_, columns);
            end if;

            -- Collect all visible subscriptions for this role (filter check + RLS check)
            visible_role_subs = '{}';

            for sub in (
                    select
                        subs.*
                    from
                        unnest(subscriptions) subs
                    where
                        subs.entity = entity_
                        and subs.claims_role = working_role
                        and (
                            realtime.is_visible_through_filters(raw_columns, subs.filters)
                            or (
                              action = 'DELETE'
                              and realtime.is_visible_through_filters(raw_old_columns, subs.filters)
                            )
                        )
            ) loop

                if not is_rls_enabled or action = 'DELETE' then
                    visible_role_subs = visible_role_subs || sub;
                else
                    -- Check if RLS allows the role to see the record
                    perform
                        -- Trim leading and trailing quotes from working_role because set_config
                        -- doesn't recognize the role as valid if they are included
                        set_config('role', trim(both '"' from working_role::text), true),
                        set_config('request.jwt.claims', sub.claims::text, true);

                    execute 'execute walrus_rls_stmt' into subscription_has_access;

                    -- Reset the role on every FOR..LOOP batch execution.
                    -- The first batch of 10 rows is pre-fetched using the current connection role (PG internal behaviour)
                    -- then we have to reset it again otherwise it would use the role defined in the `set_config` above
                    -- to fetch the remaining rows when rows>10, which could be a user-defined role that lacks execution grants.
                    -- The flow is:
                    --   1. run batch with conn role
                    --   2. set_config working_role
                    --   3. execute walrus
                    --   4. reset role (revert)
                    --   5. repeat
                    perform set_config('role', null, true);

                    if subscription_has_access then
                        visible_role_subs = visible_role_subs || sub;
                    end if;
                end if;
            end loop;

            perform set_config('role', null, true);

            -- Inner loop: per distinct selected_columns for this role
            for cols_record in
                select selected_columns
                from (select distinct selected_columns from unnest(subscriptions) s where s.claims_role = working_role) t
                order by coalesce(array_to_string(selected_columns, ','), '')
            loop
                working_selected_columns := cols_record.selected_columns;

                output = jsonb_build_object(
                    'schema', wal ->> 'schema',
                    'table', wal ->> 'table',
                    'type', action,
                    'commit_timestamp', to_char(
                        ((wal ->> 'timestamp')::timestamptz at time zone 'utc'),
                        'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'
                    ),
                    'columns', (
                        select
                            jsonb_agg(
                                jsonb_build_object(
                                    'name', pa.attname,
                                    'type', pt.typname
                                )
                                order by pa.attnum asc
                            )
                        from
                            pg_attribute pa
                            join pg_type pt
                                on pa.atttypid = pt.oid
                            left join (
                                select unnest(conkey) as pkey_attnum
                                from pg_constraint
                                where conrelid = entity_ and contype = 'p'
                            ) pk on pk.pkey_attnum = pa.attnum
                        where
                            attrelid = entity_
                            and attnum > 0
                            and pg_catalog.has_column_privilege(working_role, entity_, pa.attname, 'SELECT')
                            and (working_selected_columns is null or pa.attname = any(working_selected_columns) or pk.pkey_attnum is not null)
                    )
                )
                -- Add "record" key for insert and update
                || case
                    when action in ('INSERT', 'UPDATE') then
                        jsonb_build_object(
                            'record',
                            (
                                select
                                    jsonb_object_agg(
                                        -- if unchanged toast, get column name and value from old record
                                        coalesce((c).name, (oc).name),
                                        case
                                            when (c).name is null then (oc).value
                                            else (c).value
                                        end
                                    )
                                from
                                    unnest(columns) c
                                    full outer join unnest(old_columns) oc
                                        on (c).name = (oc).name
                                where
                                    coalesce((c).is_selectable, (oc).is_selectable)
                                    and (working_selected_columns is null or coalesce((c).name, (oc).name) = any(working_selected_columns) or coalesce((c).is_pkey, (oc).is_pkey))
                                    and ( not error_record_exceeds_max_size or (octet_length((c).value::text) <= 64))
                            )
                        )
                    else '{}'::jsonb
                end
                -- Add "old_record" key for update and delete
                || case
                    when action = 'UPDATE' then
                        jsonb_build_object(
                                'old_record',
                                (
                                    select jsonb_object_agg((c).name, (c).value)
                                    from unnest(old_columns) c
                                    where
                                        (c).is_selectable
                                        and (working_selected_columns is null or (c).name = any(working_selected_columns) or (c).is_pkey)
                                        and ( not error_record_exceeds_max_size or (octet_length((c).value::text) <= 64))
                                )
                            )
                    when action = 'DELETE' then
                        jsonb_build_object(
                            'old_record',
                            (
                                select jsonb_object_agg((c).name, (c).value)
                                from unnest(old_columns) c
                                where
                                    (c).is_selectable
                                    and (working_selected_columns is null or (c).name = any(working_selected_columns) or (c).is_pkey)
                                    and ( not error_record_exceeds_max_size or (octet_length((c).value::text) <= 64))
                                    and ( not is_rls_enabled or (c).is_pkey ) -- if RLS enabled, we can't secure deletes so filter to pkey
                            )
                        )
                    else '{}'::jsonb
                end;

                -- Visible subscriptions of the current selected_columns group
                visible_to_subscription_ids = coalesce(
                    (
                        select array_agg(s.subscription_id)
                        from unnest(visible_role_subs) s
                        where s.selected_columns is not distinct from working_selected_columns
                    ),
                    '{}'::uuid[]
                );

                return next (
                    output,
                    is_rls_enabled,
                    visible_to_subscription_ids,
                    case
                        when error_record_exceeds_max_size then array['Error 413: Payload Too Large']
                        else '{}'
                    end
                )::realtime.wal_rls;
            end loop;

        end if;
    end loop;

    perform set_config('role', null, true);
end;
$$;


--
-- Name: authorize(text, text, text, text, text, text[], text[]); Type: FUNCTION; Schema: realtime; Owner: -
--

CREATE FUNCTION realtime.authorize(role_name text, topic_name text, claims text, sub text, headers text, read_extensions text[], write_extensions text[], OUT read_allowed boolean[], OUT write_allowed boolean[]) RETURNS record
    LANGUAGE plpgsql
    AS $$
declare
  probe_ids uuid[];
  probe_inserted_at timestamp := now() at time zone 'utc';
  visible_ids uuid[];
  ext text;
  allowed boolean;
begin
  -- The probe inserts are rolled back, but they still give the transaction an xid, so it ends
  -- in a commit. Nothing durable was written, so skip waiting on the WAL flush and sync standbys.
  -- Set outside the block below, whose rollback would undo it.
  perform set_config('synchronous_commit', 'off', true);

  -- The RAISE at the end of this block rolls back everything in it.
  begin
    probe_ids := array(select gen_random_uuid() from unnest(read_extensions));

    insert into realtime.messages (id, topic, extension, inserted_at, updated_at)
    select p.id, topic_name, p.extension, probe_inserted_at, probe_inserted_at
    from unnest(probe_ids, read_extensions) as p(id, extension);

    perform set_config('role', role_name, true),
            set_config('realtime.topic', topic_name, true),
            set_config('request.jwt.claims', claims, true),
            set_config('request.jwt.claim.sub', sub, true),
            set_config('request.jwt.claim.role', role_name, true),
            set_config('request.headers', headers, true);

    -- One lookup for every probe, by the full primary key. Skipped without probes, so the
    -- SELECT policies are not planned for a write.
    if cardinality(probe_ids) > 0 then
      visible_ids := array(
        select m.id
        from realtime.messages m
        where m.inserted_at = probe_inserted_at
          and m.id = any(probe_ids));
    end if;

    read_allowed := array(
      select p.id = any(visible_ids)
      from unnest(probe_ids) with ordinality as p(id, n)
      order by p.n);

    write_allowed := '{}';

    foreach ext in array write_extensions loop
      begin
        insert into realtime.messages (topic, extension, inserted_at, updated_at)
        values (topic_name, ext, now() at time zone 'utc', now() at time zone 'utc');

        allowed := true;
      exception when insufficient_privilege then
        allowed := false;
      end;

      write_allowed := write_allowed || allowed;
    end loop;

    raise sqlstate 'RTA01';
  exception when sqlstate 'RTA01' then
    null;
  end;
end;
$$;


--
-- Name: broadcast_changes(text, text, text, text, text, record, record, text); Type: FUNCTION; Schema: realtime; Owner: -
--

CREATE FUNCTION realtime.broadcast_changes(topic_name text, event_name text, operation text, table_name text, table_schema text, new record, old record, level text DEFAULT 'ROW'::text) RETURNS void
    LANGUAGE plpgsql
    AS $$
DECLARE
    -- Declare a variable to hold the JSONB representation of the row
    row_data jsonb := '{}'::jsonb;
BEGIN
    IF level = 'STATEMENT' THEN
        RAISE EXCEPTION 'function can only be triggered for each row, not for each statement';
    END IF;
    -- Check the operation type and handle accordingly
    IF operation = 'INSERT' OR operation = 'UPDATE' OR operation = 'DELETE' THEN
        row_data := jsonb_build_object('old_record', OLD, 'record', NEW, 'operation', operation, 'table', table_name, 'schema', table_schema);
        PERFORM realtime.send (row_data, event_name, topic_name);
    ELSE
        RAISE EXCEPTION 'Unexpected operation type: %', operation;
    END IF;
EXCEPTION
    WHEN OTHERS THEN
        RAISE EXCEPTION 'Failed to process the row: %', SQLERRM;
END;

$$;


--
-- Name: build_prepared_statement_sql(text, regclass, realtime.wal_column[]); Type: FUNCTION; Schema: realtime; Owner: -
--

CREATE FUNCTION realtime.build_prepared_statement_sql(prepared_statement_name text, entity regclass, columns realtime.wal_column[]) RETURNS text
    LANGUAGE sql
    AS $$
      /*
      Builds a sql string that, if executed, creates a prepared statement to
      tests retrive a row from *entity* by its primary key columns.
      Example
          select realtime.build_prepared_statement_sql('public.notes', '{"id"}'::text[], '{"bigint"}'::text[])
      */
          select
      'prepare ' || prepared_statement_name || ' as
          select
              exists(
                  select
                      1
                  from
                      ' || entity || '
                  where
                      ' || string_agg(quote_ident(pkc.name) || '=' || quote_nullable(pkc.value #>> '{}') , ' and ') || '
              )'
          from
              unnest(columns) pkc
          where
              pkc.is_pkey
          group by
              entity
      $$;


--
-- Name: cast(text, regtype); Type: FUNCTION; Schema: realtime; Owner: -
--

CREATE FUNCTION realtime."cast"(val text, type_ regtype) RETURNS jsonb
    LANGUAGE plpgsql IMMUTABLE
    AS $$
declare
  res jsonb;
begin
  if type_::text = 'bytea' then
    return to_jsonb(val);
  end if;
  execute format('select to_jsonb(%L::'|| pg_catalog.format_type(type_, -1) || ')', val) into res;
  return res;
end
$$;


--
-- Name: check_equality_op(realtime.equality_op, regtype, text, text); Type: FUNCTION; Schema: realtime; Owner: -
--

CREATE FUNCTION realtime.check_equality_op(op realtime.equality_op, type_ regtype, val_1 text, val_2 text) RETURNS boolean
    LANGUAGE plpgsql IMMUTABLE
    AS $$
/*
Casts *val_1* and *val_2* as type *type_* and check the *op* condition for truthiness
*/
declare
    type_name text = pg_catalog.format_type(type_, -1);
    op_symbol text = (
        case
            when op = 'eq' then '='
            when op = 'neq' then '!='
            when op = 'lt' then '<'
            when op = 'lte' then '<='
            when op = 'gt' then '>'
            when op = 'gte' then '>='
            when op = 'in' then '= any'
            else 'UNKNOWN OP'
        end
    );
    res boolean;
begin
    execute format(
        'select %L::'|| type_name || ' ' || op_symbol
        || ' ( %L::'
        || (
            case
                when op = 'in' then type_name || '[]'
                else type_name end
        )
        || ')', val_1, val_2) into res;
    return res;
end;
$$;


--
-- Name: check_equality_op(realtime.equality_op, regtype, text, text, boolean); Type: FUNCTION; Schema: realtime; Owner: -
--

CREATE FUNCTION realtime.check_equality_op(op realtime.equality_op, type_ regtype, val_1 text, val_2 text, negate boolean) RETURNS boolean
    LANGUAGE plpgsql STABLE
    AS $$
declare
    type_name text = pg_catalog.format_type(type_, -1);
    op_symbol text;
    res boolean;
begin
    -- IS DISTINCT FROM / IS NOT DISTINCT FROM: infix, both sides typed literals
    if op = 'isdistinct' then
        execute format(
            'select %L::%s %s %L::%s',
            val_1,
            type_name,
            case when negate then 'IS NOT DISTINCT FROM' else 'IS DISTINCT FROM' end,
            val_2,
            type_name
        ) into res;
        return res;
    end if;

    -- IS requires a keyword RHS (NULL, TRUE, FALSE, UNKNOWN), not a typed literal
    if op = 'is' then
        if val_2 not in ('null', 'true', 'false', 'unknown') then
            raise exception 'invalid value for is filter: must be null, true, false, or unknown';
        end if;
        execute format(
            'select %L::%s %s %s',
            val_1,
            type_name,
            case when negate then 'IS NOT' else 'IS' end,
            upper(val_2)
        ) into res;
        return res;
    end if;

    op_symbol = case
        when op = 'eq'    then '='
        when op = 'neq'   then '!='
        when op = 'lt'    then '<'
        when op = 'lte'   then '<='
        when op = 'gt'    then '>'
        when op = 'gte'   then '>='
        when op = 'in'    then '= any'
        when op = 'like'   then 'LIKE'
        when op = 'ilike'  then 'ILIKE'
        when op = 'match'  then '~'
        when op = 'imatch' then '~*'
        else null
    end;

    if op_symbol is null then
        raise exception 'unsupported equality operator: %', op::text;
    end if;

    execute format(
        'select %L::%s %s (%L::%s)',
        val_1,
        type_name,
        op_symbol,
        val_2,
        case when op = 'in' then type_name || '[]' else type_name end
    ) into res;

    return case when negate then not res else res end;
end;
$$;


--
-- Name: filters_hash(realtime.user_defined_filter[]); Type: FUNCTION; Schema: realtime; Owner: -
--

CREATE FUNCTION realtime.filters_hash(filters realtime.user_defined_filter[]) RETURNS bytea
    LANGUAGE sql IMMUTABLE STRICT PARALLEL SAFE
    AS $$
  select pg_catalog.int8send(pg_catalog.hash_array_extended(filters, 0))
      || pg_catalog.int8send(pg_catalog.hash_array_extended(filters, 1))
$$;


--
-- Name: is_visible_through_filters(realtime.wal_column[], realtime.user_defined_filter[]); Type: FUNCTION; Schema: realtime; Owner: -
--

CREATE FUNCTION realtime.is_visible_through_filters(columns realtime.wal_column[], filters realtime.user_defined_filter[]) RETURNS boolean
    LANGUAGE sql STABLE
    AS $$
    select
        filters is null
        or array_length(filters, 1) is null
        or coalesce(
            count(col.name) = count(1)
            and sum(
                realtime.check_equality_op(
                    op:=f.op,
                    type_:=coalesce(col.type_oid::regtype, col.type_name::regtype),
                    val_1:=col.value #>> '{}',
                    val_2:=f.value,
                    negate:=coalesce(f.negate, false)
                )::int
            ) filter (where col.name is not null) = count(col.name),
            false
        )
    from
        unnest(filters) f
        left join unnest(columns) col
            on f.column_name = col.name;
$$;


--
-- Name: list_changes(name, name, integer, integer); Type: FUNCTION; Schema: realtime; Owner: -
--

CREATE FUNCTION realtime.list_changes(publication name, slot_name name, max_changes integer, max_record_bytes integer) RETURNS TABLE(wal jsonb, is_rls_enabled boolean, subscription_ids uuid[], errors text[], slot_changes_count bigint)
    LANGUAGE sql
    SET log_min_messages TO 'fatal'
    AS $$
  WITH pub AS (
    SELECT
      concat_ws(
        ',',
        CASE WHEN bool_or(pubinsert) THEN 'insert' ELSE NULL END,
        CASE WHEN bool_or(pubupdate) THEN 'update' ELSE NULL END,
        CASE WHEN bool_or(pubdelete) THEN 'delete' ELSE NULL END
      ) AS w2j_actions,
      coalesce(
        string_agg(
          realtime.wal2json_escape_identifier(schemaname::text)
          || '.'
          || realtime.wal2json_escape_identifier(tablename::text),
          ','
        ) filter (WHERE ppt.tablename IS NOT NULL),
        ''
      ) AS w2j_add_tables
    FROM pg_publication pp
    LEFT JOIN pg_publication_tables ppt ON pp.pubname = ppt.pubname
    WHERE pp.pubname = publication
    GROUP BY pp.pubname
    LIMIT 1
  ),
  -- MATERIALIZED ensures pg_logical_slot_get_changes is called exactly once
  w2j AS MATERIALIZED (
    SELECT x.*, pub.w2j_add_tables
    FROM pub,
         pg_logical_slot_get_changes(
           slot_name, null, max_changes,
           'include-pk', 'true',
           'include-transaction', 'false',
           'include-timestamp', 'true',
           'include-type-oids', 'true',
           'format-version', '2',
           'actions', pub.w2j_actions,
           'add-tables', pub.w2j_add_tables
         ) x
  ),
  slot_count AS (
    SELECT count(*)::bigint AS cnt
    FROM w2j
    WHERE w2j.w2j_add_tables <> ''
  ),
  rls_filtered AS (
    SELECT xyz.wal, xyz.is_rls_enabled, xyz.subscription_ids, xyz.errors
    FROM w2j,
         realtime.apply_rls(
           wal := w2j.data::jsonb,
           max_record_bytes := max_record_bytes
         ) xyz(wal, is_rls_enabled, subscription_ids, errors)
    WHERE w2j.w2j_add_tables <> ''
      AND xyz.subscription_ids[1] IS NOT NULL
  )
  SELECT rf.wal, rf.is_rls_enabled, rf.subscription_ids, rf.errors, sc.cnt
  FROM rls_filtered rf, slot_count sc

  UNION ALL

  SELECT null, null, null, null, sc.cnt
  FROM slot_count sc
  WHERE NOT EXISTS (SELECT 1 FROM rls_filtered)
$$;


--
-- Name: list_changes_sync(name, name, integer, integer); Type: FUNCTION; Schema: realtime; Owner: -
--

CREATE FUNCTION realtime.list_changes_sync(publication name, slot_name name, max_changes integer, max_record_bytes integer) RETURNS TABLE(wal jsonb, is_rls_enabled boolean, subscription_ids uuid[], errors text[], slot_changes_count bigint)
    LANGUAGE sql
    SET log_min_messages TO 'fatal'
    AS $$
  WITH pub AS (
    SELECT
      concat_ws(
        ',',
        CASE WHEN bool_or(pubinsert) THEN 'insert' ELSE NULL END,
        CASE WHEN bool_or(pubupdate) THEN 'update' ELSE NULL END,
        CASE WHEN bool_or(pubdelete) THEN 'delete' ELSE NULL END
      ) AS w2j_actions,
      coalesce(
        string_agg(
          realtime.wal2json_escape_identifier(schemaname::text)
          || '.'
          || realtime.wal2json_escape_identifier(tablename::text),
          ','
        ) filter (WHERE ppt.tablename IS NOT NULL),
        ''
      ) AS w2j_add_tables
    FROM pg_publication pp
    LEFT JOIN pg_publication_tables ppt ON pp.pubname = ppt.pubname
    WHERE pp.pubname = publication
    GROUP BY pp.pubname
    LIMIT 1
  ),
  -- MATERIALIZED ensures the slot is read exactly once.
  consumed AS MATERIALIZED (
    SELECT x.*, pub.w2j_add_tables
    FROM pub,
         realtime.settled_changes(
           slot_name, max_changes,
           'include-pk', 'true',
           'include-transaction', 'false',
           'include-timestamp', 'true',
           'include-type-oids', 'true',
           'format-version', '2',
           'actions', pub.w2j_actions,
           'add-tables', pub.w2j_add_tables
         ) x
  ),
  slot_count AS (
    SELECT count(*)::bigint AS cnt
    FROM consumed
    WHERE consumed.w2j_add_tables <> ''
  ),
  rls_filtered AS (
    SELECT xyz.wal, xyz.is_rls_enabled, xyz.subscription_ids, xyz.errors
    FROM consumed,
         realtime.apply_rls(
           wal := consumed.data::jsonb,
           max_record_bytes := max_record_bytes
         ) xyz(wal, is_rls_enabled, subscription_ids, errors)
    WHERE consumed.w2j_add_tables <> ''
      AND xyz.subscription_ids[1] IS NOT NULL
  )
  SELECT rf.wal, rf.is_rls_enabled, rf.subscription_ids, rf.errors, sc.cnt
  FROM rls_filtered rf, slot_count sc

  UNION ALL

  SELECT null, null, null, null, sc.cnt
  FROM slot_count sc
  WHERE NOT EXISTS (SELECT 1 FROM rls_filtered)
$$;


--
-- Name: quote_wal2json(regclass); Type: FUNCTION; Schema: realtime; Owner: -
--

CREATE FUNCTION realtime.quote_wal2json(entity regclass) RETURNS text
    LANGUAGE sql IMMUTABLE STRICT
    AS $$
  SELECT
    realtime.wal2json_escape_identifier(nsp.nspname::text)
    || '.'
    || realtime.wal2json_escape_identifier(pc.relname::text)
  FROM pg_class pc
  JOIN pg_namespace nsp ON pc.relnamespace = nsp.oid
  WHERE pc.oid = entity
$$;


--
-- Name: send(jsonb, text, text, boolean); Type: FUNCTION; Schema: realtime; Owner: -
--

CREATE FUNCTION realtime.send(payload jsonb, event text, topic text, private boolean DEFAULT true) RETURNS void
    LANGUAGE plpgsql
    AS $$
DECLARE
  generated_id uuid;
  final_payload jsonb;
BEGIN
  BEGIN
    generated_id := gen_random_uuid();

    -- Add the generated UUID as 'id' to object payloads that don't have one
    IF jsonb_typeof(payload) <> 'object' OR payload ? 'id' THEN
      final_payload := payload;
    ELSE
      final_payload := jsonb_set(payload, '{id}', to_jsonb(generated_id));
    END IF;

    -- Set the topic configuration
    EXECUTE format('SET LOCAL realtime.topic TO %L', topic);

    INSERT INTO realtime.messages (id, payload, event, topic, private, extension)
    VALUES (generated_id, final_payload, event, topic, private, 'broadcast');
  EXCEPTION
    WHEN OTHERS THEN
      RAISE WARNING 'WarnSendingBroadcastMessage: %', SQLERRM;
  END;
END;
$$;


--
-- Name: send_binary(bytea, text, text, boolean); Type: FUNCTION; Schema: realtime; Owner: -
--

CREATE FUNCTION realtime.send_binary(payload bytea, event text, topic text, private boolean DEFAULT true) RETURNS void
    LANGUAGE plpgsql
    AS $$
DECLARE
  generated_id uuid;
BEGIN
  BEGIN
    generated_id := gen_random_uuid();

    EXECUTE format('SET LOCAL realtime.topic TO %L', topic);

    INSERT INTO realtime.messages (id, binary_payload, event, topic, private, extension)
    VALUES (generated_id, payload, event, topic, private, 'broadcast');
  EXCEPTION
    WHEN OTHERS THEN
      RAISE WARNING 'WarnSendingBroadcastMessage: %', SQLERRM;
  END;
END;
$$;


--
-- Name: settled_changes(name, integer, text[]); Type: FUNCTION; Schema: realtime; Owner: -
--

CREATE FUNCTION realtime.settled_changes(slot_name name, max_changes integer, VARIADIC opts text[]) RETURNS TABLE(lsn pg_lsn, xid xid, data text)
    LANGUAGE plpgsql
    AS $$
declare
  upto pg_lsn;
  total bigint;
  xids xid[];
  starts bigint[];
  snapshot pg_snapshot;
  running_xids xid[];
  xmax_age int;
  cut bigint;
begin
  -- Each statement in a volatile function takes its own snapshot, which is what lets the
  -- check below see a writer that was still in flight when the peek ran. Under REPEATABLE
  -- READ the snapshot never advances, so a deferred change would never be released.
  if current_setting('transaction_isolation') <> 'read committed' then
    raise exception 'realtime.settled_changes requires READ COMMITTED';
  end if;

  -- The peek and the read below cover the same WAL, so the read cannot reach a commit the
  -- check never saw.
  upto := pg_current_wal_flush_lsn();

  -- One entry per transaction, in commit order: its xid and the position of its first
  -- change. The peek uses the caller's own options, so max_changes counts exactly what the
  -- read counts. A non-transactional logical message is emitted as soon as it is decoded,
  -- tagged with the xid of whatever transaction wrote it, so it does not mark where that
  -- transaction starts.
  select coalesce(sum(g.n), 0),
         array_agg(g.x order by g.first) filter (where g.first is not null),
         array_agg(g.first order by g.first) filter (where g.first is not null)
    into total, xids, starts
    from (
      select p.xid as x, count(*) as n,
             min(p.ord) filter (where not case
               when starts_with(p.data, '{"action":"M"') then (p.data::jsonb->>'transactional')::boolean is false
               else false
             end) as first
      from pg_logical_slot_peek_changes(slot_name, upto, max_changes, variadic opts)
           with ordinality as p(lsn, xid, data, ord)
      group by p.xid
    ) g;

  -- Nothing for the caller, but the slot still has to move past what the peek covered.
  if total = 0 then
    perform pg_replication_slot_advance(slot_name, upto);
    return;
  end if;

  if xids is not null then
    -- Taken after the peek is materialized, so a writer that was still in flight during
    -- decoding is guaranteed to show up here.
    snapshot := pg_current_snapshot();

    -- A commit record reaches the WAL before the writer leaves the proc array, so a change
    -- can be decoded while its row is invisible. apply_rls would resolve a policy against a
    -- row it cannot see and authorize it for nobody, while the read consumed it regardless.
    --
    -- xip lists transactions running when the snapshot was taken. It does not cover a writer
    -- whose xid sits at or beyond xmax, which never appears there, so the horizon is checked
    -- too. age() counts backwards from the current xid and so compares correctly across
    -- wraparound.
    select coalesce(array_agg(running.x::xid), array[]::xid[])
      into running_xids
      from pg_snapshot_xip(snapshot) running(x);
    xmax_age := age(pg_snapshot_xmax(snapshot)::xid);

    select min(u.s) into cut
      from unnest(xids, starts) as u(x, s)
      where u.x = any(running_xids) or age(u.x) <= xmax_age;
  end if;

  -- The read stops right after the commit that brings its count to upto_nchanges, so the
  -- count of changes in front of the first unsettled transaction stops it just before that
  -- transaction.
  if cut is null then
    return query
      select p.* from pg_logical_slot_get_changes(slot_name, upto, max_changes, variadic opts) p;
  elsif cut > 1 then
    return query
      select p.* from pg_logical_slot_get_changes(slot_name, upto, (cut - 1)::int, variadic opts) p;
  end if;
end;
$$;


--
-- Name: subscription_check_filters(); Type: FUNCTION; Schema: realtime; Owner: -
--

CREATE FUNCTION realtime.subscription_check_filters() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
declare
    col_names text[] = coalesce(
            array_agg(a.attname order by a.attnum),
            '{}'::text[]
        )
        from
            pg_catalog.pg_attribute a
        where
            a.attrelid = new.entity
            and a.attnum > 0
            and not a.attisdropped
            and pg_catalog.has_column_privilege(
                (new.claims ->> 'role'),
                a.attrelid,
                a.attnum,
                'SELECT'
            );
    filter realtime.user_defined_filter;
    col_type regtype;
    in_val jsonb;
    selected_col text;
begin
    for filter in select * from unnest(new.filters) loop
        if not filter.column_name = any(col_names) then
            raise exception 'invalid column for filter %', filter.column_name;
        end if;

        col_type = (
            select atttypid::regtype
            from pg_catalog.pg_attribute
            where attrelid = new.entity
                  and attname = filter.column_name
        );
        if col_type is null then
            raise exception 'failed to lookup type for column %', filter.column_name;
        end if;

        if filter.op = 'in'::realtime.equality_op then
            in_val = realtime.cast(filter.value, (col_type::text || '[]')::regtype);
            if coalesce(jsonb_array_length(in_val), 0) > 100 then
                raise exception 'too many values for `in` filter. Maximum 100';
            end if;
        elsif filter.op = 'is'::realtime.equality_op then
            -- `is` requires a keyword RHS rather than a typed literal
            if filter.value not in ('null', 'true', 'false', 'unknown') then
                raise exception 'invalid value for is filter: must be null, true, false, or unknown';
            end if;
            -- IS NULL works for any type, but IS TRUE/FALSE/UNKNOWN require a boolean
            -- operand. Reject the non-null keywords on non-boolean columns here so they
            -- don't abort apply_rls at WAL time.
            if filter.value <> 'null' and col_type <> 'boolean'::regtype then
                raise exception 'is % filter requires a boolean column, got %', filter.value, col_type::text;
            end if;
        elsif filter.op in ('like'::realtime.equality_op, 'ilike'::realtime.equality_op) then
            -- like/ilike apply the text pattern operator (~~); reject column types that
            -- have no such operator instead of failing at WAL time
            if not exists (
                select 1 from pg_catalog.pg_operator
                where oprname = '~~' and oprleft = col_type
            ) then
                raise exception 'operator % requires a text-compatible column type, got %', filter.op::text, col_type::text;
            end if;
        elsif filter.op in ('match'::realtime.equality_op, 'imatch'::realtime.equality_op) then
            -- match/imatch apply the regex operators ~ / ~*; reject column types that have
            -- no such operator (e.g. integer) instead of failing at WAL time, mirroring the
            -- like/ilike guard above.
            if not exists (
                select 1 from pg_catalog.pg_operator
                where oprname = case when filter.op = 'imatch'::realtime.equality_op then '~*' else '~' end
                  and oprleft = col_type
                  and oprright = col_type
                  and oprresult = 'boolean'::regtype
            ) then
                raise exception 'operator % requires a text-compatible column type, got %', filter.op::text, col_type::text;
            end if;
            -- validate the regex eagerly so a bad pattern is rejected here, not inside
            -- apply_rls where it would abort the WAL stream for the entity
            begin
                perform '' ~ filter.value;
            exception when others then
                raise exception 'invalid regular expression for % filter: %', filter.op::text, sqlerrm;
            end;
        else
            -- eq/neq/lt/lte/gt/gte: value must be coercable to the type
            perform realtime.cast(filter.value, col_type);
        end if;
    end loop;

    if new.selected_columns is not null then
        for selected_col in select * from unnest(new.selected_columns) loop
            if not selected_col = any(col_names) then
                raise exception 'invalid column for select %', selected_col;
            end if;
        end loop;
    end if;

    -- Apply consistent order to filters so the unique constraint can't be tricked by a
    -- different filter order. negate is part of the sort key.
    new.filters = coalesce(
        array_agg(f order by f.column_name, f.op, f.value, f.negate),
        '{}'
    ) from unnest(new.filters) f;

    -- Normalize selected_columns order so ARRAY['a','b'] and ARRAY['b','a'] are treated
    -- as the same subscription group in apply_rls. Preserve an empty array as '{}'
    -- ("primary keys only") so it stays distinct from NULL ("all columns"); array_agg
    -- over an empty set would otherwise collapse '{}' back to NULL.
    if new.selected_columns is not null then
        new.selected_columns = coalesce(
            (
                select array_agg(c order by c)
                from unnest(new.selected_columns) c
            ),
            '{}'::text[]
        );
    end if;

    return new;
end;
$$;


--
-- Name: to_regrole(text); Type: FUNCTION; Schema: realtime; Owner: -
--

CREATE FUNCTION realtime.to_regrole(role_name text) RETURNS regrole
    LANGUAGE sql IMMUTABLE
    AS $$ select role_name::regrole $$;


--
-- Name: topic(); Type: FUNCTION; Schema: realtime; Owner: -
--

CREATE FUNCTION realtime.topic() RETURNS text
    LANGUAGE sql STABLE
    AS $$
select nullif(current_setting('realtime.topic', true), '')::text;
$$;


--
-- Name: wal2json_escape_identifier(text); Type: FUNCTION; Schema: realtime; Owner: -
--

CREATE FUNCTION realtime.wal2json_escape_identifier(name text) RETURNS text
    LANGUAGE sql IMMUTABLE STRICT
    AS $$
  -- Prefix `\`, `,`, `.`, and any whitespace with `\`
  SELECT regexp_replace(name, '([\\,.[:space:]])', '\\\1', 'g')
$$;


--
-- Name: allow_any_operation(text[]); Type: FUNCTION; Schema: storage; Owner: -
--

CREATE FUNCTION storage.allow_any_operation(expected_operations text[]) RETURNS boolean
    LANGUAGE sql STABLE
    AS $$
  WITH current_operation AS (
    SELECT storage.operation() AS raw_operation
  ),
  normalized AS (
    SELECT CASE
      WHEN raw_operation LIKE 'storage.%' THEN substr(raw_operation, 9)
      ELSE raw_operation
    END AS current_operation
    FROM current_operation
  )
  SELECT EXISTS (
    SELECT 1
    FROM normalized n
    CROSS JOIN LATERAL unnest(expected_operations) AS expected_operation
    WHERE expected_operation IS NOT NULL
      AND expected_operation <> ''
      AND n.current_operation = CASE
        WHEN expected_operation LIKE 'storage.%' THEN substr(expected_operation, 9)
        ELSE expected_operation
      END
  );
$$;


--
-- Name: allow_only_operation(text); Type: FUNCTION; Schema: storage; Owner: -
--

CREATE FUNCTION storage.allow_only_operation(expected_operation text) RETURNS boolean
    LANGUAGE sql STABLE
    AS $$
  WITH current_operation AS (
    SELECT storage.operation() AS raw_operation
  ),
  normalized AS (
    SELECT
      CASE
        WHEN raw_operation LIKE 'storage.%' THEN substr(raw_operation, 9)
        ELSE raw_operation
      END AS current_operation,
      CASE
        WHEN expected_operation LIKE 'storage.%' THEN substr(expected_operation, 9)
        ELSE expected_operation
      END AS requested_operation
    FROM current_operation
  )
  SELECT CASE
    WHEN requested_operation IS NULL OR requested_operation = '' THEN FALSE
    ELSE COALESCE(current_operation = requested_operation, FALSE)
  END
  FROM normalized;
$$;


--
-- Name: can_insert_object(text, text, uuid, jsonb); Type: FUNCTION; Schema: storage; Owner: -
--

CREATE FUNCTION storage.can_insert_object(bucketid text, name text, owner uuid, metadata jsonb) RETURNS void
    LANGUAGE plpgsql
    AS $$
BEGIN
  INSERT INTO "storage"."objects" ("bucket_id", "name", "owner", "metadata") VALUES (bucketid, name, owner, metadata);
  -- hack to rollback the successful insert
  RAISE sqlstate 'PT200' using
  message = 'ROLLBACK',
  detail = 'rollback successful insert';
END
$$;


--
-- Name: delete_lifecycle_objects(uuid[]); Type: FUNCTION; Schema: storage; Owner: -
--

CREATE FUNCTION storage.delete_lifecycle_objects(object_ids uuid[]) RETURNS TABLE(id uuid, is_delete_marker boolean, metadata jsonb)
    LANGUAGE plpgsql
    AS $$
DECLARE
    object_id uuid;
    deleted_row storage.objects%ROWTYPE;
    deleted_ids uuid[];
    deleted_markers boolean[];
    deleted_metadata jsonb[];
    bulk_deleted boolean := false;
BEGIN
    -- Surface pre-existing deferred violations instead of treating them as blocked rows.
    SET CONSTRAINTS ALL IMMEDIATE;
    PERFORM set_config('storage.allow_delete_query', 'true', true);

    -- One subxact keeps the subxid cache from overflowing; rows return only once it commits.
    BEGIN
        WITH deleted AS (
            DELETE FROM storage.objects AS object_row
              WHERE object_row.id = ANY(object_ids) AND object_row.archived_at IS NOT NULL
              RETURNING object_row.id, object_row.is_delete_marker, object_row.metadata
        )
        SELECT array_agg(deleted.id), array_agg(deleted.is_delete_marker), array_agg(deleted.metadata)
          INTO deleted_ids, deleted_markers, deleted_metadata
          FROM deleted;
        bulk_deleted := true;
    EXCEPTION
        WHEN OTHERS THEN
            -- User triggers may use insufficient_privilege to block a row.
            IF SQLSTATE <> '42501' AND left(SQLSTATE, 2) IN ('08', '40', '42', '53', '55', '57', '58', 'XX') THEN
                RAISE;
            END IF;
    END;
    IF bulk_deleted THEN
        RETURN QUERY SELECT * FROM unnest(deleted_ids, deleted_markers, deleted_metadata);
        RETURN;
    END IF;

    FOREACH object_id IN ARRAY object_ids LOOP
        BEGIN
            DELETE FROM storage.objects AS object_row
              WHERE object_row.id = object_id AND object_row.archived_at IS NOT NULL
              RETURNING object_row.* INTO deleted_row;
            IF FOUND THEN
                id := deleted_row.id;
                is_delete_marker := deleted_row.is_delete_marker;
                metadata := deleted_row.metadata;
                RETURN NEXT;
            END IF;
        EXCEPTION
            WHEN OTHERS THEN
                IF SQLSTATE <> '42501' AND left(SQLSTATE, 2) IN ('08', '40', '42', '53', '55', '57', '58', 'XX') THEN
                    RAISE;
                END IF;
        END;
    END LOOP;
END;
$$;


--
-- Name: enforce_bucket_lifecycle_service_role(); Type: FUNCTION; Schema: storage; Owner: -
--

CREATE FUNCTION storage.enforce_bucket_lifecycle_service_role() RETURNS trigger
    LANGUAGE plpgsql
    SET search_path TO 'pg_catalog'
    AS $$
BEGIN
  IF current_user::text IS DISTINCT FROM TG_ARGV[0] THEN
    -- Keep this check AFTER caller RLS accepts the proposed row. The API
    -- recognizes this exact signal after rolling back its permission probe.
    RAISE EXCEPTION 'bucket control columns may only be changed by the configured storage service role'
      USING ERRCODE = 'PST01',
            SCHEMA = TG_TABLE_SCHEMA,
            TABLE = TG_TABLE_NAME,
            CONSTRAINT = TG_NAME;
  END IF;

  RETURN NULL;
END;
$$;


--
-- Name: enforce_bucket_name_length(); Type: FUNCTION; Schema: storage; Owner: -
--

CREATE FUNCTION storage.enforce_bucket_name_length() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
begin
    if length(new.name) > 100 then
        raise exception 'bucket name "%" is too long (% characters). Max is 100.', new.name, length(new.name);
    end if;
    return new;
end;
$$;


--
-- Name: enforce_versioning_status_transition(); Type: FUNCTION; Schema: storage; Owner: -
--

CREATE FUNCTION storage.enforce_versioning_status_transition() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
BEGIN
    IF NEW.versioning_status = OLD.versioning_status THEN
        RETURN NEW;
    END IF;

    IF NEW.versioning_status = 'DISABLED' OR
       (OLD.versioning_status = 'DISABLED' AND NEW.versioning_status = 'SUSPENDED') THEN
        RAISE EXCEPTION 'Cannot transition bucket versioning status from % to %',
            OLD.versioning_status, NEW.versioning_status;
    END IF;

    RETURN NEW;
END;
$$;


--
-- Name: extension(text); Type: FUNCTION; Schema: storage; Owner: -
--

CREATE FUNCTION storage.extension(name text) RETURNS text
    LANGUAGE sql IMMUTABLE PARALLEL SAFE
    AS $$
    SELECT reverse(split_part(reverse((string_to_array(name, '/'))[array_length(string_to_array(name, '/'), 1)]), '.', 1))
$$;


--
-- Name: filename(text); Type: FUNCTION; Schema: storage; Owner: -
--

CREATE FUNCTION storage.filename(name text) RETURNS text
    LANGUAGE sql IMMUTABLE PARALLEL SAFE
    AS $$
    SELECT (string_to_array(name, '/'))[array_length(string_to_array(name, '/'), 1)]
$$;


--
-- Name: foldername(text); Type: FUNCTION; Schema: storage; Owner: -
--

CREATE FUNCTION storage.foldername(name text) RETURNS text[]
    LANGUAGE sql IMMUTABLE PARALLEL SAFE
    AS $$
    SELECT (string_to_array(name, '/'))[1 : array_length(string_to_array(name, '/'), 1) - 1]
$$;


--
-- Name: get_common_prefix(text, text, text); Type: FUNCTION; Schema: storage; Owner: -
--

CREATE FUNCTION storage.get_common_prefix(p_key text, p_prefix text, p_delimiter text) RETURNS text
    LANGUAGE sql IMMUTABLE
    AS $$
SELECT CASE
    WHEN p_delimiter <> ''
         AND position(p_delimiter IN substring(p_key FROM length(p_prefix) + 1)) > 0
    THEN left(
        p_key,
        length(p_prefix)
            + position(p_delimiter IN substring(p_key FROM length(p_prefix) + 1))
            + length(p_delimiter) - 1
    )
    ELSE NULL
END;
$$;


--
-- Name: get_size_by_bucket(text, text); Type: FUNCTION; Schema: storage; Owner: -
--

CREATE FUNCTION storage.get_size_by_bucket(noncurrent_versions text DEFAULT 'include'::text, delete_markers text DEFAULT 'include'::text) RETURNS TABLE(size bigint, bucket_id text)
    LANGUAGE plpgsql STABLE
    AS $$
BEGIN
    -- COALESCE first: NULL NOT IN (...) evaluates to NULL (not TRUE), so a
    -- bare NOT IN check silently leaves an explicit NULL argument unreset.
    noncurrent_versions := COALESCE(noncurrent_versions, 'include');
    delete_markers := COALESCE(delete_markers, 'include');
    IF noncurrent_versions NOT IN ('exclude', 'only', 'include') THEN
        noncurrent_versions := 'include';
    END IF;
    IF delete_markers NOT IN ('exclude', 'only', 'include') THEN
        delete_markers := 'include';
    END IF;

    return query
        select sum((metadata->>'size')::bigint)::bigint as size, obj.bucket_id
        from "storage".objects as obj
        where (noncurrent_versions != 'exclude' OR obj.archived_at IS NULL)
          and (noncurrent_versions != 'only' OR obj.archived_at IS NOT NULL)
          and (delete_markers != 'exclude' OR NOT obj.is_delete_marker)
          and (delete_markers != 'only' OR obj.is_delete_marker)
        group by obj.bucket_id;
END
$$;


--
-- Name: list_multipart_uploads_with_delimiter(text, text, text, integer, text, text, text); Type: FUNCTION; Schema: storage; Owner: -
--

CREATE FUNCTION storage.list_multipart_uploads_with_delimiter(bucket_id text, prefix_param text, delimiter_param text, max_keys integer DEFAULT 100, next_key_token text DEFAULT ''::text, next_upload_token text DEFAULT ''::text, raw_prefix_param text DEFAULT NULL::text) RETURNS TABLE(key text, id text, created_at timestamp with time zone)
    LANGUAGE sql STABLE
    AS $_$
WITH candidates AS (
    SELECT
        upload.key AS object_key,
        CASE
            WHEN position($3 IN substring(upload.key FROM length(coalesce($7, $2)) + 1)) > 0
            THEN left(
                upload.key,
                length(coalesce($7, $2))
                    + position($3 IN substring(upload.key FROM length(coalesce($7, $2)) + 1))
                    + length($3) - 1
            )
            ELSE upload.key
        END AS result_key,
        upload.id,
        upload.created_at,
        position($3 IN substring(upload.key FROM length(coalesce($7, $2)) + 1)) > 0 AS is_common_prefix
    FROM storage.s3_multipart_uploads AS upload
    WHERE upload.bucket_id = $1
      AND upload.key COLLATE "C" LIKE $2 || '%'
), filtered AS (
    SELECT candidate.*
    FROM candidates AS candidate
    WHERE $5 = ''
       OR candidate.result_key COLLATE "C" > $5
       OR (
           candidate.result_key COLLATE "C" = $5
           AND NOT candidate.is_common_prefix
           AND $6 <> ''
           -- A completed or aborted marker repeats the remaining same-key uploads.
           AND COALESCE(
               (candidate.created_at, candidate.id COLLATE "C") > (
                   SELECT marker.created_at, marker.id COLLATE "C"
                   FROM storage.s3_multipart_uploads AS marker
                   WHERE marker.bucket_id = $1
                     AND marker.key COLLATE "C" = $5
                     AND marker.id = $6
               ),
               TRUE
           )
       )
), ranked AS (
    SELECT
        filtered.*,
        row_number() OVER (
            PARTITION BY filtered.result_key COLLATE "C"
            ORDER BY filtered.created_at, filtered.id COLLATE "C"
        ) AS prefix_rank
    FROM filtered
)
SELECT ranked.result_key, ranked.id, ranked.created_at
FROM ranked
WHERE NOT ranked.is_common_prefix OR ranked.prefix_rank = 1
ORDER BY ranked.result_key COLLATE "C", ranked.created_at, ranked.id COLLATE "C"
LIMIT $4;
$_$;


--
-- Name: list_objects_with_delimiter(text, text, text, integer, text, text, text, text, text, timestamp with time zone, text); Type: FUNCTION; Schema: storage; Owner: -
--

CREATE FUNCTION storage.list_objects_with_delimiter(_bucket_id text, prefix_param text, delimiter_param text, max_keys integer DEFAULT 100, start_after text DEFAULT ''::text, next_token text DEFAULT ''::text, sort_order text DEFAULT 'asc'::text, noncurrent_versions text DEFAULT 'exclude'::text, delete_markers text DEFAULT 'exclude'::text, next_token_archived_at timestamp with time zone DEFAULT NULL::timestamp with time zone, next_token_version text DEFAULT ''::text) RETURNS TABLE(name text, id uuid, metadata jsonb, updated_at timestamp with time zone, created_at timestamp with time zone, last_accessed_at timestamp with time zone, version text, archived_at timestamp with time zone, is_delete_marker boolean, is_versioned boolean)
    LANGUAGE plpgsql STABLE
    AS $_$
DECLARE
    v_peek_name TEXT;
    v_current RECORD;
    v_common_prefix TEXT;

    -- Configuration
    v_is_asc BOOLEAN;
    v_prefix TEXT;
    v_start TEXT;
    v_start_relative TEXT;
    v_upper_bound TEXT;
    v_file_batch_size INT;
    v_version_filter TEXT;

    -- true when noncurrent_versions can return >1 row per name; keeps them
    -- ordered most-recent-first and lets pagination resume mid-key
    v_multi_row BOOLEAN;
    v_name_order TEXT;
    v_exact_range_predicate TEXT;
    v_strict_range_predicate TEXT;
    v_inclusive_range_predicate TEXT;

    -- Seek state for the current name. archived_at is normalized to JavaScript's
    -- millisecond precision and version breaks ties within the same millisecond.
    -- Current rows use 'infinity'; NULL means no tiebreak has been established.
    v_next_seek TEXT;
    v_next_seek_at TIMESTAMPTZ;
    v_next_seek_version TEXT;
    v_next_seek_strict BOOLEAN := false;
    v_cursor_is_folder BOOLEAN;
    v_count INT := 0;
    v_previous_seek TEXT;
    v_previous_seek_at TIMESTAMPTZ;
    v_previous_seek_version TEXT;
    v_previous_count INT;

    -- Dynamic SQL for batch query only
    v_batch_query TEXT;
    v_batch_query_strict TEXT;
    v_delete_marker_peek_query TEXT;
    v_delete_marker_peek_query_strict TEXT;

BEGIN
    -- ========================================================================
    -- INITIALIZATION
    -- ========================================================================
    v_is_asc := lower(coalesce(sort_order, 'asc')) = 'asc';
    v_prefix := coalesce(prefix_param, '');
    v_start := CASE WHEN coalesce(next_token, '') <> '' THEN next_token ELSE coalesce(start_after, '') END;
    v_file_batch_size := LEAST(GREATEST(max_keys * 2, 100), 1000);
    v_next_seek_at := NULL;
    v_next_seek_version := '';

    -- COALESCE first: NULL NOT IN (...) evaluates to NULL (not TRUE), so a
    -- bare NOT IN check silently leaves an explicit NULL argument unreset.
    noncurrent_versions := COALESCE(noncurrent_versions, 'exclude');
    delete_markers := COALESCE(delete_markers, 'exclude');
    IF noncurrent_versions NOT IN ('exclude', 'only', 'include') THEN
        noncurrent_versions := 'exclude';
    END IF;
    IF delete_markers NOT IN ('exclude', 'only', 'include') THEN
        delete_markers := 'exclude';
    END IF;

    v_multi_row := noncurrent_versions IN ('only', 'include');
    v_name_order := CASE WHEN v_is_asc THEN 'ASC' ELSE 'DESC' END;

    v_version_filter := '';
    IF noncurrent_versions = 'exclude' THEN
        v_version_filter := v_version_filter || ' AND o.archived_at IS NULL';
    ELSIF noncurrent_versions = 'only' THEN
        v_version_filter := v_version_filter || ' AND o.archived_at IS NOT NULL';
    END IF;
    IF delete_markers = 'exclude' THEN
        v_version_filter := v_version_filter || ' AND NOT o.is_delete_marker';
    ELSIF delete_markers = 'only' THEN
        v_version_filter := v_version_filter || ' AND o.is_delete_marker';
    END IF;

    -- Calculate upper bound for prefix filtering (bytewise, using COLLATE "C")
    IF v_prefix = '' THEN
        v_upper_bound := NULL;
    ELSE
        v_upper_bound := left(v_prefix, -1) || chr(ascii(right(v_prefix, 1)) + 1);
    END IF;

    -- Keep caller-provided cursors inside the requested prefix range.
    IF v_start <> '' AND v_upper_bound IS NOT NULL THEN
        IF v_is_asc THEN
            IF v_start COLLATE "C" < v_prefix COLLATE "C" THEN
                v_start := '';
            ELSIF v_start COLLATE "C" >= v_upper_bound COLLATE "C" THEN
                RETURN;
            END IF;
        ELSE
            IF v_start COLLATE "C" < v_prefix COLLATE "C" THEN
                RETURN;
            ELSIF v_start COLLATE "C" >= v_upper_bound COLLATE "C" THEN
                v_start := '';
            END IF;
        END IF;
    END IF;

    v_start_relative := substring(v_start FROM length(v_prefix) + 1);

    -- Direction affects only the indexed name range and its ordering. Cursor
    -- state transitions and within-key version ordering stay shared.
    IF v_is_asc THEN
        v_exact_range_predicate := 'TRUE';
        v_strict_range_predicate := 'o.name COLLATE "C" > $2';
        v_inclusive_range_predicate := 'o.name COLLATE "C" >= $2';
        IF v_upper_bound IS NOT NULL THEN
            v_exact_range_predicate := 'o.name COLLATE "C" < $3';
            v_strict_range_predicate := v_strict_range_predicate || ' AND o.name COLLATE "C" < $3';
            v_inclusive_range_predicate := v_inclusive_range_predicate || ' AND o.name COLLATE "C" < $3';
        END IF;
    ELSE
        v_exact_range_predicate := 'TRUE';
        v_strict_range_predicate := 'o.name COLLATE "C" < $2';
        v_inclusive_range_predicate := 'o.name COLLATE "C" < $2';
        IF v_prefix <> '' THEN
            v_exact_range_predicate := 'o.name COLLATE "C" >= $3';
            v_strict_range_predicate := v_strict_range_predicate || ' AND o.name COLLATE "C" >= $3';
            v_inclusive_range_predicate := v_inclusive_range_predicate || ' AND o.name COLLATE "C" >= $3';
        END IF;
    END IF;

    -- Build batch query (dynamic SQL - called infrequently, amortized over many rows)
    -- The multi-row order matches the externally serialized cursor exactly:
    -- archived_at at millisecond precision, then version as the final tiebreak.
    --
    -- When v_multi_row, the seek is a keyset tuple comparison ("name > $2 OR
    -- (name = $2 AND tiebreak)") - Postgres won't split that OR into indexable
    -- form (confirmed even with fully literal values), so as one WHERE clause
    -- it forces a full bucket scan filtered row-by-row. Splitting it into two
    -- independently-indexable branches (exact name match with the tiebreak
    -- filter, vs. strictly-past names) combined with UNION ALL lets each
    -- branch keep name as a real index condition; the outer ORDER BY/LIMIT
    -- re-merges them into the same page the single query used to produce.
    IF v_multi_row THEN
        v_batch_query := format(
            $sql$
            SELECT *
            FROM (
                (
                    SELECT o.name, o.id, o.updated_at, o.created_at,
                           o.last_accessed_at, o.metadata, o.version,
                           o.archived_at, o.is_delete_marker, o.is_versioned
                    FROM storage.objects o
                    WHERE o.bucket_id = $1
                      AND o.name COLLATE "C" = $2
                      AND %s
                      AND NOT $7::boolean
                      AND (
                          $5::timestamptz IS NULL
                          OR COALESCE(date_trunc('milliseconds', o.archived_at), 'infinity'::timestamptz) < $5
                          OR (
                              COALESCE(date_trunc('milliseconds', o.archived_at), 'infinity'::timestamptz) = $5
                              AND COALESCE(o.version, '') > $6
                          )
                      )
                      %s
                    ORDER BY
                        COALESCE(date_trunc('milliseconds', o.archived_at), 'infinity'::timestamptz) DESC,
                        COALESCE(o.version, '') ASC
                    LIMIT $4
                )
                UNION ALL
                (
                    SELECT o.name, o.id, o.updated_at, o.created_at,
                           o.last_accessed_at, o.metadata, o.version,
                           o.archived_at, o.is_delete_marker, o.is_versioned
                    FROM storage.objects o
                    WHERE o.bucket_id = $1
                      AND %s
                      %s
                    ORDER BY
                        o.name COLLATE "C" %s,
                        COALESCE(date_trunc('milliseconds', o.archived_at), 'infinity'::timestamptz) DESC,
                        COALESCE(o.version, '') ASC
                    LIMIT $4
                )
            ) sub
            ORDER BY
                sub.name COLLATE "C" %s,
                COALESCE(date_trunc('milliseconds', sub.archived_at), 'infinity'::timestamptz) DESC,
                COALESCE(sub.version, '') ASC
            LIMIT $4
            $sql$,
            v_exact_range_predicate,
            v_version_filter,
            v_strict_range_predicate,
            v_version_filter,
            v_name_order,
            v_name_order
        );
    ELSE
        v_batch_query := format(
            $sql$
            SELECT o.name, o.id, o.updated_at, o.created_at,
                   o.last_accessed_at, o.metadata, o.version,
                   o.archived_at, o.is_delete_marker, o.is_versioned
            FROM storage.objects o
            WHERE o.bucket_id = $1
              AND %s
              %s
            ORDER BY o.name COLLATE "C" %s, o.archived_at DESC
            LIMIT $4
            $sql$,
            v_inclusive_range_predicate,
            v_version_filter,
            v_name_order
        );

        -- Strict counterpart of the query above: used once the single-row
        -- ASC batch advance (below) has left v_next_seek pointing at the
        -- last row already emitted, so an inclusive predicate would
        -- re-match it forever. Only single-row mode ever sets strict mode,
        -- so this variant is never needed when v_multi_row.
        v_batch_query_strict := format(
            $sql$
            SELECT o.name, o.id, o.updated_at, o.created_at,
                   o.last_accessed_at, o.metadata, o.version,
                   o.archived_at, o.is_delete_marker, o.is_versioned
            FROM storage.objects o
            WHERE o.bucket_id = $1
              AND %s
              %s
            ORDER BY o.name COLLATE "C" %s, o.archived_at DESC
            LIMIT $4
            $sql$,
            v_strict_range_predicate,
            v_version_filter,
            v_name_order
        );
    END IF;

    -- The static peek predicates cannot use the partial delete-marker index
    -- once PL/pgSQL switches to a generic plan because whether
    -- is_delete_marker is required remains parameter-dependent. Reuse the
    -- already-specialized batch query with a one-row limit for this sparse
    -- filter so the plan sees a literal `o.is_delete_marker` predicate.
    IF delete_markers = 'only' THEN
        v_delete_marker_peek_query :=
            'SELECT marker_page.name FROM (' || v_batch_query || ') marker_page LIMIT 1';
        IF NOT v_multi_row THEN
            v_delete_marker_peek_query_strict :=
                'SELECT marker_page.name FROM (' || v_batch_query_strict || ') marker_page LIMIT 1';
        END IF;
    END IF;

    -- ========================================================================
    -- SEEK INITIALIZATION: Determine starting position
    -- ========================================================================
    IF v_start = '' THEN
        IF v_is_asc THEN
            v_next_seek := v_prefix;
        ELSE
            -- DESC without cursor performs one specialized initial seek so
            -- partial current-version and delete-marker indexes remain available.
            EXECUTE format(
                'SELECT o.name FROM storage.objects o WHERE o.bucket_id = $1%s%s ORDER BY o.name COLLATE "C" DESC LIMIT 1',
                CASE WHEN v_upper_bound IS NOT NULL
                    THEN ' AND o.name COLLATE "C" >= $2 AND o.name COLLATE "C" < $3'
                    ELSE ''
                END,
                v_version_filter
            )
            INTO v_next_seek
            USING _bucket_id, v_prefix, v_upper_bound;

            IF v_next_seek IS NOT NULL THEN
                v_next_seek := v_next_seek || delimiter_param;
            ELSE
                RETURN;
            END IF;
        END IF;
    ELSE
        -- Folder continuation tokens retain their trailing delimiter. A
        -- delimiter-less startAfter is always a literal key boundary.
        v_cursor_is_folder := delimiter_param <> ''
            AND v_start_relative <> ''
            AND right(v_start_relative, length(delimiter_param)) = delimiter_param;

        IF v_cursor_is_folder THEN
            v_next_seek := CASE
                WHEN right(v_start, length(delimiter_param)) = delimiter_param
                    THEN v_start
                ELSE v_start || delimiter_param
            END;
            IF v_is_asc THEN
                v_next_seek := left(v_next_seek, -1)
                    || chr(ascii(right(v_next_seek, 1)) + 1);
            END IF;
            v_next_seek_strict := NOT v_is_asc;
        ELSE
            -- leaf object: when v_multi_row, stay on v_start with the
            -- caller-supplied tiebreak so a page boundary mid-key resumes
            -- that key's remaining rows instead of skipping them. Truncate
            -- to milliseconds like every other v_next_seek_at assignment -
            -- harmless today since object.ts's cursor always round-trips
            -- through JS Date first, but this shouldn't rely on that.
            IF v_multi_row THEN
                v_next_seek := v_start;
                v_next_seek_at := date_trunc('milliseconds', next_token_archived_at);
                v_next_seek_version := coalesce(next_token_version, '');
                v_next_seek_strict := coalesce(next_token, '') = '';
            ELSIF v_is_asc THEN
                v_next_seek := v_start;
                v_next_seek_strict := true;
            ELSE
                v_next_seek := v_start;
            END IF;
        END IF;
    END IF;

    -- ========================================================================
    -- MAIN LOOP: Hybrid peek-then-batch algorithm
    -- Uses STATIC SQL for peek (hot path) and DYNAMIC SQL for batch
    -- ========================================================================
    LOOP
        EXIT WHEN v_count >= max_keys;

        v_previous_seek := v_next_seek;
        v_previous_seek_at := v_next_seek_at;
        v_previous_seek_version := v_next_seek_version;
        v_previous_count := v_count;

        -- STEP 1: PEEK using STATIC SQL (plan cached, very fast)
        -- v_multi_row is branched here (rather than folded into the WHERE
        -- clause as a bound parameter) so each concrete query keeps an
        -- unconditional seek predicate - once PL/pgSQL switches to its
        -- cached generic plan (after 5 calls), a parameter-gated
        -- "(NOT v_multi_row AND name >= $x) OR (v_multi_row AND ...)"
        -- predicate stops the planner from using name as an index
        -- condition at all, degrading every subsequent peek to a full
        -- index scan filtered row-by-row instead of a bounded range scan.
        -- v_multi_row's seek predicate is a keyset tuple comparison
        -- ("name > x OR (name = x AND tiebreak)") - Postgres does not
        -- split this OR into indexable form even with fully literal
        -- values, so it falls back to a full scan filtered row-by-row.
        -- Splitting it into two independently-indexable branches (exact
        -- name match with the tiebreak filter, vs. strictly-past name)
        -- combined with UNION ALL lets each branch keep name as a real
        -- index condition; the outer ORDER BY/LIMIT picks whichever of
        -- the (at most 2) rows sorts first.
        IF delete_markers = 'only' THEN
            EXECUTE CASE WHEN v_next_seek_strict AND NOT v_multi_row
                THEN v_delete_marker_peek_query_strict
                ELSE v_delete_marker_peek_query
            END
                INTO v_peek_name
                USING _bucket_id, v_next_seek,
                    CASE WHEN v_is_asc THEN COALESCE(v_upper_bound, v_prefix) ELSE v_prefix END,
                    1, v_next_seek_at, v_next_seek_version, v_next_seek_strict;
        ELSIF v_multi_row THEN
            IF v_is_asc THEN
                IF v_upper_bound IS NOT NULL THEN
                    SELECT sub.name INTO v_peek_name FROM (
                        (SELECT o.name FROM storage.objects o
                         WHERE o.bucket_id = _bucket_id AND o.name COLLATE "C" = v_next_seek
                           AND o.name COLLATE "C" < v_upper_bound
                           AND NOT v_next_seek_strict
                           AND (v_next_seek_at IS NULL
                                OR COALESCE(date_trunc('milliseconds', o.archived_at), 'infinity'::timestamptz) < v_next_seek_at
                                OR (COALESCE(date_trunc('milliseconds', o.archived_at), 'infinity'::timestamptz) = v_next_seek_at
                                    AND COALESCE(o.version, '') > v_next_seek_version))
                           AND (noncurrent_versions != 'exclude' OR o.archived_at IS NULL)
                           AND (noncurrent_versions != 'only' OR o.archived_at IS NOT NULL)
                           AND (delete_markers != 'exclude' OR NOT o.is_delete_marker)
                           AND (delete_markers != 'only' OR o.is_delete_marker)
                         ORDER BY COALESCE(date_trunc('milliseconds', o.archived_at), 'infinity'::timestamptz) DESC, COALESCE(o.version, '') ASC LIMIT 1)
                        UNION ALL
                        (SELECT o.name FROM storage.objects o
                         WHERE o.bucket_id = _bucket_id AND o.name COLLATE "C" > v_next_seek AND o.name COLLATE "C" < v_upper_bound
                           AND (noncurrent_versions != 'exclude' OR o.archived_at IS NULL)
                           AND (noncurrent_versions != 'only' OR o.archived_at IS NOT NULL)
                           AND (delete_markers != 'exclude' OR NOT o.is_delete_marker)
                           AND (delete_markers != 'only' OR o.is_delete_marker)
                         ORDER BY o.name COLLATE "C" ASC LIMIT 1)
                    ) sub ORDER BY sub.name COLLATE "C" ASC LIMIT 1;
                ELSE
                    SELECT sub.name INTO v_peek_name FROM (
                        (SELECT o.name FROM storage.objects o
                         WHERE o.bucket_id = _bucket_id AND o.name COLLATE "C" = v_next_seek
                           AND NOT v_next_seek_strict
                           AND (v_next_seek_at IS NULL
                                OR COALESCE(date_trunc('milliseconds', o.archived_at), 'infinity'::timestamptz) < v_next_seek_at
                                OR (COALESCE(date_trunc('milliseconds', o.archived_at), 'infinity'::timestamptz) = v_next_seek_at
                                    AND COALESCE(o.version, '') > v_next_seek_version))
                           AND (noncurrent_versions != 'exclude' OR o.archived_at IS NULL)
                           AND (noncurrent_versions != 'only' OR o.archived_at IS NOT NULL)
                           AND (delete_markers != 'exclude' OR NOT o.is_delete_marker)
                           AND (delete_markers != 'only' OR o.is_delete_marker)
                         ORDER BY COALESCE(date_trunc('milliseconds', o.archived_at), 'infinity'::timestamptz) DESC, COALESCE(o.version, '') ASC LIMIT 1)
                        UNION ALL
                        (SELECT o.name FROM storage.objects o
                         WHERE o.bucket_id = _bucket_id AND o.name COLLATE "C" > v_next_seek
                           AND (noncurrent_versions != 'exclude' OR o.archived_at IS NULL)
                           AND (noncurrent_versions != 'only' OR o.archived_at IS NOT NULL)
                           AND (delete_markers != 'exclude' OR NOT o.is_delete_marker)
                           AND (delete_markers != 'only' OR o.is_delete_marker)
                         ORDER BY o.name COLLATE "C" ASC LIMIT 1)
                    ) sub ORDER BY sub.name COLLATE "C" ASC LIMIT 1;
                END IF;
            ELSE
                IF v_upper_bound IS NOT NULL THEN
                    SELECT sub.name INTO v_peek_name FROM (
                        (SELECT o.name FROM storage.objects o
                         WHERE o.bucket_id = _bucket_id AND o.name COLLATE "C" = v_next_seek
                           AND o.name COLLATE "C" >= v_prefix
                           AND NOT v_next_seek_strict
                           AND (v_next_seek_at IS NULL
                                OR COALESCE(date_trunc('milliseconds', o.archived_at), 'infinity'::timestamptz) < v_next_seek_at
                                OR (COALESCE(date_trunc('milliseconds', o.archived_at), 'infinity'::timestamptz) = v_next_seek_at
                                    AND COALESCE(o.version, '') > v_next_seek_version))
                           AND (noncurrent_versions != 'exclude' OR o.archived_at IS NULL)
                           AND (noncurrent_versions != 'only' OR o.archived_at IS NOT NULL)
                           AND (delete_markers != 'exclude' OR NOT o.is_delete_marker)
                           AND (delete_markers != 'only' OR o.is_delete_marker)
                         ORDER BY COALESCE(date_trunc('milliseconds', o.archived_at), 'infinity'::timestamptz) DESC, COALESCE(o.version, '') ASC LIMIT 1)
                        UNION ALL
                        (SELECT o.name FROM storage.objects o
                         WHERE o.bucket_id = _bucket_id AND o.name COLLATE "C" < v_next_seek AND o.name COLLATE "C" >= v_prefix
                           AND (noncurrent_versions != 'exclude' OR o.archived_at IS NULL)
                           AND (noncurrent_versions != 'only' OR o.archived_at IS NOT NULL)
                           AND (delete_markers != 'exclude' OR NOT o.is_delete_marker)
                           AND (delete_markers != 'only' OR o.is_delete_marker)
                         ORDER BY o.name COLLATE "C" DESC LIMIT 1)
                    ) sub ORDER BY sub.name COLLATE "C" DESC LIMIT 1;
                ELSE
                    SELECT sub.name INTO v_peek_name FROM (
                        (SELECT o.name FROM storage.objects o
                         WHERE o.bucket_id = _bucket_id AND o.name COLLATE "C" = v_next_seek
                           AND NOT v_next_seek_strict
                           AND (v_next_seek_at IS NULL
                                OR COALESCE(date_trunc('milliseconds', o.archived_at), 'infinity'::timestamptz) < v_next_seek_at
                                OR (COALESCE(date_trunc('milliseconds', o.archived_at), 'infinity'::timestamptz) = v_next_seek_at
                                    AND COALESCE(o.version, '') > v_next_seek_version))
                           AND (noncurrent_versions != 'exclude' OR o.archived_at IS NULL)
                           AND (noncurrent_versions != 'only' OR o.archived_at IS NOT NULL)
                           AND (delete_markers != 'exclude' OR NOT o.is_delete_marker)
                           AND (delete_markers != 'only' OR o.is_delete_marker)
                         ORDER BY COALESCE(date_trunc('milliseconds', o.archived_at), 'infinity'::timestamptz) DESC, COALESCE(o.version, '') ASC LIMIT 1)
                        UNION ALL
                        (SELECT o.name FROM storage.objects o
                         WHERE o.bucket_id = _bucket_id AND o.name COLLATE "C" < v_next_seek
                           AND (noncurrent_versions != 'exclude' OR o.archived_at IS NULL)
                           AND (noncurrent_versions != 'only' OR o.archived_at IS NOT NULL)
                           AND (delete_markers != 'exclude' OR NOT o.is_delete_marker)
                           AND (delete_markers != 'only' OR o.is_delete_marker)
                         ORDER BY o.name COLLATE "C" DESC LIMIT 1)
                    ) sub ORDER BY sub.name COLLATE "C" DESC LIMIT 1;
                END IF;
            END IF;
        ELSE
            -- Single-row mode is always noncurrent_versions='exclude'. Keep
            -- this predicate literal so generic plans use the current index.
            IF v_is_asc THEN
                IF v_next_seek_strict AND v_upper_bound IS NOT NULL THEN
                    SELECT o.name INTO v_peek_name FROM storage.objects o
                    WHERE o.bucket_id = _bucket_id
                      AND o.name COLLATE "C" > v_next_seek
                      AND o.name COLLATE "C" < v_upper_bound
                      AND o.archived_at IS NULL
                      AND (delete_markers != 'exclude' OR NOT o.is_delete_marker)
                      AND (delete_markers != 'only' OR o.is_delete_marker)
                    ORDER BY o.name COLLATE "C" ASC LIMIT 1;
                ELSIF v_next_seek_strict THEN
                    SELECT o.name INTO v_peek_name FROM storage.objects o
                    WHERE o.bucket_id = _bucket_id
                      AND o.name COLLATE "C" > v_next_seek
                      AND o.archived_at IS NULL
                      AND (delete_markers != 'exclude' OR NOT o.is_delete_marker)
                      AND (delete_markers != 'only' OR o.is_delete_marker)
                    ORDER BY o.name COLLATE "C" ASC LIMIT 1;
                ELSIF v_upper_bound IS NOT NULL THEN
                    SELECT o.name INTO v_peek_name FROM storage.objects o
                    WHERE o.bucket_id = _bucket_id
                      AND o.name COLLATE "C" >= v_next_seek
                      AND o.name COLLATE "C" < v_upper_bound
                      AND o.archived_at IS NULL
                      AND (delete_markers != 'exclude' OR NOT o.is_delete_marker)
                      AND (delete_markers != 'only' OR o.is_delete_marker)
                    ORDER BY o.name COLLATE "C" ASC LIMIT 1;
                ELSE
                    SELECT o.name INTO v_peek_name FROM storage.objects o
                    WHERE o.bucket_id = _bucket_id
                      AND o.name COLLATE "C" >= v_next_seek
                      AND o.archived_at IS NULL
                      AND (delete_markers != 'exclude' OR NOT o.is_delete_marker)
                      AND (delete_markers != 'only' OR o.is_delete_marker)
                    ORDER BY o.name COLLATE "C" ASC LIMIT 1;
                END IF;
            ELSE
                IF v_upper_bound IS NOT NULL THEN
                    SELECT o.name INTO v_peek_name FROM storage.objects o
                    WHERE o.bucket_id = _bucket_id
                      AND o.name COLLATE "C" < v_next_seek
                      AND o.name COLLATE "C" >= v_prefix
                      AND o.archived_at IS NULL
                      AND (delete_markers != 'exclude' OR NOT o.is_delete_marker)
                      AND (delete_markers != 'only' OR o.is_delete_marker)
                    ORDER BY o.name COLLATE "C" DESC LIMIT 1;
                ELSE
                    SELECT o.name INTO v_peek_name FROM storage.objects o
                    WHERE o.bucket_id = _bucket_id
                      AND o.name COLLATE "C" < v_next_seek
                      AND o.archived_at IS NULL
                      AND (delete_markers != 'exclude' OR NOT o.is_delete_marker)
                      AND (delete_markers != 'only' OR o.is_delete_marker)
                    ORDER BY o.name COLLATE "C" DESC LIMIT 1;
                END IF;
            END IF;
        END IF;

        EXIT WHEN v_peek_name IS NULL;

        -- STEP 2: Check if this is a FOLDER or FILE
        v_common_prefix := storage.get_common_prefix(v_peek_name, v_prefix, delimiter_param);

        IF v_common_prefix IS NOT NULL THEN
            -- FOLDER: Emit and skip to next folder (no heap access needed)
            name := v_common_prefix;
            id := NULL;
            updated_at := NULL;
            created_at := NULL;
            last_accessed_at := NULL;
            metadata := NULL;
            version := NULL;
            archived_at := NULL;
            is_delete_marker := NULL;
            is_versioned := NULL;
            RETURN NEXT;
            v_count := v_count + 1;

            -- Advance seek past the folder range
            IF v_is_asc THEN
                v_next_seek := left(v_common_prefix, -1)
                    || chr(ascii(right(v_common_prefix, 1)) + 1);
            ELSE
                v_next_seek := v_common_prefix;
            END IF;
            v_next_seek_at := NULL;
            v_next_seek_version := '';
            v_next_seek_strict := NOT v_is_asc;
        ELSE
            -- FILE: Batch fetch using DYNAMIC SQL (overhead amortized over many rows)
            -- For ASC: upper_bound is the exclusive upper limit (< condition)
            -- For DESC: prefix is the inclusive lower limit (>= condition)
            FOR v_current IN EXECUTE CASE WHEN v_next_seek_strict AND NOT v_multi_row THEN v_batch_query_strict ELSE v_batch_query END
                USING _bucket_id, v_next_seek,
                CASE WHEN v_is_asc THEN COALESCE(v_upper_bound, v_prefix) ELSE v_prefix END, v_file_batch_size, v_next_seek_at, v_next_seek_version,
                v_next_seek_strict
            LOOP
                v_common_prefix := storage.get_common_prefix(v_current.name, v_prefix, delimiter_param);

                IF v_common_prefix IS NOT NULL THEN
                    -- Hit a folder: exit batch, let peek handle it. Reset
                    -- strict mode too it may have been set by an earlier
                    -- row in this same batch (see the single-row ASC advance
                    -- below), and v_next_seek here is the folder-triggering
                    -- row's own name, which the next peek must find inclusively.
                    v_next_seek := CASE
                        WHEN v_is_asc THEN v_current.name
                        ELSE v_current.name || delimiter_param
                    END;
                    v_next_seek_at := NULL;
                    v_next_seek_version := '';
                    v_next_seek_strict := false;
                    EXIT;
                END IF;

                -- Emit file
                name := v_current.name;
                id := v_current.id;
                updated_at := v_current.updated_at;
                created_at := v_current.created_at;
                last_accessed_at := v_current.last_accessed_at;
                metadata := v_current.metadata;
                version := v_current.version;
                archived_at := v_current.archived_at;
                is_delete_marker := v_current.is_delete_marker;
                is_versioned := v_current.is_versioned;
                RETURN NEXT;
                v_count := v_count + 1;

                -- when v_multi_row, stay on this name and record its
                -- archived_at as the new tiebreak so remaining rows for the
                -- same key are picked up before moving to the next name
                IF v_multi_row THEN
                    v_next_seek := v_current.name;
                    v_next_seek_at := COALESCE(date_trunc('milliseconds', v_current.archived_at), 'infinity'::timestamptz);
                    v_next_seek_version := COALESCE(v_current.version, '');
                    v_next_seek_strict := false;
                ELSIF v_is_asc THEN
                    -- Appending the delimiter as a fake lexical successor
                    -- would skip a real key like `name || '!'` (or any
                    -- character sorting below the delimiter), which sorts
                    -- between `name` and `name || delimiter`. Track the real
                    -- name and mark the next comparison strict instead.
                    v_next_seek := v_current.name;
                    v_next_seek_strict := true;
                ELSE
                    v_next_seek := v_current.name;
                END IF;

                EXIT WHEN v_count >= max_keys;
            END LOOP;
        END IF;

        IF v_count = v_previous_count
           AND v_next_seek IS NOT DISTINCT FROM v_previous_seek
           AND v_next_seek_at IS NOT DISTINCT FROM v_previous_seek_at
           AND v_next_seek_version IS NOT DISTINCT FROM v_previous_seek_version THEN
            RAISE EXCEPTION 'storage.list_objects_with_delimiter made no progress at seek (%, %, %)',
                v_next_seek, v_next_seek_at, v_next_seek_version;
        END IF;
    END LOOP;
END;
$_$;


--
-- Name: operation(); Type: FUNCTION; Schema: storage; Owner: -
--

CREATE FUNCTION storage.operation() RETURNS text
    LANGUAGE plpgsql STABLE
    AS $$
BEGIN
    RETURN current_setting('storage.operation', true);
END;
$$;


--
-- Name: protect_active_lifecycle_states(); Type: FUNCTION; Schema: storage; Owner: -
--

CREATE FUNCTION storage.protect_active_lifecycle_states() RETURNS trigger
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'pg_catalog'
    AS $$
BEGIN
    IF EXISTS (
        SELECT 1 FROM storage.bucket_lifecycle_states
        WHERE bucket_id = OLD.id
          AND NOT (
              continuation IS NULL
              OR (continuation @> '{"continuationVersion": 1}' AND continuation #> '{batch,inFlight}' IS NULL)
          )
    ) THEN
        RAISE EXCEPTION 'update or delete on table "buckets" violates foreign key constraint "bucket_lifecycle_states_bucket_id_fkey" on table "bucket_lifecycle_states"'
            USING ERRCODE = 'foreign_key_violation',
                  DETAIL = format('Key (id)=(%s) is still referenced from table "bucket_lifecycle_states".', OLD.id),
                  SCHEMA = 'storage',
                  TABLE = 'bucket_lifecycle_states',
                  CONSTRAINT = 'bucket_lifecycle_states_bucket_id_fkey';
    END IF;
    RETURN OLD;
END;
$$;


--
-- Name: protect_bucket_control_columns(); Type: FUNCTION; Schema: storage; Owner: -
--

CREATE FUNCTION storage.protect_bucket_control_columns() RETURNS trigger
    LANGUAGE plpgsql
    SET search_path TO 'pg_catalog'
    AS $$
DECLARE
  configuration_changed boolean;
BEGIN
  IF TG_OP = 'INSERT' THEN
    IF NEW.lifecycle_configuration IS NOT NULL
       OR NEW.lifecycle_configuration_generation IS NOT NULL THEN
      IF NOT pg_has_role(current_user, TG_ARGV[0], 'MEMBER') THEN
        RAISE EXCEPTION 'only members of the configured storage service role may insert lifecycle policy state'
          USING ERRCODE = '42501',
                HINT = format(
                  'Insert with both lifecycle columns NULL and configure lifecycle through the Storage API afterward, or insert as a member of %I.',
                  TG_ARGV[0]
                );
      END IF;
    END IF;

    RETURN NEW;
  END IF;

  configuration_changed =
    OLD.lifecycle_configuration IS DISTINCT FROM NEW.lifecycle_configuration
    OR OLD.lifecycle_configuration_generation IS DISTINCT FROM NEW.lifecycle_configuration_generation;

  IF NOT configuration_changed THEN
    RETURN NEW;
  END IF;

  IF NEW.type IS DISTINCT FROM 'STANDARD' THEN
    RAISE EXCEPTION 'bucket versioning and lifecycle controls require a Standard bucket'
      USING ERRCODE = '0A000';
  END IF;

  IF NEW.lifecycle_configuration IS NULL
     AND NEW.lifecycle_configuration_generation IS NULL THEN
    RETURN NEW;
  END IF;

  IF NEW.lifecycle_configuration IS NULL
     OR NEW.lifecycle_configuration_generation IS NULL
     OR OLD.lifecycle_configuration IS NOT DISTINCT FROM NEW.lifecycle_configuration
     OR OLD.lifecycle_configuration_generation IS NOT DISTINCT FROM NEW.lifecycle_configuration_generation THEN
    RAISE EXCEPTION 'a changed lifecycle policy requires a new non-null generation'
      USING ERRCODE = '22023';
  END IF;

  RETURN NEW;
END;
$$;


--
-- Name: protect_delete(); Type: FUNCTION; Schema: storage; Owner: -
--

CREATE FUNCTION storage.protect_delete() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
BEGIN
    -- Check if storage.allow_delete_query is set to 'true'
    IF COALESCE(current_setting('storage.allow_delete_query', true), 'false') != 'true' THEN
        RAISE EXCEPTION 'Direct deletion from storage tables is not allowed. Use the Storage API instead.'
            USING HINT = 'This prevents accidental data loss from orphaned objects.',
                  ERRCODE = '42501';
    END IF;
    RETURN NULL;
END;
$$;


--
-- Name: reconcile_lifecycle_state(text, boolean); Type: FUNCTION; Schema: storage; Owner: -
--

CREATE FUNCTION storage.reconcile_lifecycle_state(target_bucket_id text, policy_changed boolean) RETURNS void
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'pg_catalog'
    AS $$
DECLARE
    bucket storage.buckets%ROWTYPE;
    active boolean;
    idle boolean;
    state_generation uuid;
BEGIN
    SELECT * INTO bucket FROM storage.buckets WHERE id = target_bucket_id FOR NO KEY UPDATE;
    IF NOT FOUND THEN
        RETURN;
    END IF;

    SELECT continuation IS NULL OR (
               continuation @> '{"continuationVersion": 1}'
               AND continuation #> '{batch,inFlight}' IS NULL
           ), generation
    INTO idle, state_generation
    FROM storage.bucket_lifecycle_states
    WHERE bucket_id = target_bucket_id
    FOR UPDATE;

    IF bucket.lifecycle_configuration IS NULL THEN
        DELETE FROM storage.bucket_lifecycle_states
        WHERE bucket_id = target_bucket_id
          AND idle IS TRUE;

        UPDATE storage.bucket_lifecycle_states
        SET next_run_at = clock_timestamp(), updated_at = clock_timestamp()
        WHERE bucket_id = target_bucket_id
          AND idle IS NOT TRUE;
        RETURN;
    END IF;

    active := bucket.versioning_status <> 'DISABLED'
        AND bucket.lifecycle_configuration @> '{"rules":[{"status":"Enabled"}]}'::jsonb;

    -- The state row records the generation it was reconciled with so callers need not detect
    -- policy changes. Rows without a recorded generation keep their work.
    policy_changed := policy_changed OR (
        state_generation IS NOT NULL AND state_generation <> bucket.lifecycle_configuration_generation
    );

    INSERT INTO storage.bucket_lifecycle_states AS state (bucket_id, generation, next_run_at)
    VALUES (bucket.id, bucket.lifecycle_configuration_generation, CASE WHEN active THEN clock_timestamp() END)
    ON CONFLICT (bucket_id) DO UPDATE
    SET next_run_at = CASE
            WHEN policy_changed THEN
                CASE WHEN active OR idle IS NOT TRUE THEN clock_timestamp() END
            ELSE EXCLUDED.next_run_at
        END,
        generation = EXCLUDED.generation,
        claim_id = CASE WHEN policy_changed AND idle IS TRUE
                        THEN NULL ELSE state.claim_id END,
        claim_until = CASE WHEN policy_changed AND idle IS TRUE
                           THEN NULL ELSE state.claim_until END,
        continuation = CASE WHEN policy_changed AND idle IS TRUE
                            THEN NULL ELSE state.continuation END,
        failure_count = CASE WHEN policy_changed AND idle IS TRUE
                             THEN 0 ELSE state.failure_count END,
        last_error = CASE WHEN policy_changed AND idle IS TRUE
                          THEN NULL ELSE state.last_error END,
        updated_at = clock_timestamp()
    WHERE policy_changed OR (state.next_run_at IS NULL AND EXCLUDED.next_run_at IS NOT NULL);
END;
$$;


--
-- Name: search(text, text, integer, integer, integer, text, text, text, text, text); Type: FUNCTION; Schema: storage; Owner: -
--

CREATE FUNCTION storage.search(prefix text, bucketname text, limits integer DEFAULT 100, levels integer DEFAULT 1, offsets integer DEFAULT 0, search text DEFAULT ''::text, sortcolumn text DEFAULT 'name'::text, sortorder text DEFAULT 'asc'::text, noncurrent_versions text DEFAULT 'exclude'::text, delete_markers text DEFAULT 'exclude'::text) RETURNS TABLE(name text, id uuid, updated_at timestamp with time zone, created_at timestamp with time zone, last_accessed_at timestamp with time zone, metadata jsonb, version text, archived_at timestamp with time zone, is_delete_marker boolean, is_versioned boolean)
    LANGUAGE plpgsql STABLE
    AS $_$
DECLARE
    v_peek_name TEXT;
    v_current RECORD;
    v_common_prefix TEXT;
    v_delimiter CONSTANT TEXT := '/';

    -- Configuration
    v_limit INT;
    v_prefix TEXT;
    v_prefix_lower TEXT;
    v_prefix_len INT;
    v_prefix_start INT;
    v_combined_levels INT;
    v_is_asc BOOLEAN;
    v_order_by TEXT;
    v_sort_order TEXT;
    v_upper_bound TEXT;
    v_file_batch_size INT;
    v_version_filter TEXT;
    v_multi_row BOOLEAN;

    -- Dynamic SQL for batch query only
    v_batch_query TEXT;
    v_delete_marker_peek_query TEXT;
    v_delete_marker_peek_query_strict TEXT;

    -- Seek state
    v_next_seek TEXT;
    v_next_seek_at TIMESTAMPTZ;
    v_next_seek_version TEXT;
    v_next_seek_strict BOOLEAN := false;
    v_count INT := 0;
    v_skipped INT := 0;
    v_previous_seek TEXT;
    v_previous_seek_at TIMESTAMPTZ;
    v_previous_seek_version TEXT;
    v_previous_count INT;
    v_previous_skipped INT;
BEGIN
    -- ========================================================================
    -- INITIALIZATION
    -- ========================================================================
    v_limit := LEAST(coalesce(limits, 100), 1500);
    v_prefix := coalesce(prefix, '') || coalesce(search, '');
    v_prefix_lower := lower(v_prefix);
    v_prefix_len := length(coalesce(prefix, ''));
    v_prefix_start := coalesce(array_length(string_to_array(coalesce(prefix, ''), v_delimiter), 1), 1);
    v_combined_levels := coalesce(array_length(string_to_array(v_prefix, v_delimiter), 1), 1);
    v_is_asc := lower(coalesce(sortorder, 'asc')) = 'asc';
    v_file_batch_size := LEAST(GREATEST(v_limit * 2, 100), 1000);
    v_next_seek_at := NULL;
    v_next_seek_version := '';

    -- COALESCE first: NULL NOT IN (...) evaluates to NULL (not TRUE), so a
    -- bare NOT IN check silently leaves an explicit NULL argument unreset.
    noncurrent_versions := COALESCE(noncurrent_versions, 'exclude');
    delete_markers := COALESCE(delete_markers, 'exclude');
    IF noncurrent_versions NOT IN ('exclude', 'only', 'include') THEN
        noncurrent_versions := 'exclude';
    END IF;
    IF delete_markers NOT IN ('exclude', 'only', 'include') THEN
        delete_markers := 'exclude';
    END IF;

    v_multi_row := noncurrent_versions IN ('only', 'include');

    v_version_filter := '';
    IF noncurrent_versions = 'exclude' THEN
        v_version_filter := v_version_filter || ' AND o.archived_at IS NULL';
    ELSIF noncurrent_versions = 'only' THEN
        v_version_filter := v_version_filter || ' AND o.archived_at IS NOT NULL';
    END IF;
    IF delete_markers = 'exclude' THEN
        v_version_filter := v_version_filter || ' AND NOT o.is_delete_marker';
    ELSIF delete_markers = 'only' THEN
        v_version_filter := v_version_filter || ' AND o.is_delete_marker';
    END IF;

    -- Validate sort column
    CASE lower(coalesce(sortcolumn, 'name'))
        WHEN 'name' THEN v_order_by := 'name';
        WHEN 'updated_at' THEN v_order_by := 'updated_at';
        WHEN 'created_at' THEN v_order_by := 'created_at';
        WHEN 'last_accessed_at' THEN v_order_by := 'last_accessed_at';
        ELSE v_order_by := 'name';
    END CASE;

    v_sort_order := CASE WHEN v_is_asc THEN 'asc' ELSE 'desc' END;

    -- ========================================================================
    -- NON-NAME SORTING: Use path_tokens approach
    -- ========================================================================
    IF v_order_by != 'name' THEN
        RETURN QUERY EXECUTE format(
            $sql$
            WITH folders AS (
                SELECT array_to_string(path_tokens[$1:$2], '/') AS folder
                FROM storage.objects
                WHERE objects.name ILIKE $3 || '%%'
                  AND bucket_id = $4
                  AND array_length(objects.path_tokens, 1) <> $2
                  AND ($7 != 'exclude' OR objects.archived_at IS NULL)
                  AND ($7 != 'only' OR objects.archived_at IS NOT NULL)
                  AND ($8 != 'exclude' OR NOT objects.is_delete_marker)
                  AND ($8 != 'only' OR objects.is_delete_marker)
                GROUP BY folder
                ORDER BY folder %s
            )
            (SELECT folder AS "name",
                   NULL::uuid AS id,
                   NULL::timestamptz AS updated_at,
                   NULL::timestamptz AS created_at,
                   NULL::timestamptz AS last_accessed_at,
                   NULL::jsonb AS metadata,
                   NULL::text AS version,
                   NULL::timestamptz AS archived_at,
                   NULL::boolean AS is_delete_marker,
                   NULL::boolean AS is_versioned FROM folders)
            UNION ALL
            (SELECT array_to_string(path_tokens[$1:$2], '/') AS "name",
                   id, updated_at, created_at, last_accessed_at, metadata,
                   version, archived_at, is_delete_marker, is_versioned
             FROM storage.objects
             WHERE objects.name ILIKE $3 || '%%'
               AND bucket_id = $4
               AND array_length(objects.path_tokens, 1) = $2
               AND ($7 != 'exclude' OR objects.archived_at IS NULL)
               AND ($7 != 'only' OR objects.archived_at IS NOT NULL)
               AND ($8 != 'exclude' OR NOT objects.is_delete_marker)
               AND ($8 != 'only' OR objects.is_delete_marker)
             -- name, then version, as tiebreaks so two versions of the same
             -- key tying on the sort column still sort deterministically
             ORDER BY %I %s, name COLLATE "C" %s, COALESCE(version, '') %s)
            LIMIT $5 OFFSET $6
            $sql$, v_sort_order, v_order_by, v_sort_order, v_sort_order, v_sort_order
        ) USING v_prefix_start, v_combined_levels, v_prefix, bucketname, v_limit, offsets, noncurrent_versions, delete_markers;
        RETURN;
    END IF;

    -- ========================================================================
    -- NAME SORTING: Hybrid skip-scan with batch optimization
    -- ========================================================================

    -- Calculate upper bound for prefix filtering
    IF v_prefix_lower = '' THEN
        v_upper_bound := NULL;
    ELSIF right(v_prefix_lower, 1) = v_delimiter THEN
        v_upper_bound := left(v_prefix_lower, -1) || chr(ascii(v_delimiter) + 1);
    ELSE
        v_upper_bound := left(v_prefix_lower, -1) || chr(ascii(right(v_prefix_lower, 1)) + 1);
    END IF;

    -- Build a resume-safe batch query. The exact-name branch returns remaining
    -- versions after the current (archived_at, version) boundary; the strict
    -- name branch returns subsequent keys. UNION ALL keeps both predicates
    -- independently indexable.
    IF v_is_asc THEN
        IF v_upper_bound IS NOT NULL THEN
            v_batch_query := 'SELECT * FROM (' ||
                '(SELECT o.name, o.id, o.updated_at, o.created_at, o.last_accessed_at, o.metadata, o.version, o.archived_at, o.is_delete_marker, o.is_versioned FROM storage.objects o ' ||
                'WHERE o.bucket_id = $1 AND lower(o.name) COLLATE "C" = $2 AND ($5::timestamptz IS NULL OR COALESCE(o.archived_at, ''infinity''::timestamptz) < $5 OR (COALESCE(o.archived_at, ''infinity''::timestamptz) = $5 AND COALESCE(o.version, '''') > $6))' ||
                v_version_filter || ' ORDER BY COALESCE(o.archived_at, ''infinity''::timestamptz) DESC, COALESCE(o.version, '''') ASC LIMIT $4) UNION ALL ' ||
                '(SELECT o.name, o.id, o.updated_at, o.created_at, o.last_accessed_at, o.metadata, o.version, o.archived_at, o.is_delete_marker, o.is_versioned FROM storage.objects o ' ||
                'WHERE o.bucket_id = $1 AND lower(o.name) COLLATE "C" > $2 AND lower(o.name) COLLATE "C" < $3' || v_version_filter ||
                ' ORDER BY lower(o.name) COLLATE "C" ASC, COALESCE(o.archived_at, ''infinity''::timestamptz) DESC, COALESCE(o.version, '''') ASC LIMIT $4)' ||
                ') sub ORDER BY lower(sub.name) COLLATE "C" ASC, COALESCE(sub.archived_at, ''infinity''::timestamptz) DESC, COALESCE(sub.version, '''') ASC LIMIT $4';
        ELSE
            v_batch_query := 'SELECT * FROM (' ||
                '(SELECT o.name, o.id, o.updated_at, o.created_at, o.last_accessed_at, o.metadata, o.version, o.archived_at, o.is_delete_marker, o.is_versioned FROM storage.objects o ' ||
                'WHERE o.bucket_id = $1 AND lower(o.name) COLLATE "C" = $2 AND ($5::timestamptz IS NULL OR COALESCE(o.archived_at, ''infinity''::timestamptz) < $5 OR (COALESCE(o.archived_at, ''infinity''::timestamptz) = $5 AND COALESCE(o.version, '''') > $6))' ||
                v_version_filter || ' ORDER BY COALESCE(o.archived_at, ''infinity''::timestamptz) DESC, COALESCE(o.version, '''') ASC LIMIT $4) UNION ALL ' ||
                '(SELECT o.name, o.id, o.updated_at, o.created_at, o.last_accessed_at, o.metadata, o.version, o.archived_at, o.is_delete_marker, o.is_versioned FROM storage.objects o ' ||
                'WHERE o.bucket_id = $1 AND lower(o.name) COLLATE "C" > $2' || v_version_filter ||
                ' ORDER BY lower(o.name) COLLATE "C" ASC, COALESCE(o.archived_at, ''infinity''::timestamptz) DESC, COALESCE(o.version, '''') ASC LIMIT $4)' ||
                ') sub ORDER BY lower(sub.name) COLLATE "C" ASC, COALESCE(sub.archived_at, ''infinity''::timestamptz) DESC, COALESCE(sub.version, '''') ASC LIMIT $4';
        END IF;
    ELSE
        IF v_upper_bound IS NOT NULL THEN
            v_batch_query := 'SELECT * FROM (' ||
                '(SELECT o.name, o.id, o.updated_at, o.created_at, o.last_accessed_at, o.metadata, o.version, o.archived_at, o.is_delete_marker, o.is_versioned FROM storage.objects o ' ||
                'WHERE o.bucket_id = $1 AND lower(o.name) COLLATE "C" = $2 AND ($5::timestamptz IS NULL OR COALESCE(o.archived_at, ''infinity''::timestamptz) < $5 OR (COALESCE(o.archived_at, ''infinity''::timestamptz) = $5 AND COALESCE(o.version, '''') > $6))' ||
                v_version_filter || ' ORDER BY COALESCE(o.archived_at, ''infinity''::timestamptz) DESC, COALESCE(o.version, '''') ASC LIMIT $4) UNION ALL ' ||
                '(SELECT o.name, o.id, o.updated_at, o.created_at, o.last_accessed_at, o.metadata, o.version, o.archived_at, o.is_delete_marker, o.is_versioned FROM storage.objects o ' ||
                'WHERE o.bucket_id = $1 AND lower(o.name) COLLATE "C" < $2 AND lower(o.name) COLLATE "C" >= $3' || v_version_filter ||
                ' ORDER BY lower(o.name) COLLATE "C" DESC, COALESCE(o.archived_at, ''infinity''::timestamptz) DESC, COALESCE(o.version, '''') ASC LIMIT $4)' ||
                ') sub ORDER BY lower(sub.name) COLLATE "C" DESC, COALESCE(sub.archived_at, ''infinity''::timestamptz) DESC, COALESCE(sub.version, '''') ASC LIMIT $4';
        ELSE
            v_batch_query := 'SELECT * FROM (' ||
                '(SELECT o.name, o.id, o.updated_at, o.created_at, o.last_accessed_at, o.metadata, o.version, o.archived_at, o.is_delete_marker, o.is_versioned FROM storage.objects o ' ||
                'WHERE o.bucket_id = $1 AND lower(o.name) COLLATE "C" = $2 AND ($5::timestamptz IS NULL OR COALESCE(o.archived_at, ''infinity''::timestamptz) < $5 OR (COALESCE(o.archived_at, ''infinity''::timestamptz) = $5 AND COALESCE(o.version, '''') > $6))' ||
                v_version_filter || ' ORDER BY COALESCE(o.archived_at, ''infinity''::timestamptz) DESC, COALESCE(o.version, '''') ASC LIMIT $4) UNION ALL ' ||
                '(SELECT o.name, o.id, o.updated_at, o.created_at, o.last_accessed_at, o.metadata, o.version, o.archived_at, o.is_delete_marker, o.is_versioned FROM storage.objects o ' ||
                'WHERE o.bucket_id = $1 AND lower(o.name) COLLATE "C" < $2' || v_version_filter ||
                ' ORDER BY lower(o.name) COLLATE "C" DESC, COALESCE(o.archived_at, ''infinity''::timestamptz) DESC, COALESCE(o.version, '''') ASC LIMIT $4)' ||
                ') sub ORDER BY lower(sub.name) COLLATE "C" DESC, COALESCE(sub.archived_at, ''infinity''::timestamptz) DESC, COALESCE(sub.version, '''') ASC LIMIT $4';
        END IF;
    END IF;

    -- Keep the delete-marker predicate literal so the cached generic
    -- plan can use idx_objects_delete_markers during the main-loop peek.
    IF delete_markers = 'only' THEN
        IF v_multi_row THEN
            v_delete_marker_peek_query :=
                'SELECT marker_page.name FROM (' || v_batch_query || ') marker_page LIMIT 1';
        ELSIF v_is_asc THEN
            -- Two separate literal query strings, not one gated by a bound
            -- boolean: folding "$n AND op1 OR NOT $n AND op2" into a single
            -- query defeats the generic plan's ability to push either
            -- comparison into the index. Branching in PL/pgSQL control flow
            -- instead keeps each query's index condition intact.
            v_delete_marker_peek_query :=
                'SELECT o.name FROM storage.objects o WHERE o.bucket_id = $1 ' ||
                'AND lower(o.name) COLLATE "C" >= $2' ||
                CASE WHEN v_upper_bound IS NOT NULL
                    THEN ' AND lower(o.name) COLLATE "C" < $3'
                    ELSE ''
                END ||
                v_version_filter ||
                ' ORDER BY lower(o.name) COLLATE "C" ASC LIMIT 1';
            -- Strict variant: used once the single-row ASC batch advance
            -- (below) has left v_next_seek pointing at the last row already
            -- emitted, so a plain >= would re-match it forever.
            v_delete_marker_peek_query_strict :=
                'SELECT o.name FROM storage.objects o WHERE o.bucket_id = $1 ' ||
                'AND lower(o.name) COLLATE "C" > $2' ||
                CASE WHEN v_upper_bound IS NOT NULL
                    THEN ' AND lower(o.name) COLLATE "C" < $3'
                    ELSE ''
                END ||
                v_version_filter ||
                ' ORDER BY lower(o.name) COLLATE "C" ASC LIMIT 1';
        ELSE
            v_delete_marker_peek_query :=
                'SELECT o.name FROM storage.objects o WHERE o.bucket_id = $1 ' ||
                'AND lower(o.name) COLLATE "C" < $2' ||
                CASE WHEN v_upper_bound IS NOT NULL
                    THEN ' AND lower(o.name) COLLATE "C" >= $3'
                    ELSE ''
                END ||
                v_version_filter ||
                ' ORDER BY lower(o.name) COLLATE "C" DESC LIMIT 1';
        END IF;
    END IF;

    -- Initialize seek position
    IF v_is_asc THEN
        v_next_seek := v_prefix_lower;
    ELSE
        -- DESC performs one specialized initial seek so partial current-version
        -- and delete-marker indexes remain available.
        EXECUTE format(
            'SELECT o.name FROM storage.objects o WHERE o.bucket_id = $1%s%s ORDER BY lower(o.name) COLLATE "C" DESC LIMIT 1',
            CASE WHEN v_upper_bound IS NOT NULL
                THEN ' AND lower(o.name) COLLATE "C" >= $2 AND lower(o.name) COLLATE "C" < $3'
                ELSE ''
            END,
            v_version_filter
        )
        INTO v_peek_name
        USING bucketname, v_prefix_lower, v_upper_bound;

        IF v_peek_name IS NOT NULL THEN
            v_next_seek := lower(v_peek_name) || v_delimiter;
        ELSE
            RETURN;
        END IF;
    END IF;

    -- ========================================================================
    -- MAIN LOOP: Hybrid peek-then-batch algorithm
    -- Uses STATIC SQL for peek (hot path) and DYNAMIC SQL for batch and
    -- the delete-marker-only path
    -- ========================================================================
    LOOP
        EXIT WHEN v_count >= v_limit;

        v_previous_seek := v_next_seek;
        v_previous_seek_at := v_next_seek_at;
        v_previous_seek_version := v_next_seek_version;
        v_previous_count := v_count;
        v_previous_skipped := v_skipped;

        -- STEP 1: PEEK
        v_peek_name := NULL;
        IF delete_markers = 'only' THEN
            EXECUTE CASE WHEN v_next_seek_strict
                THEN v_delete_marker_peek_query_strict
                ELSE v_delete_marker_peek_query
            END
                INTO v_peek_name
                USING bucketname, v_next_seek,
                    CASE WHEN v_is_asc THEN COALESCE(v_upper_bound, v_prefix_lower) ELSE v_prefix_lower END,
                    1, v_next_seek_at, v_next_seek_version;
        ELSIF v_multi_row AND v_next_seek_at IS NOT NULL THEN
            SELECT o.name INTO v_peek_name
            FROM storage.objects o
            WHERE o.bucket_id = bucketname
              AND lower(o.name) COLLATE "C" = v_next_seek
              AND (COALESCE(o.archived_at, 'infinity'::timestamptz) < v_next_seek_at
                   OR (COALESCE(o.archived_at, 'infinity'::timestamptz) = v_next_seek_at
                       AND COALESCE(o.version, '') > v_next_seek_version))
              AND (noncurrent_versions != 'exclude' OR o.archived_at IS NULL)
              AND (noncurrent_versions != 'only' OR o.archived_at IS NOT NULL)
              AND (delete_markers != 'exclude' OR NOT o.is_delete_marker)
              AND (delete_markers != 'only' OR o.is_delete_marker)
            ORDER BY COALESCE(o.archived_at, 'infinity'::timestamptz) DESC,
                     COALESCE(o.version, '') ASC
            LIMIT 1;

            -- The current key is exhausted. Clear its version boundary and
            -- make the following ASC name peek strict. Appending '/' is not a
            -- valid lexical successor because keys ending in characters such
            -- as '!' sort between the exhausted name and name || '/'.
            IF v_peek_name IS NULL THEN
                IF v_is_asc THEN
                    v_next_seek_strict := true;
                END IF;
                v_next_seek_at := NULL;
                v_next_seek_version := '';
            END IF;
        END IF;

        -- Single-row mode is always noncurrent_versions='exclude'. Keep the
        -- current-row predicate literal so generic plans use the current index.
        IF delete_markers != 'only' AND v_peek_name IS NULL AND NOT v_multi_row THEN
            IF v_is_asc THEN
                IF v_next_seek_strict AND v_upper_bound IS NOT NULL THEN
                    SELECT o.name INTO v_peek_name FROM storage.objects o
                    WHERE o.bucket_id = bucketname AND lower(o.name) COLLATE "C" > v_next_seek AND lower(o.name) COLLATE "C" < v_upper_bound
                      AND o.archived_at IS NULL
                      AND (delete_markers != 'exclude' OR NOT o.is_delete_marker)
                    ORDER BY lower(o.name) COLLATE "C" ASC LIMIT 1;
                ELSIF v_next_seek_strict THEN
                    SELECT o.name INTO v_peek_name FROM storage.objects o
                    WHERE o.bucket_id = bucketname AND lower(o.name) COLLATE "C" > v_next_seek
                      AND o.archived_at IS NULL
                      AND (delete_markers != 'exclude' OR NOT o.is_delete_marker)
                    ORDER BY lower(o.name) COLLATE "C" ASC LIMIT 1;
                ELSIF v_upper_bound IS NOT NULL THEN
                    SELECT o.name INTO v_peek_name FROM storage.objects o
                    WHERE o.bucket_id = bucketname AND lower(o.name) COLLATE "C" >= v_next_seek AND lower(o.name) COLLATE "C" < v_upper_bound
                      AND o.archived_at IS NULL
                      AND (delete_markers != 'exclude' OR NOT o.is_delete_marker)
                    ORDER BY lower(o.name) COLLATE "C" ASC LIMIT 1;
                ELSE
                    SELECT o.name INTO v_peek_name FROM storage.objects o
                    WHERE o.bucket_id = bucketname AND lower(o.name) COLLATE "C" >= v_next_seek
                      AND o.archived_at IS NULL
                      AND (delete_markers != 'exclude' OR NOT o.is_delete_marker)
                    ORDER BY lower(o.name) COLLATE "C" ASC LIMIT 1;
                END IF;
            ELSIF v_upper_bound IS NOT NULL THEN
                SELECT o.name INTO v_peek_name FROM storage.objects o
                WHERE o.bucket_id = bucketname AND lower(o.name) COLLATE "C" < v_next_seek AND lower(o.name) COLLATE "C" >= v_prefix_lower
                  AND o.archived_at IS NULL
                  AND (delete_markers != 'exclude' OR NOT o.is_delete_marker)
                ORDER BY lower(o.name) COLLATE "C" DESC LIMIT 1;
            ELSE
                SELECT o.name INTO v_peek_name FROM storage.objects o
                WHERE o.bucket_id = bucketname AND lower(o.name) COLLATE "C" < v_next_seek
                  AND o.archived_at IS NULL
                  AND (delete_markers != 'exclude' OR NOT o.is_delete_marker)
                ORDER BY lower(o.name) COLLATE "C" DESC LIMIT 1;
            END IF;
        ELSIF delete_markers != 'only' AND v_peek_name IS NULL AND v_is_asc THEN
            IF v_next_seek_strict AND v_upper_bound IS NOT NULL THEN
                SELECT o.name INTO v_peek_name FROM storage.objects o
                WHERE o.bucket_id = bucketname AND lower(o.name) COLLATE "C" > v_next_seek AND lower(o.name) COLLATE "C" < v_upper_bound
                  AND (noncurrent_versions != 'exclude' OR o.archived_at IS NULL)
                  AND (noncurrent_versions != 'only' OR o.archived_at IS NOT NULL)
                  AND (delete_markers != 'exclude' OR NOT o.is_delete_marker)
                  AND (delete_markers != 'only' OR o.is_delete_marker)
                ORDER BY lower(o.name) COLLATE "C" ASC LIMIT 1;
            ELSIF v_next_seek_strict THEN
                SELECT o.name INTO v_peek_name FROM storage.objects o
                WHERE o.bucket_id = bucketname AND lower(o.name) COLLATE "C" > v_next_seek
                  AND (noncurrent_versions != 'exclude' OR o.archived_at IS NULL)
                  AND (noncurrent_versions != 'only' OR o.archived_at IS NOT NULL)
                  AND (delete_markers != 'exclude' OR NOT o.is_delete_marker)
                  AND (delete_markers != 'only' OR o.is_delete_marker)
                ORDER BY lower(o.name) COLLATE "C" ASC LIMIT 1;
            ELSIF v_upper_bound IS NOT NULL THEN
                SELECT o.name INTO v_peek_name FROM storage.objects o
                WHERE o.bucket_id = bucketname AND lower(o.name) COLLATE "C" >= v_next_seek AND lower(o.name) COLLATE "C" < v_upper_bound
                  AND (noncurrent_versions != 'exclude' OR o.archived_at IS NULL)
                  AND (noncurrent_versions != 'only' OR o.archived_at IS NOT NULL)
                  AND (delete_markers != 'exclude' OR NOT o.is_delete_marker)
                  AND (delete_markers != 'only' OR o.is_delete_marker)
                ORDER BY lower(o.name) COLLATE "C" ASC LIMIT 1;
            ELSE
                SELECT o.name INTO v_peek_name FROM storage.objects o
                WHERE o.bucket_id = bucketname AND lower(o.name) COLLATE "C" >= v_next_seek
                  AND (noncurrent_versions != 'exclude' OR o.archived_at IS NULL)
                  AND (noncurrent_versions != 'only' OR o.archived_at IS NOT NULL)
                  AND (delete_markers != 'exclude' OR NOT o.is_delete_marker)
                  AND (delete_markers != 'only' OR o.is_delete_marker)
                ORDER BY lower(o.name) COLLATE "C" ASC LIMIT 1;
            END IF;
        ELSIF delete_markers != 'only' AND v_peek_name IS NULL THEN
            IF v_upper_bound IS NOT NULL THEN
                SELECT o.name INTO v_peek_name FROM storage.objects o
                WHERE o.bucket_id = bucketname AND lower(o.name) COLLATE "C" < v_next_seek AND lower(o.name) COLLATE "C" >= v_prefix_lower
                  AND (noncurrent_versions != 'exclude' OR o.archived_at IS NULL)
                  AND (noncurrent_versions != 'only' OR o.archived_at IS NOT NULL)
                  AND (delete_markers != 'exclude' OR NOT o.is_delete_marker)
                  AND (delete_markers != 'only' OR o.is_delete_marker)
                ORDER BY lower(o.name) COLLATE "C" DESC LIMIT 1;
            ELSE
                SELECT o.name INTO v_peek_name FROM storage.objects o
                WHERE o.bucket_id = bucketname AND lower(o.name) COLLATE "C" < v_next_seek
                  AND (noncurrent_versions != 'exclude' OR o.archived_at IS NULL)
                  AND (noncurrent_versions != 'only' OR o.archived_at IS NOT NULL)
                  AND (delete_markers != 'exclude' OR NOT o.is_delete_marker)
                  AND (delete_markers != 'only' OR o.is_delete_marker)
                ORDER BY lower(o.name) COLLATE "C" DESC LIMIT 1;
            END IF;
        END IF;

        EXIT WHEN v_peek_name IS NULL;

        -- If the peek landed on a different key than we were tracking, any
        -- version boundary belongs to the OLD key and must not leak into the
        -- new one - e.g. the deleteMarkers='only' peek doesn't know or care
        -- whether it's continuing the same key or jumping to a new one, so
        -- it never clears these itself.
        IF lower(v_peek_name) IS DISTINCT FROM v_next_seek THEN
            v_next_seek_at := NULL;
            v_next_seek_version := '';
        END IF;

        -- The peek is authoritative for the next key to process. This is
        -- especially important after exhausting a multi-version key: the
        -- version boundary has been cleared, so executing the batch against
        -- a stale v_next_seek would replay every version of that old key.
        v_next_seek := lower(v_peek_name);
        v_next_seek_strict := false;

        -- STEP 2: Check if this is a FOLDER or FILE
        v_common_prefix := storage.get_common_prefix(lower(v_peek_name), v_prefix_lower, v_delimiter);

        IF v_common_prefix IS NOT NULL THEN
            -- FOLDER: Handle offset, emit if needed, skip to next folder
            IF v_skipped < offsets THEN
                v_skipped := v_skipped + 1;
            ELSE
                name := substring(rtrim(storage.get_common_prefix(v_peek_name, v_prefix, v_delimiter), v_delimiter) from v_prefix_len + 1);
                id := NULL;
                updated_at := NULL;
                created_at := NULL;
                last_accessed_at := NULL;
                metadata := NULL;
                version := NULL;
                archived_at := NULL;
                is_delete_marker := NULL;
                is_versioned := NULL;
                RETURN NEXT;
                v_count := v_count + 1;
            END IF;

            -- Advance seek past the folder range
            IF v_is_asc THEN
                v_next_seek := lower(left(v_common_prefix, -1)) || chr(ascii(v_delimiter) + 1);
            ELSE
                v_next_seek := lower(v_common_prefix);
            END IF;
            v_next_seek_at := NULL;
            v_next_seek_version := '';
        ELSE
            -- FILE: Batch fetch using DYNAMIC SQL (overhead amortized over many rows)
            -- For ASC: upper_bound is the exclusive upper limit (< condition)
            -- For DESC: prefix_lower is the inclusive lower limit (>= condition)
            FOR v_current IN EXECUTE v_batch_query
                USING bucketname, v_next_seek,
                    CASE WHEN v_is_asc THEN COALESCE(v_upper_bound, v_prefix_lower) ELSE v_prefix_lower END, v_file_batch_size,
                    v_next_seek_at, v_next_seek_version
            LOOP
                v_common_prefix := storage.get_common_prefix(lower(v_current.name), v_prefix_lower, v_delimiter);

                IF v_common_prefix IS NOT NULL THEN
                    -- Hit a folder: exit batch, let peek handle it. Reset
                    -- strict mode too - it may have been set by an earlier
                    -- row in this same batch (see the single-row ASC advance
                    -- below), and v_next_seek here is the folder-triggering
                    -- row's own name, which the next peek must find inclusively.
                    v_next_seek := CASE
                        WHEN v_is_asc THEN lower(v_current.name)
                        ELSE lower(v_current.name) || v_delimiter
                    END;
                    v_next_seek_at := NULL;
                    v_next_seek_version := '';
                    v_next_seek_strict := false;
                    EXIT;
                END IF;

                -- Handle offset skipping
                IF v_skipped < offsets THEN
                    v_skipped := v_skipped + 1;
                ELSE
                    -- Emit file
                    name := substring(v_current.name from v_prefix_len + 1);
                    id := v_current.id;
                    updated_at := v_current.updated_at;
                    created_at := v_current.created_at;
                    last_accessed_at := v_current.last_accessed_at;
                    metadata := v_current.metadata;
                    version := v_current.version;
                    archived_at := v_current.archived_at;
                    is_delete_marker := v_current.is_delete_marker;
                    is_versioned := v_current.is_versioned;
                    RETURN NEXT;
                    v_count := v_count + 1;
                END IF;

                -- Multi-row mode must remain on this key until all of its
                -- versions have crossed the internal batch boundary.
                IF v_multi_row THEN
                    v_next_seek := lower(v_current.name);
                    v_next_seek_at := COALESCE(v_current.archived_at, 'infinity'::timestamptz);
                    v_next_seek_version := COALESCE(v_current.version, '');
                ELSIF v_is_asc THEN
                    -- Appending the delimiter as a fake lexical successor would
                    -- skip a real key like `name || '!'` (or any character
                    -- sorting below the delimiter), which sorts between `name`
                    -- and `name || delimiter`. Track the real name and mark the
                    -- next comparison strict instead - same fix as the
                    -- exhausted-key case above.
                    v_next_seek := lower(v_current.name);
                    v_next_seek_strict := true;
                ELSE
                    v_next_seek := lower(v_current.name);
                END IF;

                EXIT WHEN v_count >= v_limit;
            END LOOP;
        END IF;

        IF v_count = v_previous_count
           AND v_skipped = v_previous_skipped
           AND v_next_seek IS NOT DISTINCT FROM v_previous_seek
           AND v_next_seek_at IS NOT DISTINCT FROM v_previous_seek_at
           AND v_next_seek_version IS NOT DISTINCT FROM v_previous_seek_version THEN
            RAISE EXCEPTION 'storage.search made no progress at seek (%, %, %)',
                v_next_seek, v_next_seek_at, v_next_seek_version;
        END IF;
    END LOOP;
END;
$_$;


--
-- Name: search_by_timestamp(text, text, integer, integer, text, text, text, text, text, text, text); Type: FUNCTION; Schema: storage; Owner: -
--

CREATE FUNCTION storage.search_by_timestamp(p_prefix text, p_bucket_id text, p_limit integer, p_level integer, p_start_after text, p_sort_order text, p_sort_column text, p_sort_column_after text, noncurrent_versions text DEFAULT 'exclude'::text, delete_markers text DEFAULT 'exclude'::text, p_start_after_version text DEFAULT ''::text) RETURNS TABLE(key text, name text, id uuid, updated_at timestamp with time zone, created_at timestamp with time zone, last_accessed_at timestamp with time zone, metadata jsonb, version text, archived_at timestamp with time zone, is_delete_marker boolean, is_versioned boolean)
    LANGUAGE plpgsql STABLE
    AS $_$
DECLARE
    v_cursor_op text;
    v_query text;
    v_prefix text;
    v_prefix_pattern text;
    v_sort_order text;
    v_sort_column text;
    v_version_tiebreak text;
BEGIN
    v_prefix := coalesce(p_prefix, '');
    -- Keep the raw prefix for common-prefix calculations and escape only LIKE metacharacters.
    v_prefix_pattern := replace(v_prefix, chr(92), chr(92) || chr(92));
    v_prefix_pattern := replace(v_prefix_pattern, '%', chr(92) || '%');
    v_prefix_pattern := replace(v_prefix_pattern, '_', chr(92) || '_');

    -- COALESCE first: NULL NOT IN (...) evaluates to NULL (not TRUE), so a
    -- bare NOT IN check silently leaves an explicit NULL argument unreset.
    noncurrent_versions := COALESCE(noncurrent_versions, 'exclude');
    delete_markers := COALESCE(delete_markers, 'exclude');
    IF noncurrent_versions NOT IN ('exclude', 'only', 'include') THEN
        noncurrent_versions := 'exclude';
    END IF;
    IF delete_markers NOT IN ('exclude', 'only', 'include') THEN
        delete_markers := 'exclude';
    END IF;

    -- $9 is only populated in multi-row mode; it's always '' otherwise, so
    -- only use each row's real version as a tiebreak in multi-row mode.
    v_version_tiebreak := CASE WHEN noncurrent_versions IN ('only', 'include') THEN 'COALESCE(version, '''')' ELSE '''''' END;

    -- Defense-in-depth: this function is independently reachable and must
    -- not trust p_sort_order/p_sort_column to already be validated by a
    -- caller. Normalize to the same strict allow-list storage.search_v2
    -- uses before interpolating anything into dynamic SQL below.
    v_sort_order := lower(coalesce(p_sort_order, 'asc'));
    IF v_sort_order NOT IN ('asc', 'desc') THEN
        v_sort_order := 'asc';
    END IF;

    v_sort_column := lower(coalesce(p_sort_column, 'updated_at'));
    IF v_sort_column NOT IN ('updated_at', 'created_at') THEN
        v_sort_column := 'updated_at';
    END IF;

    IF v_sort_order = 'asc' THEN
        v_cursor_op := '>';
    ELSE
        v_cursor_op := '<';
    END IF;

    v_query := format($sql$
        WITH raw_objects AS (
            SELECT
                o.name AS obj_name,
                o.id AS obj_id,
                o.updated_at AS obj_updated_at,
                o.created_at AS obj_created_at,
                o.last_accessed_at AS obj_last_accessed_at,
                o.metadata AS obj_metadata,
                o.version AS obj_version,
                o.archived_at AS obj_archived_at,
                o.is_delete_marker AS obj_is_delete_marker,
                o.is_versioned AS obj_is_versioned,
                storage.get_common_prefix(o.name, $1, '/') AS common_prefix
            FROM storage.objects o
            WHERE o.bucket_id = $2
              AND o.name COLLATE "C" LIKE $10 || '%%'
              AND ($7 != 'exclude' OR o.archived_at IS NULL)
              AND ($7 != 'only' OR o.archived_at IS NOT NULL)
              AND ($8 != 'exclude' OR NOT o.is_delete_marker)
              AND ($8 != 'only' OR o.is_delete_marker)
        ),
        -- Aggregate common prefixes (folders)
        -- Both created_at and updated_at use MIN(obj_created_at) to match the old prefixes table behavior
        aggregated_prefixes AS (
            SELECT
                common_prefix AS name,
                NULL::uuid AS id,
                MIN(obj_created_at) AS updated_at,
                MIN(obj_created_at) AS created_at,
                NULL::timestamptz AS last_accessed_at,
                NULL::jsonb AS metadata,
                NULL::text AS version,
                NULL::timestamptz AS archived_at,
                NULL::boolean AS is_delete_marker,
                NULL::boolean AS is_versioned,
                TRUE AS is_prefix
            FROM raw_objects
            WHERE common_prefix IS NOT NULL
            GROUP BY common_prefix
        ),
        leaf_objects AS (
            SELECT
                obj_name AS name,
                obj_id AS id,
                obj_updated_at AS updated_at,
                obj_created_at AS created_at,
                obj_last_accessed_at AS last_accessed_at,
                obj_metadata AS metadata,
                obj_version AS version,
                obj_archived_at AS archived_at,
                obj_is_delete_marker AS is_delete_marker,
                obj_is_versioned AS is_versioned,
                FALSE AS is_prefix
            FROM raw_objects
            WHERE common_prefix IS NULL
        ),
        combined AS (
            SELECT * FROM aggregated_prefixes
            UNION ALL
            SELECT * FROM leaf_objects
        ),
        filtered AS (
            SELECT *
            FROM combined
            WHERE (
                $5 = ''
                OR ROW(
                    COALESCE(date_trunc('milliseconds', %I), 'epoch'::timestamptz),
                    name COLLATE "C",
                    %s
                ) %s ROW(
                    -- truncated the same way as the stored value above
                    date_trunc('milliseconds', COALESCE(NULLIF($6, '')::timestamptz, 'epoch'::timestamptz)),
                    $5,
                    $9
                )
            )
        )
        SELECT
            split_part(name, '/', $3) AS key,
            name,
            id,
            updated_at,
            created_at,
            last_accessed_at,
            metadata,
            version,
            archived_at,
            is_delete_marker,
            is_versioned
        FROM filtered
        ORDER BY
            COALESCE(date_trunc('milliseconds', %I), 'epoch'::timestamptz) %s,
            name COLLATE "C" %s,
            COALESCE(version, '') %s
        LIMIT $4
    $sql$,
        v_sort_column,
        v_version_tiebreak,
        v_cursor_op,
        v_sort_column,
        v_sort_order,
        v_sort_order,
        v_sort_order
    );

    -- version is the third tiebreak component for two versions of the same
    -- key tying on both timestamp and name (see filtered CTE / ORDER BY above)
    RETURN QUERY EXECUTE v_query
    USING v_prefix, p_bucket_id, p_level, p_limit, p_start_after, p_sort_column_after, noncurrent_versions, delete_markers, coalesce(p_start_after_version, ''), v_prefix_pattern;
END;
$_$;


--
-- Name: search_v2(text, text, integer, integer, text, text, text, text, text, text, timestamp with time zone, text, boolean); Type: FUNCTION; Schema: storage; Owner: -
--

CREATE FUNCTION storage.search_v2(prefix text, bucket_name text, limits integer DEFAULT 100, levels integer DEFAULT 1, start_after text DEFAULT ''::text, sort_order text DEFAULT 'asc'::text, sort_column text DEFAULT 'name'::text, sort_column_after text DEFAULT ''::text, noncurrent_versions text DEFAULT 'exclude'::text, delete_markers text DEFAULT 'exclude'::text, start_after_archived_at timestamp with time zone DEFAULT NULL::timestamp with time zone, start_after_version text DEFAULT ''::text, start_after_is_continuation boolean DEFAULT false) RETURNS TABLE(key text, name text, id uuid, updated_at timestamp with time zone, created_at timestamp with time zone, last_accessed_at timestamp with time zone, metadata jsonb, version text, archived_at timestamp with time zone, is_delete_marker boolean, is_versioned boolean)
    LANGUAGE plpgsql STABLE
    AS $$
DECLARE
    v_sort_col text;
    v_sort_ord text;
    v_limit int;
BEGIN
    -- Cap limit to maximum of 1500 records
    v_limit := LEAST(coalesce(limits, 100), 1500);

    -- Validate and normalize sort_order
    v_sort_ord := lower(coalesce(sort_order, 'asc'));
    IF v_sort_ord NOT IN ('asc', 'desc') THEN
        v_sort_ord := 'asc';
    END IF;

    -- Validate and normalize sort_column
    v_sort_col := lower(coalesce(sort_column, 'name'));
    IF v_sort_col NOT IN ('name', 'updated_at', 'created_at') THEN
        v_sort_col := 'name';
    END IF;

    -- Route to appropriate implementation
    IF v_sort_col = 'name' THEN
        -- Use list_objects_with_delimiter for name sorting (most efficient: O(k * log n))
        RETURN QUERY
        SELECT
            split_part(l.name, '/', levels) AS key,
            l.name AS name,
            l.id,
            l.updated_at,
            l.created_at,
            l.last_accessed_at,
            l.metadata,
            l.version,
            l.archived_at,
            l.is_delete_marker,
            l.is_versioned
        FROM storage.list_objects_with_delimiter(
            bucket_name,
            coalesce(prefix, ''),
            '/',
            v_limit,
            CASE WHEN start_after_is_continuation THEN '' ELSE start_after END,
            CASE WHEN start_after_is_continuation THEN start_after ELSE '' END,
            v_sort_ord,
            noncurrent_versions,
            delete_markers,
            start_after_archived_at,
            start_after_version
        ) l;
    ELSE
        -- Use aggregation approach for timestamp sorting
        -- Not efficient for large datasets but supports correct pagination
        RETURN QUERY SELECT * FROM storage.search_by_timestamp(
            prefix, bucket_name, v_limit, levels, start_after,
            v_sort_ord, v_sort_col, sort_column_after,
            noncurrent_versions, delete_markers, start_after_version
        );
    END IF;
END;
$$;


--
-- Name: update_updated_at_column(); Type: FUNCTION; Schema: storage; Owner: -
--

CREATE FUNCTION storage.update_updated_at_column() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW; 
END;
$$;


--
-- Name: wake_lifecycle_state(); Type: FUNCTION; Schema: storage; Owner: -
--

CREATE FUNCTION storage.wake_lifecycle_state() RETURNS trigger
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'pg_catalog'
    AS $$
BEGIN
    IF TG_OP = 'INSERT' AND NEW.lifecycle_configuration IS NULL THEN
        RETURN NEW;
    END IF;

    PERFORM storage.reconcile_lifecycle_state(NEW.id, false);
    RETURN NEW;
END;
$$;


SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: audit_log_entries; Type: TABLE; Schema: auth; Owner: -
--

CREATE TABLE auth.audit_log_entries (
    instance_id uuid,
    id uuid NOT NULL,
    payload json,
    created_at timestamp with time zone,
    ip_address character varying(64) DEFAULT ''::character varying NOT NULL
);


--
-- Name: TABLE audit_log_entries; Type: COMMENT; Schema: auth; Owner: -
--

COMMENT ON TABLE auth.audit_log_entries IS 'Auth: Audit trail for user actions.';


--
-- Name: custom_oauth_providers; Type: TABLE; Schema: auth; Owner: -
--

CREATE TABLE auth.custom_oauth_providers (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    provider_type text NOT NULL,
    identifier text NOT NULL,
    name text NOT NULL,
    client_id text NOT NULL,
    client_secret text NOT NULL,
    acceptable_client_ids text[] DEFAULT '{}'::text[] NOT NULL,
    scopes text[] DEFAULT '{}'::text[] NOT NULL,
    pkce_enabled boolean DEFAULT true NOT NULL,
    attribute_mapping jsonb DEFAULT '{}'::jsonb NOT NULL,
    authorization_params jsonb DEFAULT '{}'::jsonb NOT NULL,
    enabled boolean DEFAULT true NOT NULL,
    email_optional boolean DEFAULT false NOT NULL,
    issuer text,
    discovery_url text,
    skip_nonce_check boolean DEFAULT false NOT NULL,
    cached_discovery jsonb,
    discovery_cached_at timestamp with time zone,
    authorization_url text,
    token_url text,
    userinfo_url text,
    jwks_uri text,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    custom_claims_allowlist text[] DEFAULT '{}'::text[] NOT NULL,
    client_auth_method text DEFAULT 'client_secret'::text NOT NULL,
    client_assertion_audience text,
    CONSTRAINT custom_oauth_providers_authorization_url_https CHECK (((authorization_url IS NULL) OR (authorization_url ~~ 'https://%'::text))),
    CONSTRAINT custom_oauth_providers_authorization_url_length CHECK (((authorization_url IS NULL) OR (char_length(authorization_url) <= 2048))),
    CONSTRAINT custom_oauth_providers_client_id_length CHECK (((char_length(client_id) >= 1) AND (char_length(client_id) <= 512))),
    CONSTRAINT custom_oauth_providers_discovery_url_length CHECK (((discovery_url IS NULL) OR (char_length(discovery_url) <= 2048))),
    CONSTRAINT custom_oauth_providers_identifier_format CHECK ((identifier ~ '^[a-z0-9][a-z0-9:-]{0,48}[a-z0-9]$'::text)),
    CONSTRAINT custom_oauth_providers_issuer_length CHECK (((issuer IS NULL) OR ((char_length(issuer) >= 1) AND (char_length(issuer) <= 2048)))),
    CONSTRAINT custom_oauth_providers_jwks_uri_https CHECK (((jwks_uri IS NULL) OR (jwks_uri ~~ 'https://%'::text))),
    CONSTRAINT custom_oauth_providers_jwks_uri_length CHECK (((jwks_uri IS NULL) OR (char_length(jwks_uri) <= 2048))),
    CONSTRAINT custom_oauth_providers_name_length CHECK (((char_length(name) >= 1) AND (char_length(name) <= 100))),
    CONSTRAINT custom_oauth_providers_oauth2_requires_endpoints CHECK (((provider_type <> 'oauth2'::text) OR ((authorization_url IS NOT NULL) AND (token_url IS NOT NULL) AND (userinfo_url IS NOT NULL)))),
    CONSTRAINT custom_oauth_providers_oidc_discovery_url_https CHECK (((provider_type <> 'oidc'::text) OR (discovery_url IS NULL) OR (discovery_url ~~ 'https://%'::text))),
    CONSTRAINT custom_oauth_providers_oidc_issuer_https CHECK (((provider_type <> 'oidc'::text) OR (issuer IS NULL) OR (issuer ~~ 'https://%'::text))),
    CONSTRAINT custom_oauth_providers_oidc_requires_issuer CHECK (((provider_type <> 'oidc'::text) OR (issuer IS NOT NULL))),
    CONSTRAINT custom_oauth_providers_provider_type_check CHECK ((provider_type = ANY (ARRAY['oauth2'::text, 'oidc'::text]))),
    CONSTRAINT custom_oauth_providers_token_url_https CHECK (((token_url IS NULL) OR (token_url ~~ 'https://%'::text))),
    CONSTRAINT custom_oauth_providers_token_url_length CHECK (((token_url IS NULL) OR (char_length(token_url) <= 2048))),
    CONSTRAINT custom_oauth_providers_userinfo_url_https CHECK (((userinfo_url IS NULL) OR (userinfo_url ~~ 'https://%'::text))),
    CONSTRAINT custom_oauth_providers_userinfo_url_length CHECK (((userinfo_url IS NULL) OR (char_length(userinfo_url) <= 2048)))
);


--
-- Name: flow_state; Type: TABLE; Schema: auth; Owner: -
--

CREATE TABLE auth.flow_state (
    id uuid NOT NULL,
    user_id uuid,
    auth_code text,
    code_challenge_method auth.code_challenge_method,
    code_challenge text,
    provider_type text NOT NULL,
    provider_access_token text,
    provider_refresh_token text,
    created_at timestamp with time zone,
    updated_at timestamp with time zone,
    authentication_method text NOT NULL,
    auth_code_issued_at timestamp with time zone,
    invite_token text,
    referrer text,
    oauth_client_state_id uuid,
    linking_target_id uuid,
    email_optional boolean DEFAULT false NOT NULL
);


--
-- Name: TABLE flow_state; Type: COMMENT; Schema: auth; Owner: -
--

COMMENT ON TABLE auth.flow_state IS 'Stores metadata for all OAuth/SSO login flows';


--
-- Name: identities; Type: TABLE; Schema: auth; Owner: -
--

CREATE TABLE auth.identities (
    provider_id text NOT NULL,
    user_id uuid NOT NULL,
    identity_data jsonb NOT NULL,
    provider text NOT NULL,
    last_sign_in_at timestamp with time zone,
    created_at timestamp with time zone,
    updated_at timestamp with time zone,
    email text GENERATED ALWAYS AS (lower((identity_data ->> 'email'::text))) STORED,
    id uuid DEFAULT gen_random_uuid() NOT NULL
);


--
-- Name: TABLE identities; Type: COMMENT; Schema: auth; Owner: -
--

COMMENT ON TABLE auth.identities IS 'Auth: Stores identities associated to a user.';


--
-- Name: COLUMN identities.email; Type: COMMENT; Schema: auth; Owner: -
--

COMMENT ON COLUMN auth.identities.email IS 'Auth: Email is a generated column that references the optional email property in the identity_data';


--
-- Name: instances; Type: TABLE; Schema: auth; Owner: -
--

CREATE TABLE auth.instances (
    id uuid NOT NULL,
    uuid uuid,
    raw_base_config text,
    created_at timestamp with time zone,
    updated_at timestamp with time zone
);


--
-- Name: TABLE instances; Type: COMMENT; Schema: auth; Owner: -
--

COMMENT ON TABLE auth.instances IS 'Auth: Manages users across multiple sites.';


--
-- Name: mfa_amr_claims; Type: TABLE; Schema: auth; Owner: -
--

CREATE TABLE auth.mfa_amr_claims (
    session_id uuid NOT NULL,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    authentication_method text NOT NULL,
    id uuid NOT NULL
);


--
-- Name: TABLE mfa_amr_claims; Type: COMMENT; Schema: auth; Owner: -
--

COMMENT ON TABLE auth.mfa_amr_claims IS 'auth: stores authenticator method reference claims for multi factor authentication';


--
-- Name: mfa_challenges; Type: TABLE; Schema: auth; Owner: -
--

CREATE TABLE auth.mfa_challenges (
    id uuid NOT NULL,
    factor_id uuid NOT NULL,
    created_at timestamp with time zone NOT NULL,
    verified_at timestamp with time zone,
    ip_address inet NOT NULL,
    otp_code text,
    web_authn_session_data jsonb
);


--
-- Name: TABLE mfa_challenges; Type: COMMENT; Schema: auth; Owner: -
--

COMMENT ON TABLE auth.mfa_challenges IS 'auth: stores metadata about challenge requests made';


--
-- Name: mfa_factors; Type: TABLE; Schema: auth; Owner: -
--

CREATE TABLE auth.mfa_factors (
    id uuid NOT NULL,
    user_id uuid NOT NULL,
    friendly_name text,
    factor_type auth.factor_type NOT NULL,
    status auth.factor_status NOT NULL,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    secret text,
    phone text,
    last_challenged_at timestamp with time zone,
    web_authn_credential jsonb,
    web_authn_aaguid uuid,
    last_webauthn_challenge_data jsonb
);


--
-- Name: TABLE mfa_factors; Type: COMMENT; Schema: auth; Owner: -
--

COMMENT ON TABLE auth.mfa_factors IS 'auth: stores metadata about factors';


--
-- Name: COLUMN mfa_factors.last_webauthn_challenge_data; Type: COMMENT; Schema: auth; Owner: -
--

COMMENT ON COLUMN auth.mfa_factors.last_webauthn_challenge_data IS 'Stores the latest WebAuthn challenge data including attestation/assertion for customer verification';


--
-- Name: mfa_recovery_code_sets; Type: TABLE; Schema: auth; Owner: -
--

CREATE TABLE auth.mfa_recovery_code_sets (
    id uuid NOT NULL,
    user_id uuid NOT NULL,
    mfa_factor_id uuid NOT NULL,
    failed_verification_count integer DEFAULT 0 NOT NULL,
    verification_locked_until timestamp with time zone,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT mfa_recovery_code_sets_failed_verification_count_check CHECK ((failed_verification_count >= 0))
);


--
-- Name: mfa_recovery_codes; Type: TABLE; Schema: auth; Owner: -
--

CREATE TABLE auth.mfa_recovery_codes (
    id uuid NOT NULL,
    mfa_recovery_code_set_id uuid NOT NULL,
    code_hash text NOT NULL,
    consumed_at timestamp with time zone,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: oauth_authorizations; Type: TABLE; Schema: auth; Owner: -
--

CREATE TABLE auth.oauth_authorizations (
    id uuid NOT NULL,
    authorization_id text NOT NULL,
    client_id uuid NOT NULL,
    user_id uuid,
    redirect_uri text NOT NULL,
    scope text NOT NULL,
    state text,
    resource text,
    code_challenge text,
    code_challenge_method auth.code_challenge_method,
    response_type auth.oauth_response_type DEFAULT 'code'::auth.oauth_response_type NOT NULL,
    status auth.oauth_authorization_status DEFAULT 'pending'::auth.oauth_authorization_status NOT NULL,
    authorization_code text,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    expires_at timestamp with time zone DEFAULT (now() + '00:03:00'::interval) NOT NULL,
    approved_at timestamp with time zone,
    nonce text,
    CONSTRAINT oauth_authorizations_authorization_code_length CHECK ((char_length(authorization_code) <= 255)),
    CONSTRAINT oauth_authorizations_code_challenge_length CHECK ((char_length(code_challenge) <= 128)),
    CONSTRAINT oauth_authorizations_expires_at_future CHECK ((expires_at > created_at)),
    CONSTRAINT oauth_authorizations_nonce_length CHECK ((char_length(nonce) <= 255)),
    CONSTRAINT oauth_authorizations_redirect_uri_length CHECK ((char_length(redirect_uri) <= 2048)),
    CONSTRAINT oauth_authorizations_resource_length CHECK ((char_length(resource) <= 2048)),
    CONSTRAINT oauth_authorizations_scope_length CHECK ((char_length(scope) <= 4096)),
    CONSTRAINT oauth_authorizations_state_length CHECK ((char_length(state) <= 4096))
);


--
-- Name: oauth_client_states; Type: TABLE; Schema: auth; Owner: -
--

CREATE TABLE auth.oauth_client_states (
    id uuid NOT NULL,
    provider_type text NOT NULL,
    code_verifier text,
    created_at timestamp with time zone NOT NULL
);


--
-- Name: TABLE oauth_client_states; Type: COMMENT; Schema: auth; Owner: -
--

COMMENT ON TABLE auth.oauth_client_states IS 'Stores OAuth states for third-party provider authentication flows where Supabase acts as the OAuth client.';


--
-- Name: oauth_clients; Type: TABLE; Schema: auth; Owner: -
--

CREATE TABLE auth.oauth_clients (
    id uuid NOT NULL,
    client_secret_hash text,
    registration_type auth.oauth_registration_type NOT NULL,
    redirect_uris text NOT NULL,
    grant_types text NOT NULL,
    client_name text,
    client_uri text,
    logo_uri text,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    deleted_at timestamp with time zone,
    client_type auth.oauth_client_type DEFAULT 'confidential'::auth.oauth_client_type NOT NULL,
    token_endpoint_auth_method text NOT NULL,
    CONSTRAINT oauth_clients_client_name_length CHECK ((char_length(client_name) <= 1024)),
    CONSTRAINT oauth_clients_client_uri_length CHECK ((char_length(client_uri) <= 2048)),
    CONSTRAINT oauth_clients_logo_uri_length CHECK ((char_length(logo_uri) <= 2048)),
    CONSTRAINT oauth_clients_token_endpoint_auth_method_check CHECK ((token_endpoint_auth_method = ANY (ARRAY['client_secret_basic'::text, 'client_secret_post'::text, 'none'::text])))
);


--
-- Name: oauth_consents; Type: TABLE; Schema: auth; Owner: -
--

CREATE TABLE auth.oauth_consents (
    id uuid NOT NULL,
    user_id uuid NOT NULL,
    client_id uuid NOT NULL,
    scopes text NOT NULL,
    granted_at timestamp with time zone DEFAULT now() NOT NULL,
    revoked_at timestamp with time zone,
    CONSTRAINT oauth_consents_revoked_after_granted CHECK (((revoked_at IS NULL) OR (revoked_at >= granted_at))),
    CONSTRAINT oauth_consents_scopes_length CHECK ((char_length(scopes) <= 2048)),
    CONSTRAINT oauth_consents_scopes_not_empty CHECK ((char_length(TRIM(BOTH FROM scopes)) > 0))
);


--
-- Name: one_time_tokens; Type: TABLE; Schema: auth; Owner: -
--

CREATE TABLE auth.one_time_tokens (
    id uuid NOT NULL,
    user_id uuid NOT NULL,
    token_type auth.one_time_token_type NOT NULL,
    token_hash text NOT NULL,
    relates_to text NOT NULL,
    created_at timestamp without time zone DEFAULT now() NOT NULL,
    updated_at timestamp without time zone DEFAULT now() NOT NULL,
    expires_at timestamp with time zone,
    link_token_hash text,
    CONSTRAINT one_time_tokens_token_hash_check CHECK ((char_length(token_hash) > 0))
);


--
-- Name: refresh_tokens; Type: TABLE; Schema: auth; Owner: -
--

CREATE TABLE auth.refresh_tokens (
    instance_id uuid,
    id bigint NOT NULL,
    token character varying(255),
    user_id character varying(255),
    revoked boolean,
    created_at timestamp with time zone,
    updated_at timestamp with time zone,
    parent character varying(255),
    session_id uuid
);


--
-- Name: TABLE refresh_tokens; Type: COMMENT; Schema: auth; Owner: -
--

COMMENT ON TABLE auth.refresh_tokens IS 'Auth: Store of tokens used to refresh JWT tokens once they expire.';


--
-- Name: refresh_tokens_id_seq; Type: SEQUENCE; Schema: auth; Owner: -
--

CREATE SEQUENCE auth.refresh_tokens_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: refresh_tokens_id_seq; Type: SEQUENCE OWNED BY; Schema: auth; Owner: -
--

ALTER SEQUENCE auth.refresh_tokens_id_seq OWNED BY auth.refresh_tokens.id;


--
-- Name: saml_providers; Type: TABLE; Schema: auth; Owner: -
--

CREATE TABLE auth.saml_providers (
    id uuid NOT NULL,
    sso_provider_id uuid NOT NULL,
    entity_id text NOT NULL,
    metadata_xml text NOT NULL,
    metadata_url text,
    attribute_mapping jsonb,
    created_at timestamp with time zone,
    updated_at timestamp with time zone,
    name_id_format text,
    dedicated_scope boolean,
    CONSTRAINT "entity_id not empty" CHECK ((char_length(entity_id) > 0)),
    CONSTRAINT "metadata_url not empty" CHECK (((metadata_url = NULL::text) OR (char_length(metadata_url) > 0))),
    CONSTRAINT "metadata_xml not empty" CHECK ((char_length(metadata_xml) > 0))
);


--
-- Name: TABLE saml_providers; Type: COMMENT; Schema: auth; Owner: -
--

COMMENT ON TABLE auth.saml_providers IS 'Auth: Manages SAML Identity Provider connections.';


--
-- Name: saml_relay_states; Type: TABLE; Schema: auth; Owner: -
--

CREATE TABLE auth.saml_relay_states (
    id uuid NOT NULL,
    sso_provider_id uuid NOT NULL,
    request_id text NOT NULL,
    for_email text,
    redirect_to text,
    created_at timestamp with time zone,
    updated_at timestamp with time zone,
    flow_state_id uuid,
    CONSTRAINT "request_id not empty" CHECK ((char_length(request_id) > 0))
);


--
-- Name: TABLE saml_relay_states; Type: COMMENT; Schema: auth; Owner: -
--

COMMENT ON TABLE auth.saml_relay_states IS 'Auth: Contains SAML Relay State information for each Service Provider initiated login.';


--
-- Name: schema_migrations; Type: TABLE; Schema: auth; Owner: -
--

CREATE TABLE auth.schema_migrations (
    version character varying(255) NOT NULL
);


--
-- Name: TABLE schema_migrations; Type: COMMENT; Schema: auth; Owner: -
--

COMMENT ON TABLE auth.schema_migrations IS 'Auth: Manages updates to the auth system.';


--
-- Name: scim_tokens; Type: TABLE; Schema: auth; Owner: -
--

CREATE TABLE auth.scim_tokens (
    id uuid NOT NULL,
    sso_provider_id uuid NOT NULL,
    token_hash text NOT NULL,
    prefix text NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    expires_at timestamp with time zone,
    revoked_at timestamp with time zone,
    last_used_at timestamp with time zone,
    CONSTRAINT scim_tokens_expires_at_future CHECK (((expires_at IS NULL) OR (expires_at > created_at))),
    CONSTRAINT scim_tokens_revoked_after_created CHECK (((revoked_at IS NULL) OR (revoked_at >= created_at))),
    CONSTRAINT scim_tokens_token_hash_check CHECK ((token_hash ~ '^[0-9a-f]{64}$'::text))
);


--
-- Name: scim_users; Type: TABLE; Schema: auth; Owner: -
--

CREATE TABLE auth.scim_users (
    id uuid NOT NULL,
    sso_provider_id uuid NOT NULL,
    user_id uuid,
    resource jsonb NOT NULL,
    user_name text GENERATED ALWAYS AS (lower((resource ->> 'userName'::text))) STORED NOT NULL,
    external_id text GENERATED ALWAYS AS ((resource ->> 'externalId'::text)) STORED,
    active boolean GENERATED ALWAYS AS (COALESCE(((resource ->> 'active'::text))::boolean, true)) STORED NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    deleted_at timestamp with time zone
);


--
-- Name: sessions; Type: TABLE; Schema: auth; Owner: -
--

CREATE TABLE auth.sessions (
    id uuid NOT NULL,
    user_id uuid NOT NULL,
    created_at timestamp with time zone,
    updated_at timestamp with time zone,
    factor_id uuid,
    aal auth.aal_level,
    not_after timestamp with time zone,
    refreshed_at timestamp without time zone,
    user_agent text,
    ip inet,
    tag text,
    oauth_client_id uuid,
    refresh_token_hmac_key text,
    refresh_token_counter bigint,
    scopes text,
    CONSTRAINT sessions_scopes_length CHECK ((char_length(scopes) <= 4096))
);


--
-- Name: TABLE sessions; Type: COMMENT; Schema: auth; Owner: -
--

COMMENT ON TABLE auth.sessions IS 'Auth: Stores session data associated to a user.';


--
-- Name: COLUMN sessions.not_after; Type: COMMENT; Schema: auth; Owner: -
--

COMMENT ON COLUMN auth.sessions.not_after IS 'Auth: Not after is a nullable column that contains a timestamp after which the session should be regarded as expired.';


--
-- Name: COLUMN sessions.refresh_token_hmac_key; Type: COMMENT; Schema: auth; Owner: -
--

COMMENT ON COLUMN auth.sessions.refresh_token_hmac_key IS 'Holds a HMAC-SHA256 key used to sign refresh tokens for this session.';


--
-- Name: COLUMN sessions.refresh_token_counter; Type: COMMENT; Schema: auth; Owner: -
--

COMMENT ON COLUMN auth.sessions.refresh_token_counter IS 'Holds the ID (counter) of the last issued refresh token.';


--
-- Name: sso_domains; Type: TABLE; Schema: auth; Owner: -
--

CREATE TABLE auth.sso_domains (
    id uuid NOT NULL,
    sso_provider_id uuid NOT NULL,
    domain text NOT NULL,
    created_at timestamp with time zone,
    updated_at timestamp with time zone,
    CONSTRAINT "domain not empty" CHECK ((char_length(domain) > 0))
);


--
-- Name: TABLE sso_domains; Type: COMMENT; Schema: auth; Owner: -
--

COMMENT ON TABLE auth.sso_domains IS 'Auth: Manages SSO email address domain mapping to an SSO Identity Provider.';


--
-- Name: sso_providers; Type: TABLE; Schema: auth; Owner: -
--

CREATE TABLE auth.sso_providers (
    id uuid NOT NULL,
    resource_id text,
    created_at timestamp with time zone,
    updated_at timestamp with time zone,
    disabled boolean,
    CONSTRAINT "resource_id not empty" CHECK (((resource_id = NULL::text) OR (char_length(resource_id) > 0)))
);


--
-- Name: TABLE sso_providers; Type: COMMENT; Schema: auth; Owner: -
--

COMMENT ON TABLE auth.sso_providers IS 'Auth: Manages SSO identity provider information; see saml_providers for SAML.';


--
-- Name: COLUMN sso_providers.resource_id; Type: COMMENT; Schema: auth; Owner: -
--

COMMENT ON COLUMN auth.sso_providers.resource_id IS 'Auth: Uniquely identifies a SSO provider according to a user-chosen resource ID (case insensitive), useful in infrastructure as code.';


--
-- Name: users; Type: TABLE; Schema: auth; Owner: -
--

CREATE TABLE auth.users (
    instance_id uuid,
    id uuid NOT NULL,
    aud character varying(255),
    role character varying(255),
    email character varying(255),
    encrypted_password character varying(255),
    email_confirmed_at timestamp with time zone,
    invited_at timestamp with time zone,
    confirmation_token character varying(255),
    confirmation_sent_at timestamp with time zone,
    recovery_token character varying(255),
    recovery_sent_at timestamp with time zone,
    email_change_token_new character varying(255),
    email_change character varying(255),
    email_change_sent_at timestamp with time zone,
    last_sign_in_at timestamp with time zone,
    raw_app_meta_data jsonb,
    raw_user_meta_data jsonb,
    is_super_admin boolean,
    created_at timestamp with time zone,
    updated_at timestamp with time zone,
    phone text DEFAULT NULL::character varying,
    phone_confirmed_at timestamp with time zone,
    phone_change text DEFAULT ''::character varying,
    phone_change_token character varying(255) DEFAULT ''::character varying,
    phone_change_sent_at timestamp with time zone,
    confirmed_at timestamp with time zone GENERATED ALWAYS AS (LEAST(email_confirmed_at, phone_confirmed_at)) STORED,
    email_change_token_current character varying(255) DEFAULT ''::character varying,
    email_change_confirm_status smallint DEFAULT 0,
    banned_until timestamp with time zone,
    reauthentication_token character varying(255) DEFAULT ''::character varying,
    reauthentication_sent_at timestamp with time zone,
    is_sso_user boolean DEFAULT false NOT NULL,
    deleted_at timestamp with time zone,
    is_anonymous boolean DEFAULT false NOT NULL,
    CONSTRAINT users_email_change_confirm_status_check CHECK (((email_change_confirm_status >= 0) AND (email_change_confirm_status <= 2)))
);


--
-- Name: TABLE users; Type: COMMENT; Schema: auth; Owner: -
--

COMMENT ON TABLE auth.users IS 'Auth: Stores user login data within a secure schema.';


--
-- Name: COLUMN users.is_sso_user; Type: COMMENT; Schema: auth; Owner: -
--

COMMENT ON COLUMN auth.users.is_sso_user IS 'Auth: Set this column to true when the account comes from SSO. These accounts can have duplicate emails.';


--
-- Name: webauthn_challenges; Type: TABLE; Schema: auth; Owner: -
--

CREATE TABLE auth.webauthn_challenges (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid,
    challenge_type text NOT NULL,
    session_data jsonb NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    expires_at timestamp with time zone NOT NULL,
    CONSTRAINT webauthn_challenges_challenge_type_check CHECK ((challenge_type = ANY (ARRAY['signup'::text, 'registration'::text, 'authentication'::text])))
);


--
-- Name: webauthn_credentials; Type: TABLE; Schema: auth; Owner: -
--

CREATE TABLE auth.webauthn_credentials (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    credential_id bytea NOT NULL,
    public_key bytea NOT NULL,
    attestation_type text DEFAULT ''::text NOT NULL,
    aaguid uuid,
    sign_count bigint DEFAULT 0 NOT NULL,
    transports jsonb DEFAULT '[]'::jsonb NOT NULL,
    backup_eligible boolean DEFAULT false NOT NULL,
    backed_up boolean DEFAULT false NOT NULL,
    friendly_name text DEFAULT ''::text NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    last_used_at timestamp with time zone
);


--
-- Name: _prisma_migrations; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public._prisma_migrations (
    id character varying(36) NOT NULL,
    checksum character varying(64) NOT NULL,
    finished_at timestamp with time zone,
    migration_name character varying(255) NOT NULL,
    logs text,
    rolled_back_at timestamp with time zone,
    started_at timestamp with time zone DEFAULT now() NOT NULL,
    applied_steps_count integer DEFAULT 0 NOT NULL
);


--
-- Name: pedidos; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.pedidos (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    external_reference text DEFAULT ('pedido-'::text || (gen_random_uuid())::text) NOT NULL,
    preference_id text,
    payment_id text,
    status text DEFAULT 'aguardando_pagamento'::text NOT NULL,
    tipo text,
    produto text,
    categoria text,
    tamanho text,
    nome_comprador text,
    email_comprador text,
    whatsapp text,
    quantidade integer DEFAULT 1 NOT NULL,
    valor_unitario numeric DEFAULT 0 NOT NULL,
    valor_frete numeric DEFAULT 0 NOT NULL,
    total_produtos numeric DEFAULT 0 NOT NULL,
    total_pedido numeric DEFAULT 0 NOT NULL,
    forma_entrega text DEFAULT 'retirada'::text,
    cep text,
    servico_frete text,
    prazo_frete text,
    endereco_entrega jsonb,
    mercado_pago_metadata jsonb,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    cpf_comprador text,
    evento_id text,
    nome_evento text,
    ano_colecao integer,
    ingresso_modelo_id text,
    kg_alimentos integer DEFAULT 0,
    plano text,
    metadata jsonb,
    mercado_pago_preference_id text,
    mercado_pago_init_point text,
    mercado_pago_payment_id text,
    cpf text,
    valor_total numeric(10,2),
    modalidade_entrega text,
    retirada_no_local boolean DEFAULT false,
    titulo text,
    projeto text,
    termometro text
);


--
-- Name: admin_vendas_itens_normalizados; Type: VIEW; Schema: public; Owner: -
--

CREATE VIEW public.admin_vendas_itens_normalizados AS
 SELECT id,
    external_reference,
    mercado_pago_preference_id,
    created_at,
    (date_trunc('month'::text, created_at))::date AS mes_referencia,
    (EXTRACT(year FROM created_at))::integer AS ano_referencia,
    (EXTRACT(month FROM created_at))::integer AS numero_mes,
    status,
    COALESCE(tipo, ''::text) AS tipo,
    COALESCE(categoria, ''::text) AS categoria,
    COALESCE(produto, ''::text) AS produto_original,
    COALESCE(nome_comprador, ''::text) AS nome_comprador,
    COALESCE(email_comprador, ''::text) AS email_comprador,
    COALESCE(whatsapp, ''::text) AS whatsapp,
    GREATEST(COALESCE(quantidade, 1), 1) AS quantidade,
    COALESCE(valor_unitario, (0)::numeric) AS valor_unitario,
    COALESCE(total_produtos, ((GREATEST(COALESCE(quantidade, 1), 1))::numeric * COALESCE(valor_unitario, (0)::numeric)), total_pedido, (0)::numeric) AS valor_total_produtos,
    COALESCE(valor_frete, (0)::numeric) AS valor_frete,
    COALESCE(total_pedido, (0)::numeric) AS total_pedido,
    COALESCE(tamanho, ''::text) AS tamanho,
    COALESCE(metadata, '{}'::jsonb) AS metadata,
    public.hd_numero_seguro(COALESCE((metadata ->> 'kgAlimentos'::text), (metadata ->> 'kg_alimentos'::text), (metadata ->> 'alimentos'::text), '0'::text)) AS kg_alimentos,
    public.hd_numero_seguro(COALESCE((metadata ->> 'ingressosSimbolicos'::text), (metadata ->> 'ingressos_simbolicos'::text), (metadata ->> 'ingressos'::text), '0'::text)) AS ingressos_simbolicos,
        CASE
            WHEN ((lower(((((COALESCE(tipo, ''::text) || ' '::text) || COALESCE(categoria, ''::text)) || ' '::text) || COALESCE(produto, ''::text))) ~~ '%clube%'::text) OR (lower(((((COALESCE(tipo, ''::text) || ' '::text) || COALESCE(categoria, ''::text)) || ' '::text) || COALESCE(produto, ''::text))) ~~ '%membro%'::text) OR (lower(COALESCE((metadata ->> 'plano'::text), ''::text)) ~~ '%clube%'::text)) THEN 'Clube de membros'::text
            WHEN ((lower(((((COALESCE(tipo, ''::text) || ' '::text) || COALESCE(categoria, ''::text)) || ' '::text) || COALESCE(produto, ''::text))) ~~ '%camisa%'::text) AND ((lower(COALESCE((metadata ->> 'tipoComprador'::text), ''::text)) ~~ '%membro%'::text) OR (lower(COALESCE((metadata ->> 'tipo_comprador'::text), ''::text)) ~~ '%membro%'::text) OR (lower(COALESCE((metadata ->> 'membroClube'::text), ''::text)) = ANY (ARRAY['true'::text, 'sim'::text, '1'::text, 'membro'::text])) OR (lower(COALESCE((metadata ->> 'membro_clube'::text), ''::text)) = ANY (ARRAY['true'::text, 'sim'::text, '1'::text, 'membro'::text])))) THEN 'Camisas vendidas — membros'::text
            WHEN (lower(((((COALESCE(tipo, ''::text) || ' '::text) || COALESCE(categoria, ''::text)) || ' '::text) || COALESCE(produto, ''::text))) ~~ '%camisa%'::text) THEN 'Camisas vendidas — não membros'::text
            WHEN ((lower(((((COALESCE(tipo, ''::text) || ' '::text) || COALESCE(categoria, ''::text)) || ' '::text) || COALESCE(produto, ''::text))) ~~ '%eternizado%'::text) OR (lower(((((COALESCE(tipo, ''::text) || ' '::text) || COALESCE(categoria, ''::text)) || ' '::text) || COALESCE(produto, ''::text))) ~~ '%colecion%'::text)) THEN 'Ingressos eternizados/colecionáveis'::text
            WHEN (lower(((((COALESCE(tipo, ''::text) || ' '::text) || COALESCE(categoria, ''::text)) || ' '::text) || COALESCE(produto, ''::text))) ~~ '%ingresso%'::text) THEN 'Ingressos comuns'::text
            WHEN ((lower(((((COALESCE(tipo, ''::text) || ' '::text) || COALESCE(categoria, ''::text)) || ' '::text) || COALESCE(produto, ''::text))) ~~ '%alimento%'::text) OR (lower(((((COALESCE(tipo, ''::text) || ' '::text) || COALESCE(categoria, ''::text)) || ' '::text) || COALESCE(produto, ''::text))) ~~ '%alimentacao%'::text) OR (lower(((((COALESCE(tipo, ''::text) || ' '::text) || COALESCE(categoria, ''::text)) || ' '::text) || COALESCE(produto, ''::text))) ~~ '%alimentação%'::text)) THEN 'Kits de alimentos'::text
            WHEN ((lower(((((COALESCE(tipo, ''::text) || ' '::text) || COALESCE(categoria, ''::text)) || ' '::text) || COALESCE(produto, ''::text))) ~~ '%racao%'::text) OR (lower(((((COALESCE(tipo, ''::text) || ' '::text) || COALESCE(categoria, ''::text)) || ' '::text) || COALESCE(produto, ''::text))) ~~ '%ração%'::text)) THEN 'Kits de ração'::text
            WHEN (lower(((((COALESCE(tipo, ''::text) || ' '::text) || COALESCE(categoria, ''::text)) || ' '::text) || COALESCE(produto, ''::text))) ~~ '%livro%'::text) THEN 'Livros'::text
            ELSE 'Outros produtos'::text
        END AS grupo_produto,
        CASE
            WHEN ((lower(((((COALESCE(tipo, ''::text) || ' '::text) || COALESCE(categoria, ''::text)) || ' '::text) || COALESCE(produto, ''::text))) ~~ '%camisa%'::text) AND ((lower(COALESCE((metadata ->> 'tipoComprador'::text), ''::text)) ~~ '%membro%'::text) OR (lower(COALESCE((metadata ->> 'tipo_comprador'::text), ''::text)) ~~ '%membro%'::text) OR (lower(COALESCE((metadata ->> 'membroClube'::text), ''::text)) = ANY (ARRAY['true'::text, 'sim'::text, '1'::text, 'membro'::text])) OR (lower(COALESCE((metadata ->> 'membro_clube'::text), ''::text)) = ANY (ARRAY['true'::text, 'sim'::text, '1'::text, 'membro'::text])))) THEN (COALESCE(NULLIF(produto, ''::text), NULLIF((metadata ->> 'titulo'::text), ''::text), 'Camisa Hot Dogueres'::text) || ' — membros'::text)
            WHEN (lower(((((COALESCE(tipo, ''::text) || ' '::text) || COALESCE(categoria, ''::text)) || ' '::text) || COALESCE(produto, ''::text))) ~~ '%camisa%'::text) THEN (COALESCE(NULLIF(produto, ''::text), NULLIF((metadata ->> 'titulo'::text), ''::text), 'Camisa Hot Dogueres'::text) || ' — não membros'::text)
            ELSE COALESCE(NULLIF(produto, ''::text), NULLIF((metadata ->> 'titulo'::text), ''::text), NULLIF((metadata ->> 'produto'::text), ''::text), 'Produto sem nome'::text)
        END AS produto_relatorio
   FROM public.pedidos p;


--
-- Name: admin_relatorio_vendas_anual; Type: VIEW; Schema: public; Owner: -
--

CREATE VIEW public.admin_relatorio_vendas_anual AS
 SELECT ano_referencia,
    grupo_produto,
    produto_relatorio,
    (sum(quantidade))::integer AS quantidade_vendida,
        CASE
            WHEN (sum(quantidade) > 0) THEN round((sum(valor_total_produtos) / (sum(quantidade))::numeric), 2)
            ELSE (0)::numeric
        END AS valor_unitario_medio,
    round(sum(valor_total_produtos), 2) AS valor_total,
    round(sum(valor_frete), 2) AS valor_frete_total,
    round(sum(total_pedido), 2) AS total_pedido_com_frete,
    round(sum(kg_alimentos), 2) AS kg_alimentos_total,
    round(sum(ingressos_simbolicos), 2) AS ingressos_simbolicos_total,
    (count(*))::integer AS total_pedidos
   FROM public.admin_vendas_itens_normalizados
  WHERE (lower(status) = ANY (ARRAY['approved'::text, 'pago'::text, 'paid'::text, 'finalizado'::text, 'confirmado'::text, 'pagamento_aprovado'::text, 'aprovado'::text]))
  GROUP BY ano_referencia, grupo_produto, produto_relatorio
  ORDER BY ano_referencia DESC, grupo_produto, produto_relatorio;


--
-- Name: admin_relatorio_vendas_mensal; Type: VIEW; Schema: public; Owner: -
--

CREATE VIEW public.admin_relatorio_vendas_mensal AS
 SELECT mes_referencia,
    ano_referencia,
    numero_mes,
    grupo_produto,
    produto_relatorio,
    (sum(quantidade))::integer AS quantidade_vendida,
        CASE
            WHEN (sum(quantidade) > 0) THEN round((sum(valor_total_produtos) / (sum(quantidade))::numeric), 2)
            ELSE (0)::numeric
        END AS valor_unitario_medio,
    round(sum(valor_total_produtos), 2) AS valor_total,
    round(sum(valor_frete), 2) AS valor_frete_total,
    round(sum(total_pedido), 2) AS total_pedido_com_frete,
    round(sum(kg_alimentos), 2) AS kg_alimentos_total,
    round(sum(ingressos_simbolicos), 2) AS ingressos_simbolicos_total,
    (count(*))::integer AS total_pedidos
   FROM public.admin_vendas_itens_normalizados
  WHERE (lower(status) = ANY (ARRAY['approved'::text, 'pago'::text, 'paid'::text, 'finalizado'::text, 'confirmado'::text, 'pagamento_aprovado'::text, 'aprovado'::text]))
  GROUP BY mes_referencia, ano_referencia, numero_mes, grupo_produto, produto_relatorio
  ORDER BY mes_referencia DESC, grupo_produto, produto_relatorio;


--
-- Name: admin_resumo_vendas_anual; Type: VIEW; Schema: public; Owner: -
--

CREATE VIEW public.admin_resumo_vendas_anual AS
 SELECT ano_referencia,
    (sum(quantidade))::integer AS itens_vendidos,
    (count(*))::integer AS pedidos_aprovados,
    round(sum(valor_total_produtos), 2) AS valor_total_produtos,
    round(sum(valor_frete), 2) AS valor_total_frete,
    round(sum(total_pedido), 2) AS valor_total_geral,
    round(sum(kg_alimentos), 2) AS kg_alimentos_total,
    round(sum(ingressos_simbolicos), 2) AS ingressos_simbolicos_total,
    (sum(
        CASE
            WHEN (grupo_produto = 'Ingressos comuns'::text) THEN quantidade
            ELSE 0
        END))::integer AS ingressos_comuns_total,
    (sum(
        CASE
            WHEN (grupo_produto = 'Ingressos eternizados/colecionáveis'::text) THEN quantidade
            ELSE 0
        END))::integer AS ingressos_eternizados_total,
    (sum(
        CASE
            WHEN (grupo_produto = 'Clube de membros'::text) THEN quantidade
            ELSE 0
        END))::integer AS clube_membros_total,
    (sum(
        CASE
            WHEN (grupo_produto = 'Camisas vendidas — membros'::text) THEN quantidade
            ELSE 0
        END))::integer AS camisas_membros_total,
    (sum(
        CASE
            WHEN (grupo_produto = 'Camisas vendidas — não membros'::text) THEN quantidade
            ELSE 0
        END))::integer AS camisas_nao_membros_total
   FROM public.admin_vendas_itens_normalizados
  WHERE (lower(status) = ANY (ARRAY['approved'::text, 'pago'::text, 'paid'::text, 'finalizado'::text, 'confirmado'::text, 'pagamento_aprovado'::text, 'aprovado'::text]))
  GROUP BY ano_referencia
  ORDER BY ano_referencia DESC;


--
-- Name: admin_resumo_vendas_mensal; Type: VIEW; Schema: public; Owner: -
--

CREATE VIEW public.admin_resumo_vendas_mensal AS
 SELECT mes_referencia,
    ano_referencia,
    numero_mes,
    (sum(quantidade))::integer AS itens_vendidos,
    (count(*))::integer AS pedidos_aprovados,
    round(sum(valor_total_produtos), 2) AS valor_total_produtos,
    round(sum(valor_frete), 2) AS valor_total_frete,
    round(sum(total_pedido), 2) AS valor_total_geral,
    round(sum(kg_alimentos), 2) AS kg_alimentos_total,
    round(sum(ingressos_simbolicos), 2) AS ingressos_simbolicos_total,
    (sum(
        CASE
            WHEN (grupo_produto = 'Ingressos comuns'::text) THEN quantidade
            ELSE 0
        END))::integer AS ingressos_comuns_total,
    (sum(
        CASE
            WHEN (grupo_produto = 'Ingressos eternizados/colecionáveis'::text) THEN quantidade
            ELSE 0
        END))::integer AS ingressos_eternizados_total,
    (sum(
        CASE
            WHEN (grupo_produto = 'Clube de membros'::text) THEN quantidade
            ELSE 0
        END))::integer AS clube_membros_total,
    (sum(
        CASE
            WHEN (grupo_produto = 'Camisas vendidas — membros'::text) THEN quantidade
            ELSE 0
        END))::integer AS camisas_membros_total,
    (sum(
        CASE
            WHEN (grupo_produto = 'Camisas vendidas — não membros'::text) THEN quantidade
            ELSE 0
        END))::integer AS camisas_nao_membros_total
   FROM public.admin_vendas_itens_normalizados
  WHERE (lower(status) = ANY (ARRAY['approved'::text, 'pago'::text, 'paid'::text, 'finalizado'::text, 'confirmado'::text, 'pagamento_aprovado'::text, 'aprovado'::text]))
  GROUP BY mes_referencia, ano_referencia, numero_mes
  ORDER BY mes_referencia DESC;


--
-- Name: backup_pedidos_antes_zerar_termometros_2026_12_07; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.backup_pedidos_antes_zerar_termometros_2026_12_07 (
    id uuid,
    external_reference text,
    preference_id text,
    payment_id text,
    status text,
    tipo text,
    produto text,
    categoria text,
    tamanho text,
    nome_comprador text,
    email_comprador text,
    whatsapp text,
    quantidade integer,
    valor_unitario numeric,
    valor_frete numeric,
    total_produtos numeric,
    total_pedido numeric,
    forma_entrega text,
    cep text,
    servico_frete text,
    prazo_frete text,
    endereco_entrega jsonb,
    mercado_pago_metadata jsonb,
    created_at timestamp(6) with time zone,
    updated_at timestamp(6) with time zone,
    cpf_comprador text,
    evento_id text,
    nome_evento text,
    ano_colecao integer,
    ingresso_modelo_id text,
    kg_alimentos integer,
    plano text,
    metadata jsonb,
    mercado_pago_preference_id text,
    mercado_pago_init_point text,
    mercado_pago_payment_id text,
    cpf text,
    valor_total numeric(10,2),
    modalidade_entrega text,
    retirada_no_local boolean,
    titulo text,
    projeto text,
    termometro text
);


--
-- Name: backup_ranking_pontuacoes_antes_zerar_2026_12_07; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.backup_ranking_pontuacoes_antes_zerar_2026_12_07 (
    id uuid,
    usuario_id uuid,
    participante_nome text,
    participante_documento text,
    participante_email text,
    participante_telefone text,
    categoria text,
    origem text,
    tipo_acao text,
    descricao text,
    pontos integer,
    quantidade numeric(12,2),
    multiplicador numeric(12,2),
    referencia_tabela text,
    referencia_id text,
    external_reference text,
    payment_id text,
    status text,
    aprovado boolean,
    validado_por uuid,
    validado_em timestamp with time zone,
    observacao text,
    metadata jsonb,
    created_at timestamp with time zone,
    updated_at timestamp with time zone
);


--
-- Name: camisa_tamanhos; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.camisa_tamanhos (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    camisa_id uuid NOT NULL,
    tamanho character varying(10) NOT NULL,
    quantidade_total integer DEFAULT 0 NOT NULL,
    quantidade_vendida integer DEFAULT 0
);


--
-- Name: camisas; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.camisas (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    evento_id uuid,
    nome character varying(150) NOT NULL,
    descricao text,
    tecido character varying(20) NOT NULL,
    preco numeric(10,2) NOT NULL,
    imagem_url text,
    pre_venda_ini timestamp(6) with time zone,
    pre_venda_fim timestamp(6) with time zone,
    data_entrega timestamp(6) with time zone,
    ativo boolean DEFAULT true,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP
);


--
-- Name: clube_compras_processadas; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.clube_compras_processadas (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    external_reference text NOT NULL,
    usuario_id uuid NOT NULL,
    membro_id uuid,
    cpf text NOT NULL,
    nome text,
    email text,
    telefone text,
    plano text NOT NULL,
    valor numeric NOT NULL,
    ciclo text NOT NULL,
    status text DEFAULT 'processado'::text NOT NULL,
    kg_alimentos numeric DEFAULT 0 NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: clube_membros; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.clube_membros (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    pessoa_id uuid NOT NULL,
    plano text NOT NULL,
    valor numeric(10,2) NOT NULL,
    periodicidade text NOT NULL,
    status text DEFAULT 'iniciando'::text NOT NULL,
    mercado_pago_preapproval_id text,
    mercado_pago_init_point text,
    external_reference text,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP
);


--
-- Name: clube_membros_pedidos; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.clube_membros_pedidos (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    external_reference text NOT NULL,
    membro_id uuid,
    nome text,
    cpf text,
    email text,
    telefone text,
    plano text,
    valor numeric DEFAULT 0 NOT NULL,
    ciclo text DEFAULT 'MENSAL'::text,
    kg_alimentos numeric DEFAULT 0 NOT NULL,
    status text DEFAULT 'pago'::text NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: colecao_usuario; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.colecao_usuario (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    usuario_id uuid,
    evento_id uuid,
    tem_modelo_1 boolean DEFAULT false,
    tem_modelo_2 boolean DEFAULT false,
    tem_modelo_3 boolean DEFAULT false,
    tem_modelo_4 boolean DEFAULT false,
    tem_modelo_5 boolean DEFAULT false,
    tem_modelo_6 boolean DEFAULT false,
    total_modelos integer DEFAULT 0,
    colecao_completa boolean DEFAULT false,
    acesso_area_vip boolean DEFAULT false,
    ingresso_especial_liberado boolean DEFAULT false,
    created_at timestamp(6) without time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp(6) without time zone DEFAULT CURRENT_TIMESTAMP,
    expor_publico boolean DEFAULT false,
    nome_eternizado character varying(100),
    qtd_modelo_1 integer DEFAULT 0,
    qtd_modelo_2 integer DEFAULT 0,
    qtd_modelo_3 integer DEFAULT 0,
    qtd_modelo_4 integer DEFAULT 0,
    qtd_modelo_5 integer DEFAULT 0,
    qtd_modelo_6 integer DEFAULT 0,
    total_unidades integer DEFAULT 0
);


--
-- Name: colecionador_ingressos; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.colecionador_ingressos (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    pasta_id uuid NOT NULL,
    external_reference text,
    ingresso_id text NOT NULL,
    titulo text NOT NULL,
    descricao text NOT NULL,
    imagem text NOT NULL,
    tag text NOT NULL,
    especial boolean DEFAULT false NOT NULL,
    quantidade integer DEFAULT 1 NOT NULL,
    status text DEFAULT 'pendente'::text NOT NULL,
    nome_eternizado text,
    metadata jsonb DEFAULT '{}'::jsonb NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT colecionador_ingressos_status_check CHECK ((status = ANY (ARRAY['pendente'::text, 'aprovado'::text, 'cancelado'::text])))
);


--
-- Name: colecionador_pastas; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.colecionador_pastas (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    cpf text NOT NULL,
    nome text,
    email text,
    telefone text,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: compras; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.compras (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    nome_item character varying(255) NOT NULL,
    categoria character varying(100),
    quantidade integer DEFAULT 1,
    valor_estimado numeric(10,2),
    prioridade character varying(20) DEFAULT 'média'::character varying,
    status character varying(20) DEFAULT 'pendente'::character varying,
    data_limite date,
    observacoes text,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP
);


--
-- Name: compras_clube; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.compras_clube (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    external_reference text NOT NULL,
    membro_id uuid NOT NULL,
    usuario_id uuid NOT NULL,
    plano text NOT NULL,
    valor numeric(10,2) NOT NULL,
    ciclo text DEFAULT 'MENSAL'::text NOT NULL,
    kg_alimentos numeric DEFAULT 0 NOT NULL,
    status text DEFAULT 'pago'::text NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    plano_id uuid
);


--
-- Name: compras_ingressos; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.compras_ingressos (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    usuario_id uuid NOT NULL,
    lote_id uuid NOT NULL,
    quantidade integer DEFAULT 1 NOT NULL,
    valor_unitario numeric(10,2) NOT NULL,
    valor_total numeric(10,2) NOT NULL,
    status text DEFAULT 'pendente'::text NOT NULL,
    payment_id text,
    payment_method text,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    evento_id uuid,
    modelo_numero integer,
    modelo_id uuid
);


--
-- Name: contador_paginas; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.contador_paginas (
    path text NOT NULL,
    titulo text,
    total_acessos bigint DEFAULT 0 NOT NULL,
    visitantes_unicos bigint DEFAULT 0 NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: contador_paginas_visitantes; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.contador_paginas_visitantes (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    path text NOT NULL,
    visitante_id text NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: eventos; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.eventos (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    nome text NOT NULL,
    descricao text,
    data_evento timestamp(6) with time zone NOT NULL,
    local text NOT NULL,
    endereco text,
    cidade text DEFAULT 'Aracaju'::text,
    estado text DEFAULT 'SE'::text,
    imagem_url text,
    capacidade integer DEFAULT 0,
    status text DEFAULT 'ativo'::text,
    organizador_id uuid,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    acao_solidaria text,
    total_ingressos integer,
    hora_evento time(6) without time zone
);


--
-- Name: ingressos; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.ingressos (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    evento_id uuid,
    nome text NOT NULL,
    descricao text,
    preco numeric(10,2) NOT NULL,
    quantidade_total integer NOT NULL,
    quantidade_vendida integer DEFAULT 0,
    status text DEFAULT 'disponivel'::text,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    lote_id uuid,
    modelo_id uuid,
    codigo character varying(20),
    nome_comprador character varying(255),
    cpf_comprador character varying(14),
    email_comprador character varying(255),
    telefone_comprador character varying(20),
    preco_pago numeric(10,2),
    qr_code_hash text,
    data_compra timestamp(6) without time zone DEFAULT CURRENT_TIMESTAMP,
    data_pagamento timestamp(6) without time zone,
    data_uso timestamp(6) without time zone,
    compra_ingresso_id uuid,
    usuario_id uuid,
    modelo_numero integer
);


--
-- Name: ingressos_estoque; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.ingressos_estoque (
    numero integer NOT NULL,
    nome text NOT NULL,
    preco numeric(10,2) NOT NULL,
    alimento_kg integer NOT NULL,
    quantidade_total integer NOT NULL,
    quantidade_disponivel integer NOT NULL,
    especial boolean DEFAULT false NOT NULL,
    criado_em timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: kits_alimentacao; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.kits_alimentacao (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    nome character varying(100) NOT NULL,
    descricao text,
    preco numeric(10,2) NOT NULL,
    kg_doacao numeric(5,2) DEFAULT 0,
    categoria character varying(20),
    imagem_url text,
    ativo boolean DEFAULT true,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP
);


--
-- Name: livros; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.livros (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    nome character varying(150) NOT NULL,
    numero_edicao integer NOT NULL,
    descricao text,
    inclui_box boolean DEFAULT false,
    preco_nao_membro numeric(10,2) NOT NULL,
    preco_membro numeric(10,2) NOT NULL,
    imagem_url text,
    ativo boolean DEFAULT true,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    categoria public."CategoriaLivro" DEFAULT 'JORNADA_HOT_DOGUERES'::public."CategoriaLivro" NOT NULL,
    data_lancamento timestamp(6) with time zone,
    disponivel boolean DEFAULT true NOT NULL,
    updated_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP
);


--
-- Name: lotes; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.lotes (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    evento_id uuid,
    numero_lote integer NOT NULL,
    nome character varying(100) NOT NULL,
    preco numeric(10,2) NOT NULL,
    quantidade_total integer NOT NULL,
    quantidade_vendida integer DEFAULT 0,
    is_especial boolean DEFAULT false,
    requer_colecao_completa boolean DEFAULT false,
    status character varying(20) DEFAULT 'fechado'::character varying,
    ordem_abertura integer,
    created_at timestamp(6) without time zone DEFAULT CURRENT_TIMESTAMP,
    kg_doacao numeric(5,2) DEFAULT 1.00
);


--
-- Name: membros_clube; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.membros_clube (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    usuario_id uuid,
    plano_id uuid NOT NULL,
    status character varying(20) DEFAULT 'ativo'::character varying,
    data_inicio timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    data_proxima_cobranca timestamp(6) with time zone,
    data_cancelamento timestamp(6) with time zone,
    payment_id text,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    nome text,
    cpf text,
    email text,
    telefone text,
    plano text DEFAULT 'Guardião'::text,
    total_compras integer DEFAULT 0 NOT NULL,
    total_kg_alimentos numeric DEFAULT 0 NOT NULL,
    kg_alimentos numeric DEFAULT 0 NOT NULL,
    total_contribuido numeric DEFAULT 0 NOT NULL
);


--
-- Name: modelos_ingresso; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.modelos_ingresso (
    id uuid DEFAULT extensions.uuid_generate_v4() NOT NULL,
    evento_id uuid,
    numero integer NOT NULL,
    nome character varying(100) NOT NULL,
    descricao text,
    imagem_url text,
    preco numeric(10,2) NOT NULL,
    quantidade_total integer NOT NULL,
    quantidade_vendida integer DEFAULT 0,
    tipo character varying(20) DEFAULT 'normal'::character varying,
    requer_colecao_completa boolean DEFAULT false,
    ativo boolean DEFAULT true,
    created_at timestamp(6) without time zone DEFAULT CURRENT_TIMESTAMP,
    numero_modelo integer
);


--
-- Name: notificacoes; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.notificacoes (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    usuario_id uuid NOT NULL,
    evento_id uuid,
    tipo character varying(50) NOT NULL,
    titulo character varying(255) NOT NULL,
    mensagem text,
    lida boolean DEFAULT false,
    criado_em timestamp(6) without time zone DEFAULT CURRENT_TIMESTAMP
);


--
-- Name: pagamentos; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.pagamentos (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    ingresso_id uuid,
    usuario_id uuid,
    mp_payment_id character varying(100),
    mp_preference_id character varying(100),
    mp_external_reference character varying(100),
    valor numeric(10,2) NOT NULL,
    taxa_mp numeric(10,2),
    valor_liquido numeric(10,2),
    metodo_pagamento character varying(50),
    status character varying(30) DEFAULT 'pending'::character varying,
    status_detail character varying(100),
    data_criacao timestamp(6) without time zone DEFAULT CURRENT_TIMESTAMP,
    data_aprovacao timestamp(6) without time zone,
    data_atualizacao timestamp(6) without time zone,
    compra_ingresso_id uuid,
    evento_id uuid
);


--
-- Name: parceiros_empresas; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.parceiros_empresas (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    nome_empresa text NOT NULL,
    cnpj text,
    segmento text,
    nome_responsavel text NOT NULL,
    cargo_responsavel text,
    email text NOT NULL,
    telefone text,
    cidade text,
    estado text DEFAULT 'SE'::text,
    endereco text,
    instagram text,
    site text,
    tipo_parceria text DEFAULT 'mensal'::text,
    plano text DEFAULT 'parceiro_mensal'::text,
    valor_mensal numeric(12,2) DEFAULT 10000.00,
    objetivo_parceria text,
    mensagem text,
    status text DEFAULT 'pendente'::text NOT NULL,
    status_contrato text DEFAULT 'pendente'::text,
    status_pagamento text DEFAULT 'pendente'::text,
    mercado_pago_customer_id text,
    mercado_pago_subscription_id text,
    external_reference text,
    pontos_ranking integer DEFAULT 0,
    metadata jsonb DEFAULT '{}'::jsonb,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    whatsapp text,
    cpf text,
    modalidade text DEFAULT 'parceiro'::text,
    observacoes text
);


--
-- Name: pedido_itens_clube; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.pedido_itens_clube (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    pedido_id uuid NOT NULL,
    numero integer NOT NULL,
    nome text NOT NULL,
    quantidade integer NOT NULL,
    valor_unitario numeric(10,2) NOT NULL,
    alimento_kg_unitario integer NOT NULL,
    valor_total numeric(10,2) NOT NULL,
    alimento_total_kg integer NOT NULL,
    criado_em timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: pedidos_camisa; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.pedidos_camisa (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    usuario_id uuid NOT NULL,
    camisa_id uuid NOT NULL,
    tamanho character varying(10) NOT NULL,
    quantidade integer DEFAULT 1 NOT NULL,
    valor_unitario numeric(10,2) NOT NULL,
    valor_total numeric(10,2) NOT NULL,
    status character varying(20) DEFAULT 'pendente'::character varying,
    payment_id text,
    payment_method text,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP
);


--
-- Name: pedidos_clube; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.pedidos_clube (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    membro_id uuid,
    cpf text NOT NULL,
    nome text NOT NULL,
    email text,
    status text DEFAULT 'reservado'::text NOT NULL,
    quantidade_comum integer DEFAULT 0 NOT NULL,
    incluir_especial boolean DEFAULT false NOT NULL,
    quantidade_total integer DEFAULT 0 NOT NULL,
    valor_total numeric(10,2) DEFAULT 0 NOT NULL,
    alimento_total_kg integer DEFAULT 0 NOT NULL,
    criado_em timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: pedidos_kit_alimentacao; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.pedidos_kit_alimentacao (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    usuario_id uuid NOT NULL,
    kit_id uuid NOT NULL,
    quantidade integer DEFAULT 1 NOT NULL,
    valor_unitario numeric(10,2) NOT NULL,
    valor_total numeric(10,2) NOT NULL,
    status character varying(20) DEFAULT 'pendente'::character varying,
    payment_id text,
    payment_method text,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP
);


--
-- Name: pedidos_livro; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.pedidos_livro (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    usuario_id uuid NOT NULL,
    livro_id uuid NOT NULL,
    quantidade integer DEFAULT 1 NOT NULL,
    era_membro boolean DEFAULT false,
    valor_unitario numeric(10,2) NOT NULL,
    valor_total numeric(10,2) NOT NULL,
    status character varying(20) DEFAULT 'pendente'::character varying,
    payment_id text,
    payment_method text,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP
);


--
-- Name: pessoas; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.pessoas (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    nome text NOT NULL,
    email text NOT NULL,
    whatsapp text,
    origem text DEFAULT 'site'::text,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP
);


--
-- Name: planos_clube; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.planos_clube (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    nome character varying(100) NOT NULL,
    descricao text,
    preco numeric(10,2) NOT NULL,
    ciclo character varying(20) NOT NULL,
    beneficios text,
    ativo boolean DEFAULT true,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP
);


--
-- Name: ranking_contribuicoes_empresas; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.ranking_contribuicoes_empresas (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    empresa_nome text NOT NULL,
    empresa_documento text,
    tipo_ranking text NOT NULL,
    item_id uuid NOT NULL,
    item_nome text,
    categoria_item text,
    quantidade numeric(12,2) NOT NULL,
    unidade text,
    pontos_por_unidade numeric(12,2),
    pontos_total numeric(14,2),
    status text DEFAULT 'aprovado'::text NOT NULL,
    data_contribuicao date DEFAULT CURRENT_DATE NOT NULL,
    observacao text,
    referencia_evento text,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT ranking_contribuicoes_empresas_quantidade_check CHECK ((quantidade > (0)::numeric)),
    CONSTRAINT ranking_contribuicoes_empresas_status_check CHECK ((status = ANY (ARRAY['pendente'::text, 'aprovado'::text, 'recusado'::text, 'cancelado'::text]))),
    CONSTRAINT ranking_contribuicoes_empresas_tipo_ranking_check CHECK ((tipo_ranking = ANY (ARRAY['cota-alimentacao'::text, 'cota-racao'::text, 'permuta-evento'::text, 'empresa-geral'::text])))
);


--
-- Name: ranking_empresas_contribuicoes_resumo; Type: VIEW; Schema: public; Owner: -
--

CREATE VIEW public.ranking_empresas_contribuicoes_resumo AS
 SELECT empresa_nome,
    empresa_documento,
    tipo_ranking,
    count(*) FILTER (WHERE (status = 'aprovado'::text)) AS total_registros_aprovados,
    COALESCE(sum(quantidade) FILTER (WHERE (status = 'aprovado'::text)), (0)::numeric) AS quantidade_total,
    COALESCE(sum(pontos_total) FILTER (WHERE (status = 'aprovado'::text)), (0)::numeric) AS pontos_total,
    string_agg(DISTINCT categoria_item, ', '::text ORDER BY categoria_item) FILTER (WHERE (status = 'aprovado'::text)) AS categorias_apoiadas,
    max(data_contribuicao) FILTER (WHERE (status = 'aprovado'::text)) AS ultima_contribuicao
   FROM public.ranking_contribuicoes_empresas
  GROUP BY empresa_nome, empresa_documento, tipo_ranking;


--
-- Name: ranking_cota_alimentacao; Type: VIEW; Schema: public; Owner: -
--

CREATE VIEW public.ranking_cota_alimentacao AS
 SELECT row_number() OVER (ORDER BY pontos_total DESC, quantidade_total DESC, empresa_nome) AS posicao,
    empresa_nome,
    empresa_documento,
    total_registros_aprovados,
    quantidade_total,
    pontos_total,
    categorias_apoiadas,
    ultima_contribuicao
   FROM public.ranking_empresas_contribuicoes_resumo
  WHERE (tipo_ranking = 'cota-alimentacao'::text)
  ORDER BY pontos_total DESC, quantidade_total DESC, empresa_nome;


--
-- Name: ranking_cota_racao; Type: VIEW; Schema: public; Owner: -
--

CREATE VIEW public.ranking_cota_racao AS
 SELECT row_number() OVER (ORDER BY pontos_total DESC, quantidade_total DESC, empresa_nome) AS posicao,
    empresa_nome,
    empresa_documento,
    total_registros_aprovados,
    quantidade_total,
    pontos_total,
    categorias_apoiadas,
    ultima_contribuicao
   FROM public.ranking_empresas_contribuicoes_resumo
  WHERE (tipo_ranking = 'cota-racao'::text)
  ORDER BY pontos_total DESC, quantidade_total DESC, empresa_nome;


--
-- Name: ranking_pontuacoes; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.ranking_pontuacoes (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    usuario_id uuid,
    participante_nome text NOT NULL,
    participante_documento text,
    participante_email text,
    participante_telefone text,
    categoria text DEFAULT 'pessoa-fisica'::text NOT NULL,
    origem text DEFAULT 'automatico'::text NOT NULL,
    tipo_acao text NOT NULL,
    descricao text NOT NULL,
    pontos integer NOT NULL,
    quantidade numeric(12,2) DEFAULT 1 NOT NULL,
    multiplicador numeric(12,2) DEFAULT 1 NOT NULL,
    referencia_tabela text,
    referencia_id text,
    external_reference text,
    payment_id text,
    status text DEFAULT 'aprovado'::text NOT NULL,
    aprovado boolean DEFAULT true NOT NULL,
    validado_por uuid,
    validado_em timestamp with time zone,
    observacao text,
    metadata jsonb DEFAULT '{}'::jsonb NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    participante_tipo text DEFAULT 'pessoa_fisica'::text,
    valor numeric DEFAULT 0,
    criado_em timestamp with time zone DEFAULT now(),
    data_pontuacao timestamp with time zone DEFAULT now(),
    CONSTRAINT ranking_pontuacoes_categoria_check CHECK ((categoria = ANY (ARRAY['pessoa-fisica'::text, 'empresa'::text]))),
    CONSTRAINT ranking_pontuacoes_origem_check CHECK ((origem = ANY (ARRAY['automatico'::text, 'manual'::text]))),
    CONSTRAINT ranking_pontuacoes_status_check CHECK ((status = ANY (ARRAY['pendente'::text, 'aprovado'::text, 'recusado'::text, 'cancelado'::text])))
);


--
-- Name: TABLE ranking_pontuacoes; Type: COMMENT; Schema: public; Owner: -
--

COMMENT ON TABLE public.ranking_pontuacoes IS 'Tabela central de pontuações do Ranking do Bem da Hot Dogueres. Registra pontos automáticos e manuais.';


--
-- Name: COLUMN ranking_pontuacoes.usuario_id; Type: COMMENT; Schema: public; Owner: -
--

COMMENT ON COLUMN public.ranking_pontuacoes.usuario_id IS 'ID do usuário/participante, quando existir relação com tabela de usuários.';


--
-- Name: COLUMN ranking_pontuacoes.participante_nome; Type: COMMENT; Schema: public; Owner: -
--

COMMENT ON COLUMN public.ranking_pontuacoes.participante_nome IS 'Nome exibido no ranking.';


--
-- Name: COLUMN ranking_pontuacoes.participante_documento; Type: COMMENT; Schema: public; Owner: -
--

COMMENT ON COLUMN public.ranking_pontuacoes.participante_documento IS 'CPF ou CNPJ, preferencialmente salvo apenas com números.';


--
-- Name: COLUMN ranking_pontuacoes.categoria; Type: COMMENT; Schema: public; Owner: -
--

COMMENT ON COLUMN public.ranking_pontuacoes.categoria IS 'pessoa-fisica ou empresa.';


--
-- Name: COLUMN ranking_pontuacoes.origem; Type: COMMENT; Schema: public; Owner: -
--

COMMENT ON COLUMN public.ranking_pontuacoes.origem IS 'automatico para pontos gerados pelo sistema; manual para pontos lançados pela equipe.';


--
-- Name: COLUMN ranking_pontuacoes.tipo_acao; Type: COMMENT; Schema: public; Owner: -
--

COMMENT ON COLUMN public.ranking_pontuacoes.tipo_acao IS 'Exemplos: ingresso, camisa, kit, livro, clube_membro, voluntariado, doacao_manual, patrocinio.';


--
-- Name: COLUMN ranking_pontuacoes.pontos; Type: COMMENT; Schema: public; Owner: -
--

COMMENT ON COLUMN public.ranking_pontuacoes.pontos IS 'Quantidade de pontos atribuídos à ação.';


--
-- Name: COLUMN ranking_pontuacoes.referencia_tabela; Type: COMMENT; Schema: public; Owner: -
--

COMMENT ON COLUMN public.ranking_pontuacoes.referencia_tabela IS 'Tabela de origem da pontuação. Exemplo: pedidos, compras_ingressos, membros_clube.';


--
-- Name: COLUMN ranking_pontuacoes.referencia_id; Type: COMMENT; Schema: public; Owner: -
--

COMMENT ON COLUMN public.ranking_pontuacoes.referencia_id IS 'ID do registro de origem.';


--
-- Name: COLUMN ranking_pontuacoes.external_reference; Type: COMMENT; Schema: public; Owner: -
--

COMMENT ON COLUMN public.ranking_pontuacoes.external_reference IS 'Referência externa usada em pagamentos, quando houver.';


--
-- Name: COLUMN ranking_pontuacoes.metadata; Type: COMMENT; Schema: public; Owner: -
--

COMMENT ON COLUMN public.ranking_pontuacoes.metadata IS 'Dados extras da pontuação, compra, campanha ou validação.';


--
-- Name: usuarios; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.usuarios (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    auth_id uuid,
    nome text NOT NULL,
    email text NOT NULL,
    telefone text,
    cpf text,
    avatar_url text,
    tipo text DEFAULT 'comprador'::text,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    whatsapp text,
    cnpj text,
    documento text,
    cidade text,
    perfil text,
    origem text,
    destaque text,
    pontos integer DEFAULT 0,
    responsavel text,
    nome_empresa text,
    autoriza_uso_nome_imagem boolean DEFAULT false,
    autorizacao_imagem_nome boolean DEFAULT false,
    texto_autorizacao text,
    data_autorizacao timestamp with time zone,
    origem_autorizacao text,
    atualizado_em timestamp with time zone,
    estado text,
    razao_social text,
    nome_responsavel text,
    telefone_responsavel text,
    tipo_pessoa text,
    autorizou_ranking boolean DEFAULT false,
    autorizou_uso_nome boolean DEFAULT false,
    autorizou_uso_imagem boolean DEFAULT false,
    autorizacao_nome_imagem boolean DEFAULT false,
    status_ranking text DEFAULT 'ativo'::text,
    origem_cadastro text DEFAULT 'ranking_do_bem'::text,
    metadata jsonb DEFAULT '{}'::jsonb
);


--
-- Name: ranking_do_bem; Type: VIEW; Schema: public; Owner: -
--

CREATE VIEW public.ranking_do_bem AS
 WITH base AS (
         SELECT COALESCE((rp.usuario_id)::text, lower(rp.participante_email), rp.participante_documento, (rp.id)::text) AS chave_participante,
            (min((rp.usuario_id)::text))::uuid AS usuario_id,
            COALESCE(max(NULLIF(rp.participante_nome, ''::text)), max(NULLIF(u.nome, ''::text)), 'Participante'::text) AS usuario_nome,
            COALESCE(max(NULLIF(rp.participante_email, ''::text)), max(NULLIF(u.email, ''::text))) AS usuario_email,
            COALESCE(max(NULLIF(rp.participante_telefone, ''::text)), max(NULLIF(u.telefone, ''::text)), max(NULLIF(u.whatsapp, ''::text))) AS usuario_telefone,
                CASE
                    WHEN bool_or(((rp.categoria = 'empresa'::text) OR (rp.participante_tipo = 'empresa'::text) OR (u.perfil = 'empresa'::text) OR (u.tipo = 'empresa'::text) OR (rp.descricao ~~* '%empresa%'::text))) THEN 'empresa'::text
                    ELSE 'pessoa_fisica'::text
                END AS participante_tipo,
            COALESCE(max(NULLIF(u.cidade, ''::text)), max(NULLIF((rp.metadata ->> 'cidade'::text), ''::text))) AS cidade,
            sum(COALESCE(rp.pontos, 0)) AS pontos,
            count(rp.id) AS total_acoes,
            max(COALESCE(rp.data_pontuacao, rp.created_at, rp.updated_at)) AS ultima_pontuacao,
            min(COALESCE(rp.data_pontuacao, rp.created_at, rp.updated_at)) AS primeira_pontuacao
           FROM (public.ranking_pontuacoes rp
             LEFT JOIN public.usuarios u ON ((u.id = rp.usuario_id)))
          WHERE ((COALESCE(rp.status, 'aprovado'::text) = 'aprovado'::text) AND (COALESCE(rp.aprovado, true) = true))
          GROUP BY COALESCE((rp.usuario_id)::text, lower(rp.participante_email), rp.participante_documento, (rp.id)::text)
        )
 SELECT row_number() OVER (ORDER BY pontos DESC, ultima_pontuacao, usuario_nome) AS posicao,
    usuario_id,
    usuario_nome,
    usuario_email,
    usuario_telefone,
    participante_tipo,
    cidade,
    pontos,
    total_acoes,
    primeira_pontuacao,
    ultima_pontuacao
   FROM base;


--
-- Name: ranking_do_bem_resumo; Type: VIEW; Schema: public; Owner: -
--

CREATE VIEW public.ranking_do_bem_resumo AS
 SELECT COALESCE((usuario_id)::text, participante_documento, participante_email, participante_nome) AS participante_chave,
    usuario_id,
    participante_nome,
    participante_documento,
    participante_email,
    participante_telefone,
    categoria,
    sum(
        CASE
            WHEN ((status = 'aprovado'::text) AND (aprovado = true)) THEN pontos
            ELSE 0
        END) AS pontos_total,
    count(*) FILTER (WHERE ((status = 'aprovado'::text) AND (aprovado = true))) AS total_acoes_aprovadas,
    max(created_at) AS ultima_pontuacao_em
   FROM public.ranking_pontuacoes
  GROUP BY COALESCE((usuario_id)::text, participante_documento, participante_email, participante_nome), usuario_id, participante_nome, participante_documento, participante_email, participante_telefone, categoria;


--
-- Name: ranking_do_bem_geral; Type: VIEW; Schema: public; Owner: -
--

CREATE VIEW public.ranking_do_bem_geral AS
 SELECT row_number() OVER (ORDER BY pontos_total DESC, total_acoes_aprovadas DESC, ultima_pontuacao_em) AS posicao,
    participante_chave,
    usuario_id,
    participante_nome,
    participante_documento,
    participante_email,
    participante_telefone,
    categoria,
    pontos_total,
    total_acoes_aprovadas,
    ultima_pontuacao_em
   FROM public.ranking_do_bem_resumo
  WHERE (pontos_total > 0);


--
-- Name: ranking_itens_pontuacao; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.ranking_itens_pontuacao (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    slug text NOT NULL,
    tipo_ranking text NOT NULL,
    categoria_item text NOT NULL,
    nome text NOT NULL,
    unidade text NOT NULL,
    pontos_por_unidade numeric(12,2) NOT NULL,
    sugestao_minima numeric(12,2),
    ativo boolean DEFAULT true NOT NULL,
    observacao text,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT ranking_itens_pontuacao_pontos_por_unidade_check CHECK ((pontos_por_unidade >= (0)::numeric)),
    CONSTRAINT ranking_itens_pontuacao_tipo_ranking_check CHECK ((tipo_ranking = ANY (ARRAY['cota-alimentacao'::text, 'cota-racao'::text, 'permuta-evento'::text, 'empresa-geral'::text])))
);


--
-- Name: ranking_itens_pontuacao_ativos; Type: VIEW; Schema: public; Owner: -
--

CREATE VIEW public.ranking_itens_pontuacao_ativos AS
 SELECT id,
    slug,
    tipo_ranking,
    categoria_item,
    nome,
    unidade,
    pontos_por_unidade,
    sugestao_minima,
    observacao
   FROM public.ranking_itens_pontuacao
  WHERE (ativo = true)
  ORDER BY tipo_ranking, categoria_item, nome;


--
-- Name: ranking_permuta_evento; Type: VIEW; Schema: public; Owner: -
--

CREATE VIEW public.ranking_permuta_evento AS
 SELECT row_number() OVER (ORDER BY pontos_total DESC, quantidade_total DESC, empresa_nome) AS posicao,
    empresa_nome,
    empresa_documento,
    total_registros_aprovados,
    quantidade_total,
    pontos_total,
    categorias_apoiadas,
    ultima_contribuicao
   FROM public.ranking_empresas_contribuicoes_resumo
  WHERE (tipo_ranking = 'permuta-evento'::text)
  ORDER BY pontos_total DESC, quantidade_total DESC, empresa_nome;


--
-- Name: ranking_pontuacoes_detalhadas; Type: VIEW; Schema: public; Owner: -
--

CREATE VIEW public.ranking_pontuacoes_detalhadas AS
 SELECT rp.id,
    rp.usuario_id,
    COALESCE(rp.participante_nome, u.nome) AS usuario_nome,
    COALESCE(rp.participante_email, u.email) AS usuario_email,
    COALESCE(rp.participante_telefone, u.telefone, u.whatsapp) AS usuario_telefone,
    COALESCE(rp.participante_tipo,
        CASE
            WHEN ((rp.categoria = 'empresa'::text) OR (u.perfil = 'empresa'::text) OR (u.tipo = 'empresa'::text)) THEN 'empresa'::text
            ELSE 'pessoa_fisica'::text
        END) AS participante_tipo,
    rp.origem,
    rp.tipo_acao,
    rp.descricao,
    COALESCE(rp.pontos, 0) AS pontos,
    COALESCE(rp.status, 'aprovado'::text) AS status,
    COALESCE(rp.data_pontuacao, rp.created_at, rp.updated_at) AS data_pontuacao,
    rp.metadata
   FROM (public.ranking_pontuacoes rp
     LEFT JOIN public.usuarios u ON ((u.id = rp.usuario_id)));


--
-- Name: users; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.users (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    email text NOT NULL,
    name text,
    avatar_url text,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP
);


--
-- Name: usuario_colecao; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.usuario_colecao (
    id uuid DEFAULT extensions.uuid_generate_v4() NOT NULL,
    usuario_id uuid,
    evento_id uuid,
    tem_modelo_1 boolean DEFAULT false,
    tem_modelo_2 boolean DEFAULT false,
    tem_modelo_3 boolean DEFAULT false,
    tem_modelo_4 boolean DEFAULT false,
    tem_modelo_5 boolean DEFAULT false,
    total_ingressos integer DEFAULT 0,
    colecao_completa boolean DEFAULT false,
    created_at timestamp(6) without time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp(6) without time zone DEFAULT CURRENT_TIMESTAMP
);


--
-- Name: usuarios_colecao; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.usuarios_colecao (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    usuario_id uuid,
    compra_id uuid,
    evento_id uuid,
    ingresso_id uuid,
    codigo_ingresso text,
    qr_code text,
    usado boolean DEFAULT false,
    data_uso timestamp(6) with time zone,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP
);


--
-- Name: v_ranking_do_bem; Type: VIEW; Schema: public; Owner: -
--

CREATE VIEW public.v_ranking_do_bem AS
 SELECT posicao,
    usuario_id,
    usuario_nome,
    usuario_email,
    usuario_telefone,
    participante_tipo,
    cidade,
    pontos,
    total_acoes,
    primeira_pontuacao,
    ultima_pontuacao
   FROM public.ranking_do_bem;


--
-- Name: vendas; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.vendas (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    evento_id uuid,
    compra_id uuid,
    vendedor_id uuid,
    valor_bruto numeric(10,2) NOT NULL,
    taxa_plataforma numeric(10,2) DEFAULT 0,
    valor_liquido numeric(10,2) NOT NULL,
    status text DEFAULT 'pendente'::text,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP
);


--
-- Name: messages; Type: TABLE; Schema: realtime; Owner: -
--

CREATE TABLE realtime.messages (
    topic text NOT NULL,
    extension text NOT NULL,
    payload jsonb,
    event text,
    private boolean DEFAULT false,
    updated_at timestamp without time zone DEFAULT timezone('utc'::text, clock_timestamp()) NOT NULL,
    inserted_at timestamp without time zone DEFAULT timezone('utc'::text, clock_timestamp()) NOT NULL,
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    binary_payload bytea,
    skip_broadcast boolean DEFAULT false NOT NULL,
    expires_at timestamp without time zone
)
PARTITION BY RANGE (inserted_at);


--
-- Name: schema_migrations; Type: TABLE; Schema: realtime; Owner: -
--

CREATE TABLE realtime.schema_migrations (
    version bigint NOT NULL,
    inserted_at timestamp(0) without time zone
);


--
-- Name: subscription; Type: TABLE; Schema: realtime; Owner: -
--

CREATE TABLE realtime.subscription (
    id bigint NOT NULL,
    subscription_id uuid NOT NULL,
    entity regclass NOT NULL,
    filters realtime.user_defined_filter[] DEFAULT '{}'::realtime.user_defined_filter[] NOT NULL,
    claims jsonb NOT NULL,
    claims_role regrole GENERATED ALWAYS AS (realtime.to_regrole((claims ->> 'role'::text))) STORED NOT NULL,
    created_at timestamp without time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
    action_filter text DEFAULT '*'::text,
    selected_columns text[],
    CONSTRAINT subscription_action_filter_check CHECK ((action_filter = ANY (ARRAY['*'::text, 'INSERT'::text, 'UPDATE'::text, 'DELETE'::text])))
);


--
-- Name: subscription_id_seq; Type: SEQUENCE; Schema: realtime; Owner: -
--

ALTER TABLE realtime.subscription ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME realtime.subscription_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: bucket_lifecycle_states; Type: TABLE; Schema: storage; Owner: -
--

CREATE TABLE storage.bucket_lifecycle_states (
    bucket_id text NOT NULL,
    generation uuid,
    next_run_at timestamp with time zone,
    claim_id uuid,
    claim_until timestamp with time zone,
    continuation jsonb,
    last_started_at timestamp with time zone,
    last_completed_at timestamp with time zone,
    last_success_at timestamp with time zone,
    last_result jsonb,
    failure_count integer DEFAULT 0 NOT NULL,
    last_error jsonb,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT bucket_lifecycle_continuation_object_check CHECK (((continuation IS NULL) OR (jsonb_typeof(continuation) = 'object'::text))),
    CONSTRAINT bucket_lifecycle_failure_count_check CHECK ((failure_count >= 0)),
    CONSTRAINT bucket_lifecycle_last_result_object_check CHECK (((last_result IS NULL) OR (jsonb_typeof(last_result) = 'object'::text))),
    CONSTRAINT bucket_lifecycle_recovery_due_check CHECK (((next_run_at IS NOT NULL) OR (NOT jsonb_path_exists(COALESCE(continuation, '{}'::jsonb), '$."batch"."inFlight"'::jsonpath))))
);


--
-- Name: buckets; Type: TABLE; Schema: storage; Owner: -
--

CREATE TABLE storage.buckets (
    id text NOT NULL,
    name text NOT NULL,
    owner uuid,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now(),
    public boolean DEFAULT false,
    avif_autodetection boolean DEFAULT false,
    file_size_limit bigint,
    allowed_mime_types text[],
    owner_id text,
    type storage.buckettype DEFAULT 'STANDARD'::storage.buckettype NOT NULL,
    versioning_status text DEFAULT 'DISABLED'::text NOT NULL,
    lifecycle_configuration jsonb,
    lifecycle_configuration_generation uuid,
    CONSTRAINT buckets_lifecycle_configuration_pair_check CHECK (((lifecycle_configuration IS NULL) = (lifecycle_configuration_generation IS NULL))),
    CONSTRAINT buckets_lifecycle_configuration_shape_check CHECK (((lifecycle_configuration IS NULL) OR ((jsonb_typeof(lifecycle_configuration) = 'object'::text) AND (lifecycle_configuration ? 'rules'::text) AND
CASE
    WHEN (jsonb_typeof((lifecycle_configuration -> 'rules'::text)) = 'array'::text) THEN ((jsonb_array_length((lifecycle_configuration -> 'rules'::text)) >= 1) AND (jsonb_array_length((lifecycle_configuration -> 'rules'::text)) <= 1000))
    ELSE false
END))),
    CONSTRAINT buckets_lifecycle_configuration_standard_only_check CHECK (((type = 'STANDARD'::storage.buckettype) OR ((lifecycle_configuration IS NULL) AND (lifecycle_configuration_generation IS NULL)))),
    CONSTRAINT buckets_versioning_standard_only_check CHECK (((type = 'STANDARD'::storage.buckettype) OR (versioning_status = 'DISABLED'::text))),
    CONSTRAINT buckets_versioning_status_check CHECK ((versioning_status = ANY (ARRAY['DISABLED'::text, 'ENABLED'::text, 'SUSPENDED'::text])))
);


--
-- Name: COLUMN buckets.owner; Type: COMMENT; Schema: storage; Owner: -
--

COMMENT ON COLUMN storage.buckets.owner IS 'Field is deprecated, use owner_id instead';


--
-- Name: buckets_analytics; Type: TABLE; Schema: storage; Owner: -
--

CREATE TABLE storage.buckets_analytics (
    name text NOT NULL,
    type storage.buckettype DEFAULT 'ANALYTICS'::storage.buckettype NOT NULL,
    format text DEFAULT 'ICEBERG'::text NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    deleted_at timestamp with time zone
);


--
-- Name: buckets_vectors; Type: TABLE; Schema: storage; Owner: -
--

CREATE TABLE storage.buckets_vectors (
    id text NOT NULL,
    type storage.buckettype DEFAULT 'VECTOR'::storage.buckettype NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: lifecycle_abandoned_artifacts; Type: TABLE; Schema: storage; Owner: -
--

CREATE TABLE storage.lifecycle_abandoned_artifacts (
    bucket_id text NOT NULL,
    key text NOT NULL,
    name text NOT NULL,
    version text,
    attempted_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: migrations; Type: TABLE; Schema: storage; Owner: -
--

CREATE TABLE storage.migrations (
    id integer NOT NULL,
    name character varying(100) NOT NULL,
    hash character varying(40) NOT NULL,
    executed_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


--
-- Name: objects; Type: TABLE; Schema: storage; Owner: -
--

CREATE TABLE storage.objects (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    bucket_id text,
    name text,
    owner uuid,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now(),
    last_accessed_at timestamp with time zone DEFAULT now(),
    metadata jsonb,
    path_tokens text[] GENERATED ALWAYS AS (string_to_array(name, '/'::text)) STORED,
    version text,
    owner_id text,
    user_metadata jsonb,
    archived_at timestamp with time zone,
    is_delete_marker boolean DEFAULT false NOT NULL,
    is_versioned boolean DEFAULT false NOT NULL
);


--
-- Name: COLUMN objects.owner; Type: COMMENT; Schema: storage; Owner: -
--

COMMENT ON COLUMN storage.objects.owner IS 'Field is deprecated, use owner_id instead';


--
-- Name: s3_multipart_uploads; Type: TABLE; Schema: storage; Owner: -
--

CREATE TABLE storage.s3_multipart_uploads (
    id text NOT NULL,
    in_progress_size bigint DEFAULT 0 NOT NULL,
    upload_signature text NOT NULL,
    bucket_id text NOT NULL,
    key text NOT NULL COLLATE pg_catalog."C",
    version text NOT NULL,
    owner_id text,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    user_metadata jsonb,
    metadata jsonb
);


--
-- Name: s3_multipart_uploads_parts; Type: TABLE; Schema: storage; Owner: -
--

CREATE TABLE storage.s3_multipart_uploads_parts (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    upload_id text NOT NULL,
    size bigint DEFAULT 0 NOT NULL,
    part_number integer NOT NULL,
    bucket_id text NOT NULL,
    key text NOT NULL COLLATE pg_catalog."C",
    etag text NOT NULL,
    owner_id text,
    version text NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: vector_indexes; Type: TABLE; Schema: storage; Owner: -
--

CREATE TABLE storage.vector_indexes (
    id text DEFAULT gen_random_uuid() NOT NULL,
    name text NOT NULL COLLATE pg_catalog."C",
    bucket_id text NOT NULL,
    data_type text NOT NULL,
    dimension integer NOT NULL,
    distance_metric text NOT NULL,
    metadata_configuration jsonb,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: refresh_tokens id; Type: DEFAULT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.refresh_tokens ALTER COLUMN id SET DEFAULT nextval('auth.refresh_tokens_id_seq'::regclass);


--
-- Data for Name: audit_log_entries; Type: TABLE DATA; Schema: auth; Owner: -
--

COPY auth.audit_log_entries (instance_id, id, payload, created_at, ip_address) FROM stdin;
\.


--
-- Data for Name: custom_oauth_providers; Type: TABLE DATA; Schema: auth; Owner: -
--

COPY auth.custom_oauth_providers (id, provider_type, identifier, name, client_id, client_secret, acceptable_client_ids, scopes, pkce_enabled, attribute_mapping, authorization_params, enabled, email_optional, issuer, discovery_url, skip_nonce_check, cached_discovery, discovery_cached_at, authorization_url, token_url, userinfo_url, jwks_uri, created_at, updated_at, custom_claims_allowlist, client_auth_method, client_assertion_audience) FROM stdin;
\.


--
-- Data for Name: flow_state; Type: TABLE DATA; Schema: auth; Owner: -
--

COPY auth.flow_state (id, user_id, auth_code, code_challenge_method, code_challenge, provider_type, provider_access_token, provider_refresh_token, created_at, updated_at, authentication_method, auth_code_issued_at, invite_token, referrer, oauth_client_state_id, linking_target_id, email_optional) FROM stdin;
\.


--
-- Data for Name: identities; Type: TABLE DATA; Schema: auth; Owner: -
--

COPY auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at, id) FROM stdin;
ea23989d-2408-4b5f-99bf-a1dbbb577abd	ea23989d-2408-4b5f-99bf-a1dbbb577abd	{"cpf": "83040374591", "sub": "ea23989d-2408-4b5f-99bf-a1dbbb577abd", "nome": "Fábio Fonseca Santos", "email": "quemtal4@gmail.com", "telefone": "79981314109", "email_verified": true, "phone_verified": false}	email	2026-05-04 14:44:47.543654+00	2026-05-04 14:44:47.544273+00	2026-05-04 14:44:47.544273+00	a649263f-2608-4e35-8184-7a233001e1ab
bf86d72a-8d22-4695-939a-7af4b6b0f176	bf86d72a-8d22-4695-939a-7af4b6b0f176	{"cpf": "83040374591", "sub": "bf86d72a-8d22-4695-939a-7af4b6b0f176", "nome": "Fábio Fonseca Santos", "email": "fabiofonsecasantos@hotmail.com", "telefone": "74633518844", "email_verified": false, "phone_verified": false}	email	2026-05-04 22:33:24.465231+00	2026-05-04 22:33:24.465312+00	2026-05-04 22:33:24.465312+00	3db7b28b-e40c-4393-a95d-a6dfd846216d
\.


--
-- Data for Name: instances; Type: TABLE DATA; Schema: auth; Owner: -
--

COPY auth.instances (id, uuid, raw_base_config, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: mfa_amr_claims; Type: TABLE DATA; Schema: auth; Owner: -
--

COPY auth.mfa_amr_claims (session_id, created_at, updated_at, authentication_method, id) FROM stdin;
e7561090-5449-4a46-ac94-9fbc0a7c47f4	2026-05-04 22:33:24.499199+00	2026-05-04 22:33:24.499199+00	password	d666cbd1-d01d-43c1-8b57-1ea179d234cb
022d239b-453f-4ba2-816d-8a6cea09d7bb	2026-05-04 22:35:06.328891+00	2026-05-04 22:35:06.328891+00	password	74eeeff9-d301-43ef-abe4-41aacea4a9c0
749817fa-dd47-4acf-8703-eb04bb226f4e	2026-05-04 22:35:35.219405+00	2026-05-04 22:35:35.219405+00	password	fa5b13f7-97a2-47de-a775-31e29f34d74b
ed294538-8ee7-4598-a627-4f0613410362	2026-05-04 22:35:37.261114+00	2026-05-04 22:35:37.261114+00	password	d744ee99-a5d0-46bd-a896-0d7c4ea40933
f8a158c2-dd46-40ae-9ddc-006c5a05e01b	2026-05-04 22:35:38.376724+00	2026-05-04 22:35:38.376724+00	password	9b4636e1-3d0b-414e-810e-3a976a8ad8e8
9d9eda3b-9768-4e27-a7bc-ecc98ad87572	2026-05-04 22:36:25.241081+00	2026-05-04 22:36:25.241081+00	password	b4cef027-259f-4e3c-85f6-76a41f92ea80
34444c66-ed21-4105-a164-0ce82c95d759	2026-05-04 22:37:31.927343+00	2026-05-04 22:37:31.927343+00	password	c9fde250-8ef2-4bbd-b22a-28d4b0898a17
f08a197a-6ff6-400a-953b-5102518d7ee9	2026-11-29 15:27:41.310632+00	2026-11-29 15:27:41.310632+00	password	0aa238a3-86cc-424c-a2ad-0811d74b3012
4e303c2d-6809-45dc-9912-1d2b23112cb4	2026-11-29 20:51:37.344803+00	2026-11-29 20:51:37.344803+00	password	0aa3a96f-0dc7-4e94-9570-dbfa3d7c96dc
915f920e-f24c-4a8c-9b0d-f1b5ae977a37	2026-11-29 21:11:42.144327+00	2026-11-29 21:11:42.144327+00	password	c1b760c8-08df-4db9-8c6a-60f5df79f324
68e6dc6f-ea15-479c-aac5-22189ccae703	2026-11-30 03:31:34.937174+00	2026-11-30 03:31:34.937174+00	password	ca6fa157-0321-4d7f-8b13-b0a4deede685
226a3fac-f0f2-419a-8a46-97dab44d4dc1	2026-12-09 15:57:42.860707+00	2026-12-09 15:57:42.860707+00	password	2ff5fae7-c8ed-456f-a3c2-1123c9e7a5ea
\.


--
-- Data for Name: mfa_challenges; Type: TABLE DATA; Schema: auth; Owner: -
--

COPY auth.mfa_challenges (id, factor_id, created_at, verified_at, ip_address, otp_code, web_authn_session_data) FROM stdin;
\.


--
-- Data for Name: mfa_factors; Type: TABLE DATA; Schema: auth; Owner: -
--

COPY auth.mfa_factors (id, user_id, friendly_name, factor_type, status, created_at, updated_at, secret, phone, last_challenged_at, web_authn_credential, web_authn_aaguid, last_webauthn_challenge_data) FROM stdin;
\.


--
-- Data for Name: mfa_recovery_code_sets; Type: TABLE DATA; Schema: auth; Owner: -
--

COPY auth.mfa_recovery_code_sets (id, user_id, mfa_factor_id, failed_verification_count, verification_locked_until, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: mfa_recovery_codes; Type: TABLE DATA; Schema: auth; Owner: -
--

COPY auth.mfa_recovery_codes (id, mfa_recovery_code_set_id, code_hash, consumed_at, created_at) FROM stdin;
\.


--
-- Data for Name: oauth_authorizations; Type: TABLE DATA; Schema: auth; Owner: -
--

COPY auth.oauth_authorizations (id, authorization_id, client_id, user_id, redirect_uri, scope, state, resource, code_challenge, code_challenge_method, response_type, status, authorization_code, created_at, expires_at, approved_at, nonce) FROM stdin;
\.


--
-- Data for Name: oauth_client_states; Type: TABLE DATA; Schema: auth; Owner: -
--

COPY auth.oauth_client_states (id, provider_type, code_verifier, created_at) FROM stdin;
\.


--
-- Data for Name: oauth_clients; Type: TABLE DATA; Schema: auth; Owner: -
--

COPY auth.oauth_clients (id, client_secret_hash, registration_type, redirect_uris, grant_types, client_name, client_uri, logo_uri, created_at, updated_at, deleted_at, client_type, token_endpoint_auth_method) FROM stdin;
\.


--
-- Data for Name: oauth_consents; Type: TABLE DATA; Schema: auth; Owner: -
--

COPY auth.oauth_consents (id, user_id, client_id, scopes, granted_at, revoked_at) FROM stdin;
\.


--
-- Data for Name: one_time_tokens; Type: TABLE DATA; Schema: auth; Owner: -
--

COPY auth.one_time_tokens (id, user_id, token_type, token_hash, relates_to, created_at, updated_at, expires_at, link_token_hash) FROM stdin;
\.


--
-- Data for Name: refresh_tokens; Type: TABLE DATA; Schema: auth; Owner: -
--

COPY auth.refresh_tokens (instance_id, id, token, user_id, revoked, created_at, updated_at, parent, session_id) FROM stdin;
00000000-0000-0000-0000-000000000000	56	fqy7dszkmjqz	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-02 23:04:50.039793+00	2026-12-03 00:16:36.729743+00	yhktznpabtjb	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	2	vx3d4wwqrt6p	bf86d72a-8d22-4695-939a-7af4b6b0f176	f	2026-05-04 22:33:24.490118+00	2026-05-04 22:33:24.490118+00	\N	e7561090-5449-4a46-ac94-9fbc0a7c47f4
00000000-0000-0000-0000-000000000000	3	h3a6wsvemhqw	bf86d72a-8d22-4695-939a-7af4b6b0f176	f	2026-05-04 22:35:06.322093+00	2026-05-04 22:35:06.322093+00	\N	022d239b-453f-4ba2-816d-8a6cea09d7bb
00000000-0000-0000-0000-000000000000	4	vpp54nkp33fs	bf86d72a-8d22-4695-939a-7af4b6b0f176	f	2026-05-04 22:35:35.217997+00	2026-05-04 22:35:35.217997+00	\N	749817fa-dd47-4acf-8703-eb04bb226f4e
00000000-0000-0000-0000-000000000000	5	urpmrqyjeagp	bf86d72a-8d22-4695-939a-7af4b6b0f176	f	2026-05-04 22:35:37.259601+00	2026-05-04 22:35:37.259601+00	\N	ed294538-8ee7-4598-a627-4f0613410362
00000000-0000-0000-0000-000000000000	6	3vllqh446vb6	bf86d72a-8d22-4695-939a-7af4b6b0f176	f	2026-05-04 22:35:38.375252+00	2026-05-04 22:35:38.375252+00	\N	f8a158c2-dd46-40ae-9ddc-006c5a05e01b
00000000-0000-0000-0000-000000000000	7	selpmioxbsno	bf86d72a-8d22-4695-939a-7af4b6b0f176	f	2026-05-04 22:36:25.239733+00	2026-05-04 22:36:25.239733+00	\N	9d9eda3b-9768-4e27-a7bc-ecc98ad87572
00000000-0000-0000-0000-000000000000	8	5iyjanhhwvw6	bf86d72a-8d22-4695-939a-7af4b6b0f176	t	2026-05-04 22:37:31.923872+00	2026-05-05 00:37:55.952418+00	\N	34444c66-ed21-4105-a164-0ce82c95d759
00000000-0000-0000-0000-000000000000	9	qnv3cndyppaf	bf86d72a-8d22-4695-939a-7af4b6b0f176	f	2026-05-05 00:37:55.958468+00	2026-05-05 00:37:55.958468+00	5iyjanhhwvw6	34444c66-ed21-4105-a164-0ce82c95d759
00000000-0000-0000-0000-000000000000	57	juvdgnfc5g4o	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-03 00:16:36.755892+00	2026-12-03 13:03:13.805676+00	fqy7dszkmjqz	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	58	26bwqdzhoruz	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-03 13:03:13.818924+00	2026-12-03 14:08:34.778217+00	juvdgnfc5g4o	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	59	md5k6m7iz556	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-03 14:08:34.79838+00	2026-12-03 15:09:18.270972+00	26bwqdzhoruz	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	60	4lvr7xe33n4m	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-03 15:09:18.286125+00	2026-12-03 16:11:48.784479+00	md5k6m7iz556	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	61	jqhsbmjeguu3	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-03 16:11:48.808821+00	2026-12-03 17:10:20.457976+00	4lvr7xe33n4m	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	62	a4vgddlxahnw	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-03 17:10:20.475892+00	2026-12-03 22:31:04.273257+00	jqhsbmjeguu3	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	63	wspepwrx6h2s	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-03 22:31:04.284654+00	2026-12-03 23:29:59.349971+00	a4vgddlxahnw	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	64	syn7qper6kwv	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-03 23:29:59.371312+00	2026-12-04 00:33:49.261014+00	wspepwrx6h2s	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	65	2slye67w22rf	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-04 00:33:49.276764+00	2026-12-04 02:13:45.806789+00	syn7qper6kwv	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	66	3gknb2xzgnc3	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-04 02:13:45.827423+00	2026-12-04 14:50:21.638305+00	2slye67w22rf	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	67	abjdfmndarsr	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-04 14:50:21.655168+00	2026-12-04 16:07:16.596909+00	3gknb2xzgnc3	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	68	34bulovlrws3	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-04 16:07:16.617959+00	2026-12-04 17:10:06.822228+00	abjdfmndarsr	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	51	ahsefdc6ahez	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-02 17:42:41.123916+00	2026-12-05 22:20:47.376313+00	33n4kcj4m7or	4e303c2d-6809-45dc-9912-1d2b23112cb4
00000000-0000-0000-0000-000000000000	27	bwus43rappe6	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-11-29 15:27:41.302737+00	2026-11-29 16:34:35.722149+00	\N	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	28	32q76ro46mfh	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-11-29 16:34:35.732889+00	2026-11-29 19:30:03.761233+00	bwus43rappe6	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	30	bevlam5ogjib	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-11-29 20:51:37.311218+00	2026-11-29 22:20:39.704185+00	\N	4e303c2d-6809-45dc-9912-1d2b23112cb4
00000000-0000-0000-0000-000000000000	31	cfhkwbuya56o	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-11-29 21:11:42.135514+00	2026-11-29 23:11:01.509052+00	\N	915f920e-f24c-4a8c-9b0d-f1b5ae977a37
00000000-0000-0000-0000-000000000000	32	mria2uzsvnds	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-11-29 22:20:39.727599+00	2026-11-29 23:33:48.063353+00	bevlam5ogjib	4e303c2d-6809-45dc-9912-1d2b23112cb4
00000000-0000-0000-0000-000000000000	34	ar546x36cj2n	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-11-29 23:33:48.067662+00	2026-11-30 03:20:22.137136+00	mria2uzsvnds	4e303c2d-6809-45dc-9912-1d2b23112cb4
00000000-0000-0000-0000-000000000000	33	dk5ufxaewew2	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-11-29 23:11:01.520804+00	2026-11-30 03:48:28.465975+00	cfhkwbuya56o	915f920e-f24c-4a8c-9b0d-f1b5ae977a37
00000000-0000-0000-0000-000000000000	35	55xiidoypqvr	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-11-30 03:20:22.151216+00	2026-11-30 12:41:34.599083+00	ar546x36cj2n	4e303c2d-6809-45dc-9912-1d2b23112cb4
00000000-0000-0000-0000-000000000000	37	72uq2dyx7sjk	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-11-30 03:48:28.47022+00	2026-11-30 12:53:21.800971+00	dk5ufxaewew2	915f920e-f24c-4a8c-9b0d-f1b5ae977a37
00000000-0000-0000-0000-000000000000	39	d7hdzpmt45dm	ea23989d-2408-4b5f-99bf-a1dbbb577abd	f	2026-11-30 12:53:21.805072+00	2026-11-30 12:53:21.805072+00	72uq2dyx7sjk	915f920e-f24c-4a8c-9b0d-f1b5ae977a37
00000000-0000-0000-0000-000000000000	36	4bipijavsnfp	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-11-30 03:31:34.905003+00	2026-11-30 12:57:01.390989+00	\N	68e6dc6f-ea15-479c-aac5-22189ccae703
00000000-0000-0000-0000-000000000000	38	x77h2gvusqzm	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-11-30 12:41:34.621578+00	2026-11-30 14:48:52.77774+00	55xiidoypqvr	4e303c2d-6809-45dc-9912-1d2b23112cb4
00000000-0000-0000-0000-000000000000	40	fctdmg6m754b	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-11-30 12:57:01.398756+00	2026-11-30 14:54:11.851952+00	4bipijavsnfp	68e6dc6f-ea15-479c-aac5-22189ccae703
00000000-0000-0000-0000-000000000000	42	esohbpiyjf6q	ea23989d-2408-4b5f-99bf-a1dbbb577abd	f	2026-11-30 14:54:11.857087+00	2026-11-30 14:54:11.857087+00	fctdmg6m754b	68e6dc6f-ea15-479c-aac5-22189ccae703
00000000-0000-0000-0000-000000000000	41	ltnd2ex7picg	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-11-30 14:48:52.791656+00	2026-11-30 20:43:10.451349+00	x77h2gvusqzm	4e303c2d-6809-45dc-9912-1d2b23112cb4
00000000-0000-0000-0000-000000000000	43	lbp4zongeduj	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-11-30 20:43:10.463074+00	2026-12-01 02:49:21.722139+00	ltnd2ex7picg	4e303c2d-6809-45dc-9912-1d2b23112cb4
00000000-0000-0000-0000-000000000000	44	m5sdosrumavn	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-01 02:49:21.737342+00	2026-12-01 23:41:48.761515+00	lbp4zongeduj	4e303c2d-6809-45dc-9912-1d2b23112cb4
00000000-0000-0000-0000-000000000000	29	73bx3cpmtq5y	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-11-29 19:30:03.776543+00	2026-12-02 03:56:28.002399+00	32q76ro46mfh	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	46	eg3sxfitkg4j	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-02 03:56:28.015012+00	2026-12-02 13:41:35.253978+00	73bx3cpmtq5y	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	47	hkwmr32bbnqp	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-02 13:41:35.276182+00	2026-12-02 15:17:17.378578+00	eg3sxfitkg4j	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	45	z4edydlgp2sy	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-01 23:41:48.785378+00	2026-12-02 15:21:41.876068+00	m5sdosrumavn	4e303c2d-6809-45dc-9912-1d2b23112cb4
00000000-0000-0000-0000-000000000000	48	hjabub3jklh4	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-02 15:17:17.401428+00	2026-12-02 17:25:20.943403+00	hkwmr32bbnqp	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	49	33n4kcj4m7or	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-02 15:21:41.88232+00	2026-12-02 17:42:41.11873+00	z4edydlgp2sy	4e303c2d-6809-45dc-9912-1d2b23112cb4
00000000-0000-0000-0000-000000000000	50	bjhr7e47d7uf	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-02 17:25:20.963256+00	2026-12-02 18:28:55.480301+00	hjabub3jklh4	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	52	uqgwi4suqbds	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-02 18:28:55.496166+00	2026-12-02 19:31:58.22485+00	bjhr7e47d7uf	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	53	557vla5aoemz	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-02 19:31:58.238044+00	2026-12-02 20:32:59.190881+00	uqgwi4suqbds	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	54	t7flg6vd2nlg	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-02 20:32:59.209323+00	2026-12-02 21:37:36.67843+00	557vla5aoemz	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	55	yhktznpabtjb	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-02 21:37:36.692295+00	2026-12-02 23:04:50.018838+00	t7flg6vd2nlg	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	116	nlaa7ujtclvr	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-14 02:39:45.590759+00	2026-12-17 03:27:25.20861+00	mdxdq4275vkt	226a3fac-f0f2-419a-8a46-97dab44d4dc1
00000000-0000-0000-0000-000000000000	69	i5oad5osm5b4	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-04 17:10:06.840702+00	2026-12-04 23:10:52.323153+00	34bulovlrws3	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	70	c7oqqxxuqwtt	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-04 23:10:52.333576+00	2026-12-05 02:24:19.220788+00	i5oad5osm5b4	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	71	nslkfex6h2iu	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-05 02:24:19.24134+00	2026-12-05 18:59:12.628303+00	c7oqqxxuqwtt	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	72	vz5fq2n5tib2	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-05 18:59:12.648738+00	2026-12-05 20:29:14.427039+00	nslkfex6h2iu	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	74	2tpuff2h4gl5	ea23989d-2408-4b5f-99bf-a1dbbb577abd	f	2026-12-05 22:20:47.397028+00	2026-12-05 22:20:47.397028+00	ahsefdc6ahez	4e303c2d-6809-45dc-9912-1d2b23112cb4
00000000-0000-0000-0000-000000000000	73	hvxppl22bi6f	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-05 20:29:14.445336+00	2026-12-05 23:32:51.567978+00	vz5fq2n5tib2	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	75	j2hv5p7dnxtm	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-05 23:32:51.588056+00	2026-12-06 00:31:23.933774+00	hvxppl22bi6f	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	76	6vtv5tmko6rg	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-06 00:31:23.949692+00	2026-12-06 01:42:13.229471+00	j2hv5p7dnxtm	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	77	q5woslsxuen5	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-06 01:42:13.239201+00	2026-12-06 03:16:26.125093+00	6vtv5tmko6rg	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	78	5lcdxz6b7cki	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-06 03:16:26.134601+00	2026-12-06 04:23:23.443363+00	q5woslsxuen5	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	79	gbg3cq6xfrbr	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-06 04:23:23.459483+00	2026-12-07 04:01:27.986632+00	5lcdxz6b7cki	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	80	p2v4atmwpeh4	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-07 04:01:28.009598+00	2026-12-07 13:11:05.259988+00	gbg3cq6xfrbr	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	81	iwxmqwdj2a4y	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-07 13:11:05.28168+00	2026-12-07 14:10:06.871379+00	p2v4atmwpeh4	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	82	couyoan3ov2t	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-07 14:10:06.893947+00	2026-12-07 16:38:05.765423+00	iwxmqwdj2a4y	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	83	ulsdy47datyj	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-07 16:38:05.786366+00	2026-12-07 19:57:29.751493+00	couyoan3ov2t	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	84	rvph6linrm2m	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-07 19:57:29.77284+00	2026-12-07 20:56:28.531916+00	ulsdy47datyj	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	85	jsjljdnze3er	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-07 20:56:28.553339+00	2026-12-07 21:55:28.592877+00	rvph6linrm2m	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	86	ec7mrmp5zq22	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-07 21:55:28.609692+00	2026-12-07 23:15:31.110432+00	jsjljdnze3er	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	87	pwc3l3g4p5xs	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-07 23:15:31.137962+00	2026-12-08 00:20:37.272341+00	ec7mrmp5zq22	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	88	kfsphi2bdjio	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-08 00:20:37.293192+00	2026-12-08 13:26:39.15862+00	pwc3l3g4p5xs	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	89	zus6xfwfizfz	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-08 13:26:39.176974+00	2026-12-08 14:27:42.096652+00	kfsphi2bdjio	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	90	kbo4avzfzcbm	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-08 14:27:42.109019+00	2026-12-08 15:49:19.950314+00	zus6xfwfizfz	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	91	xixoahxnzc6n	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-08 15:49:19.971986+00	2026-12-08 16:48:21.063634+00	kbo4avzfzcbm	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	92	sa42es6kvi5z	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-08 16:48:21.083513+00	2026-12-08 17:55:37.625579+00	xixoahxnzc6n	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	93	7klfbiv4heir	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-08 17:55:37.640101+00	2026-12-08 18:55:09.321059+00	sa42es6kvi5z	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	94	wins3yoyppea	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-08 18:55:09.333037+00	2026-12-09 15:00:39.940781+00	7klfbiv4heir	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	95	tdunamkwevqp	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-09 15:00:39.958459+00	2026-12-09 16:07:10.346395+00	wins3yoyppea	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	96	rafvxjsk65iv	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-09 15:57:42.834348+00	2026-12-09 21:14:52.014921+00	\N	226a3fac-f0f2-419a-8a46-97dab44d4dc1
00000000-0000-0000-0000-000000000000	97	f7nvlraxzwjf	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-09 16:07:10.351076+00	2026-12-09 23:48:36.218257+00	tdunamkwevqp	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	99	on4knuydosl7	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-09 23:48:36.230263+00	2026-12-10 02:04:23.529061+00	f7nvlraxzwjf	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	100	3txsj2pml6gr	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-10 02:04:23.54902+00	2026-12-10 12:40:16.501022+00	on4knuydosl7	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	101	tv2oarn24ido	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-10 12:40:16.518148+00	2026-12-10 13:48:04.446445+00	3txsj2pml6gr	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	102	ghkbjvxhcsc7	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-10 13:48:04.459171+00	2026-12-10 15:02:00.640015+00	tv2oarn24ido	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	103	cduytwpjaswx	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-10 15:02:00.657684+00	2026-12-10 16:12:51.388896+00	ghkbjvxhcsc7	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	104	fcw3hiviru6b	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-10 16:12:51.4084+00	2026-12-10 17:11:44.797487+00	cduytwpjaswx	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	98	2r4ktalrynvh	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-09 21:14:52.034118+00	2026-12-10 17:19:02.464654+00	rafvxjsk65iv	226a3fac-f0f2-419a-8a46-97dab44d4dc1
00000000-0000-0000-0000-000000000000	105	3plmuq2pq6xc	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-10 17:11:44.820126+00	2026-12-10 18:10:31.855148+00	fcw3hiviru6b	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	107	k6fm3mi463yt	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-10 18:10:31.871748+00	2026-12-11 03:21:03.466113+00	3plmuq2pq6xc	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	106	3uchbk2vj67h	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-10 17:19:02.478627+00	2026-12-11 15:26:31.498895+00	2r4ktalrynvh	226a3fac-f0f2-419a-8a46-97dab44d4dc1
00000000-0000-0000-0000-000000000000	109	t6rdyr6yyaq3	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-11 15:26:31.505443+00	2026-12-12 13:51:18.284568+00	3uchbk2vj67h	226a3fac-f0f2-419a-8a46-97dab44d4dc1
00000000-0000-0000-0000-000000000000	110	4ew3ommk56mg	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-12 13:51:18.298192+00	2026-12-12 17:35:00.207667+00	t6rdyr6yyaq3	226a3fac-f0f2-419a-8a46-97dab44d4dc1
00000000-0000-0000-0000-000000000000	111	wbnvdz5fpulj	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-12 17:35:00.246499+00	2026-12-12 18:54:51.946213+00	4ew3ommk56mg	226a3fac-f0f2-419a-8a46-97dab44d4dc1
00000000-0000-0000-0000-000000000000	112	zhln7oxm5w3d	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-12 18:54:51.963632+00	2026-12-12 23:50:58.338+00	wbnvdz5fpulj	226a3fac-f0f2-419a-8a46-97dab44d4dc1
00000000-0000-0000-0000-000000000000	113	voe4izgl5kva	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-12 23:50:58.356567+00	2026-12-13 03:23:39.042336+00	zhln7oxm5w3d	226a3fac-f0f2-419a-8a46-97dab44d4dc1
00000000-0000-0000-0000-000000000000	114	bz4yhhm3lt3n	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-13 03:23:39.058519+00	2026-12-13 21:00:35.848738+00	voe4izgl5kva	226a3fac-f0f2-419a-8a46-97dab44d4dc1
00000000-0000-0000-0000-000000000000	115	mdxdq4275vkt	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-13 21:00:35.861247+00	2026-12-14 02:39:45.577104+00	bz4yhhm3lt3n	226a3fac-f0f2-419a-8a46-97dab44d4dc1
00000000-0000-0000-0000-000000000000	108	sgs7ptqmwnlv	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-11 03:21:03.487618+00	2026-12-15 21:08:52.814451+00	k6fm3mi463yt	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	117	g6z3trolq7pl	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-15 21:08:52.832914+00	2026-12-15 22:12:57.711857+00	sgs7ptqmwnlv	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	118	c4aehcbnqdee	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-15 22:12:57.728924+00	2026-12-16 03:01:33.940679+00	g6z3trolq7pl	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	128	qn6vurmjbpis	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-17 01:38:28.136975+00	2026-12-17 02:46:38.7751+00	agwuowbmfpjq	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	119	kclnashpsqh3	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-16 03:01:33.960616+00	2026-12-16 13:04:07.530559+00	c4aehcbnqdee	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	130	an45l2d2vcqz	ea23989d-2408-4b5f-99bf-a1dbbb577abd	f	2026-12-17 03:27:25.223452+00	2026-12-17 03:27:25.223452+00	nlaa7ujtclvr	226a3fac-f0f2-419a-8a46-97dab44d4dc1
00000000-0000-0000-0000-000000000000	120	ksadx6oyoj5h	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-16 13:04:07.54362+00	2026-12-16 14:19:14.504812+00	kclnashpsqh3	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	129	eh5zenwyjsoe	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-17 02:46:38.795191+00	2026-12-17 12:59:26.93028+00	qn6vurmjbpis	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	121	unz72n3as2j2	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-16 14:19:14.520141+00	2026-12-16 15:45:48.736067+00	ksadx6oyoj5h	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	122	plhdtfrx3s5t	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-16 15:45:48.749456+00	2026-12-16 16:56:41.069682+00	unz72n3as2j2	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	131	343cubyelocy	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-17 12:59:26.958863+00	2026-12-17 14:03:54.800276+00	eh5zenwyjsoe	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	123	btps2j2xylvt	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-16 16:56:41.076513+00	2026-12-16 17:55:52.105598+00	plhdtfrx3s5t	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	124	uteqc3qfp2tc	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-16 17:55:52.115657+00	2026-12-16 21:58:58.584877+00	btps2j2xylvt	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	132	kchhwfb2ialz	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-17 14:03:54.814198+00	2026-12-17 15:06:50.985608+00	343cubyelocy	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	125	2rjvbbvwthz7	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-16 21:58:58.596272+00	2026-12-16 23:02:40.174093+00	uteqc3qfp2tc	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	126	x5li6h3bbptu	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-16 23:02:40.191073+00	2026-12-17 00:38:29.362273+00	2rjvbbvwthz7	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	133	5ncakhlsesgw	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-17 15:06:51.005572+00	2026-12-17 16:47:09.238812+00	kchhwfb2ialz	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	127	agwuowbmfpjq	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-17 00:38:29.381801+00	2026-12-17 01:38:28.127158+00	x5li6h3bbptu	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	134	z623ecrszmnu	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-17 16:47:09.253792+00	2026-12-17 23:59:55.836474+00	5ncakhlsesgw	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	135	npkp3fmee4tu	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-17 23:59:55.853453+00	2026-12-18 00:58:55.630956+00	z623ecrszmnu	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	136	rgjuf5a56acj	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-18 00:58:55.653859+00	2026-12-18 01:58:12.979764+00	npkp3fmee4tu	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	137	4b7l5xve4vwm	ea23989d-2408-4b5f-99bf-a1dbbb577abd	t	2026-12-18 01:58:12.993283+00	2026-12-18 03:00:35.381387+00	rgjuf5a56acj	f08a197a-6ff6-400a-953b-5102518d7ee9
00000000-0000-0000-0000-000000000000	138	tpk4mbu6kcz5	ea23989d-2408-4b5f-99bf-a1dbbb577abd	f	2026-12-18 03:00:35.399087+00	2026-12-18 03:00:35.399087+00	4b7l5xve4vwm	f08a197a-6ff6-400a-953b-5102518d7ee9
\.


--
-- Data for Name: saml_providers; Type: TABLE DATA; Schema: auth; Owner: -
--

COPY auth.saml_providers (id, sso_provider_id, entity_id, metadata_xml, metadata_url, attribute_mapping, created_at, updated_at, name_id_format, dedicated_scope) FROM stdin;
\.


--
-- Data for Name: saml_relay_states; Type: TABLE DATA; Schema: auth; Owner: -
--

COPY auth.saml_relay_states (id, sso_provider_id, request_id, for_email, redirect_to, created_at, updated_at, flow_state_id) FROM stdin;
\.


--
-- Data for Name: schema_migrations; Type: TABLE DATA; Schema: auth; Owner: -
--

COPY auth.schema_migrations (version) FROM stdin;
20171026211738
20171026211808
20171026211834
20180103212743
20180108183307
20180119214651
20180125194653
00
20210710035447
20210722035447
20210730183235
20210909172000
20210927181326
20211122151130
20211124214934
20211202183645
20220114185221
20220114185340
20220224000811
20220323170000
20220429102000
20220531120530
20220614074223
20220811173540
20221003041349
20221003041400
20221011041400
20221020193600
20221021073300
20221021082433
20221027105023
20221114143122
20221114143410
20221125140132
20221208132122
20221215195500
20221215195800
20221215195900
20230116124310
20230116124412
20230131181311
20230322519590
20230402418590
20230411005111
20230508135423
20230523124323
20230818113222
20230914180801
20231027141322
20231114161723
20231117164230
20240115144230
20240214120130
20240306115329
20240314092811
20240427152123
20240612123726
20240729123726
20240802193726
20240806073726
20241009103726
20250717082212
20250731150234
20250804100000
20250901200500
20250903112500
20250904133000
20250925093508
20251007112900
20251104100000
20251111201300
20251201000000
20260115000000
20260121000000
20260219120000
20260302000000
20260625000000
20260821000000
20260821010000
20260824000000
20260824000001
20260831180000
20260911120000
20261030120000
20261116120000
\.


--
-- Data for Name: scim_tokens; Type: TABLE DATA; Schema: auth; Owner: -
--

COPY auth.scim_tokens (id, sso_provider_id, token_hash, prefix, created_at, expires_at, revoked_at, last_used_at) FROM stdin;
\.


--
-- Data for Name: scim_users; Type: TABLE DATA; Schema: auth; Owner: -
--

COPY auth.scim_users (id, sso_provider_id, user_id, resource, created_at, updated_at, deleted_at) FROM stdin;
\.


--
-- Data for Name: sessions; Type: TABLE DATA; Schema: auth; Owner: -
--

COPY auth.sessions (id, user_id, created_at, updated_at, factor_id, aal, not_after, refreshed_at, user_agent, ip, tag, oauth_client_id, refresh_token_hmac_key, refresh_token_counter, scopes) FROM stdin;
e7561090-5449-4a46-ac94-9fbc0a7c47f4	bf86d72a-8d22-4695-939a-7af4b6b0f176	2026-05-04 22:33:24.482666+00	2026-05-04 22:33:24.482666+00	\N	aal1	\N	\N	Expo/1017756 CFNetwork/3860.500.112 Darwin/25.4.0	181.217.162.3	\N	\N	\N	\N	\N
022d239b-453f-4ba2-816d-8a6cea09d7bb	bf86d72a-8d22-4695-939a-7af4b6b0f176	2026-05-04 22:35:06.316353+00	2026-05-04 22:35:06.316353+00	\N	aal1	\N	\N	Expo/1017756 CFNetwork/3860.500.112 Darwin/25.4.0	181.217.162.3	\N	\N	\N	\N	\N
749817fa-dd47-4acf-8703-eb04bb226f4e	bf86d72a-8d22-4695-939a-7af4b6b0f176	2026-05-04 22:35:35.216821+00	2026-05-04 22:35:35.216821+00	\N	aal1	\N	\N	Expo/1017756 CFNetwork/3860.500.112 Darwin/25.4.0	181.217.162.3	\N	\N	\N	\N	\N
ed294538-8ee7-4598-a627-4f0613410362	bf86d72a-8d22-4695-939a-7af4b6b0f176	2026-05-04 22:35:37.25855+00	2026-05-04 22:35:37.25855+00	\N	aal1	\N	\N	Expo/1017756 CFNetwork/3860.500.112 Darwin/25.4.0	181.217.162.3	\N	\N	\N	\N	\N
f8a158c2-dd46-40ae-9ddc-006c5a05e01b	bf86d72a-8d22-4695-939a-7af4b6b0f176	2026-05-04 22:35:38.374145+00	2026-05-04 22:35:38.374145+00	\N	aal1	\N	\N	Expo/1017756 CFNetwork/3860.500.112 Darwin/25.4.0	181.217.162.3	\N	\N	\N	\N	\N
9d9eda3b-9768-4e27-a7bc-ecc98ad87572	bf86d72a-8d22-4695-939a-7af4b6b0f176	2026-05-04 22:36:25.238575+00	2026-05-04 22:36:25.238575+00	\N	aal1	\N	\N	Expo/1017756 CFNetwork/3860.500.112 Darwin/25.4.0	181.217.162.3	\N	\N	\N	\N	\N
34444c66-ed21-4105-a164-0ce82c95d759	bf86d72a-8d22-4695-939a-7af4b6b0f176	2026-05-04 22:37:31.917126+00	2026-05-05 00:37:55.973194+00	\N	aal1	\N	2026-05-05 00:37:55.973088	Expo/1017756 CFNetwork/3860.500.112 Darwin/25.4.0	181.217.162.3	\N	\N	\N	\N	\N
226a3fac-f0f2-419a-8a46-97dab44d4dc1	ea23989d-2408-4b5f-99bf-a1dbbb577abd	2026-12-09 15:57:42.814288+00	2026-12-17 03:27:25.245025+00	\N	aal1	\N	2026-12-17 03:27:25.244929	Vercel Edge Functions	18.228.116.119	\N	\N	\N	\N	\N
4e303c2d-6809-45dc-9912-1d2b23112cb4	ea23989d-2408-4b5f-99bf-a1dbbb577abd	2026-11-29 20:51:37.267193+00	2026-12-05 22:20:47.423182+00	\N	aal1	\N	2026-12-05 22:20:47.423077	Vercel Edge Functions	18.230.199.156	\N	\N	\N	\N	\N
f08a197a-6ff6-400a-953b-5102518d7ee9	ea23989d-2408-4b5f-99bf-a1dbbb577abd	2026-11-29 15:27:41.272019+00	2026-12-18 03:00:35.430396+00	\N	aal1	\N	2026-12-18 03:00:35.430287	Next.js Middleware	181.217.162.80	\N	\N	\N	\N	\N
915f920e-f24c-4a8c-9b0d-f1b5ae977a37	ea23989d-2408-4b5f-99bf-a1dbbb577abd	2026-11-29 21:11:42.125025+00	2026-11-30 12:53:21.820038+00	\N	aal1	\N	2026-11-30 12:53:21.819926	Vercel Edge Functions	56.125.25.10	\N	\N	\N	\N	\N
68e6dc6f-ea15-479c-aac5-22189ccae703	ea23989d-2408-4b5f-99bf-a1dbbb577abd	2026-11-30 03:31:34.87727+00	2026-12-04 00:21:09.668489+00	\N	aal1	\N	2026-12-04 00:21:09.668382	Vercel Edge Functions	15.229.244.77	\N	\N	\N	\N	\N
\.


--
-- Data for Name: sso_domains; Type: TABLE DATA; Schema: auth; Owner: -
--

COPY auth.sso_domains (id, sso_provider_id, domain, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: sso_providers; Type: TABLE DATA; Schema: auth; Owner: -
--

COPY auth.sso_providers (id, resource_id, created_at, updated_at, disabled) FROM stdin;
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: auth; Owner: -
--

COPY auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at, invited_at, confirmation_token, confirmation_sent_at, recovery_token, recovery_sent_at, email_change_token_new, email_change, email_change_sent_at, last_sign_in_at, raw_app_meta_data, raw_user_meta_data, is_super_admin, created_at, updated_at, phone, phone_confirmed_at, phone_change, phone_change_token, phone_change_sent_at, email_change_token_current, email_change_confirm_status, banned_until, reauthentication_token, reauthentication_sent_at, is_sso_user, deleted_at, is_anonymous) FROM stdin;
00000000-0000-0000-0000-000000000000	ea23989d-2408-4b5f-99bf-a1dbbb577abd	authenticated	authenticated	quemtal4@gmail.com	$2a$10$e9HFUvi72rL.w9J3pGWFW.8YUNGH3ReSqRYbqmmO5eBRJRMPoNck2	2026-05-04 14:45:57.434341+00	\N		\N		\N			\N	2026-12-09 15:57:42.8141+00	{"provider": "email", "providers": ["email"]}	{"cpf": "83040374591", "sub": "ea23989d-2408-4b5f-99bf-a1dbbb577abd", "nome": "Fábio Fonseca Santos", "email": "quemtal4@gmail.com", "telefone": "79981314109", "email_verified": true, "phone_verified": false}	\N	2026-05-04 14:44:47.502396+00	2026-12-18 03:00:35.415256+00	\N	\N			\N		0	\N		\N	f	\N	f
00000000-0000-0000-0000-000000000000	bf86d72a-8d22-4695-939a-7af4b6b0f176	authenticated	authenticated	fabiofonsecasantos@hotmail.com	$2a$10$vFB2Mc0pjJ8yUvgoYC4W2eSSTC6xh.2PwyAzq87lJ5jnGpcoe8sBG	2026-05-04 22:33:24.470998+00	\N		\N		\N			\N	2026-05-04 22:37:31.917034+00	{"provider": "email", "providers": ["email"]}	{"cpf": "83040374591", "sub": "bf86d72a-8d22-4695-939a-7af4b6b0f176", "nome": "Fábio Fonseca Santos", "email": "fabiofonsecasantos@hotmail.com", "telefone": "74633518844", "email_verified": true, "phone_verified": false}	\N	2026-05-04 22:33:24.44594+00	2026-05-05 00:37:55.960808+00	\N	\N			\N		0	\N		\N	f	\N	f
\.


--
-- Data for Name: webauthn_challenges; Type: TABLE DATA; Schema: auth; Owner: -
--

COPY auth.webauthn_challenges (id, user_id, challenge_type, session_data, created_at, expires_at) FROM stdin;
\.


--
-- Data for Name: webauthn_credentials; Type: TABLE DATA; Schema: auth; Owner: -
--

COPY auth.webauthn_credentials (id, user_id, credential_id, public_key, attestation_type, aaguid, sign_count, transports, backup_eligible, backed_up, friendly_name, created_at, updated_at, last_used_at) FROM stdin;
\.


--
-- Data for Name: _prisma_migrations; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public._prisma_migrations (id, checksum, finished_at, migration_name, logs, rolled_back_at, started_at, applied_steps_count) FROM stdin;
20b7f2bb-6374-49aa-912b-c1e262d067fd	9fcf189e6b6de0c5928f5c6f0fb9a47b767b4895d179d78372bca214978e5ec2	2026-09-20 00:47:46.749193+00	20260920000103_init	\N	\N	2026-09-20 00:47:39.91642+00	1
92b9bfa4-3c8a-4300-9d20-b42b75149a09	1441dc3f77b686a1bdd8a4e6d3026ad82171ba161c4bb9f54c77680f1bfb0fd2	2026-12-18 14:08:57.781731+00	20261218110000_baseline		\N	2026-12-18 14:08:57.781731+00	0
\.


--
-- Data for Name: backup_pedidos_antes_zerar_termometros_2026_12_07; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.backup_pedidos_antes_zerar_termometros_2026_12_07 (id, external_reference, preference_id, payment_id, status, tipo, produto, categoria, tamanho, nome_comprador, email_comprador, whatsapp, quantidade, valor_unitario, valor_frete, total_produtos, total_pedido, forma_entrega, cep, servico_frete, prazo_frete, endereco_entrega, mercado_pago_metadata, created_at, updated_at, cpf_comprador, evento_id, nome_evento, ano_colecao, ingresso_modelo_id, kg_alimentos, plano, metadata, mercado_pago_preference_id, mercado_pago_init_point, mercado_pago_payment_id, cpf, valor_total, modalidade_entrega, retirada_no_local, titulo, projeto, termometro) FROM stdin;
c3483322-8177-4204-80d2-b75b4ab137e7	racao-protetor-animal-10kg-1796545220042	\N	\N	aguardando_pagamento	kit_racao	Kit Protetor Animal 10kg	racao	\N	\N	\N	\N	1	150	0	150	150	retirada	\N	\N	\N	\N	\N	2026-12-06 08:20:20.341+00	2026-12-06 08:20:20.341+00	\N	\N	\N	\N	\N	0	\N	{"kit": "protetor-animal-10kg", "tipo": "kit_racao", "kitId": "protetor-animal-10kg", "valor": 150, "kit_id": "protetor-animal-10kg", "origem": "checkout-kit-solidario", "titulo": "Kit Protetor Animal 10kg", "kgRacao": 10, "kgTotal": 10, "produto": "protetor-animal-10kg", "racaoKg": 10, "kg_racao": 10, "kg_total": 10, "racao_kg": 10, "categoria": "racao", "descricao": "Apoio maior para protetores e ações de cuidado animal.", "produtoId": "protetor-animal-10kg", "produto_id": "protetor-animal-10kg", "quantidade": 1, "valorTotal": 150, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 150, "valor_total": 150, "alimentos_kg": 0, "kgPorUnidade": 10, "kg_alimentos": 0, "valorUnitario": 150, "kg_por_unidade": 10, "valor_unitario": 150, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-protetor-animal-10kg-1796545220042", "external_reference": "racao-protetor-animal-10kg-1796545220042", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-9f8911a5-dba8-4b26-88c7-24fb84317f06	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-9f8911a5-dba8-4b26-88c7-24fb84317f06	\N	\N	150.00	\N	f	\N	\N	\N
8967116d-113c-493a-a307-dcef7c18b122	racao-ong-20kg-1796559338370	\N	\N	aguardando_pagamento	kit_racao	Kit ONG 20kg	racao	\N	\N	\N	\N	1	285	0	285	285	retirada	\N	\N	\N	\N	\N	2026-12-06 12:15:38.652+00	2026-12-06 12:15:38.652+00	\N	\N	\N	\N	\N	0	\N	{"kit": "ong-20kg", "tipo": "kit_racao", "kitId": "ong-20kg", "valor": 285, "kit_id": "ong-20kg", "origem": "checkout-kit-solidario", "titulo": "Kit ONG 20kg", "kgRacao": 20, "kgTotal": 20, "produto": "ong-20kg", "racaoKg": 20, "kg_racao": 20, "kg_total": 20, "racao_kg": 20, "categoria": "racao", "descricao": "Apoio maior para protetores e ações de cuidado animal.", "produtoId": "ong-20kg", "produto_id": "ong-20kg", "quantidade": 1, "valorTotal": 285, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 285, "valor_total": 285, "alimentos_kg": 0, "kgPorUnidade": 20, "kg_alimentos": 0, "valorUnitario": 285, "kg_por_unidade": 20, "valor_unitario": 285, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-ong-20kg-1796559338370", "external_reference": "racao-ong-20kg-1796559338370", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-0767d58d-0548-4653-8ec0-a56bd84ed2f1	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-0767d58d-0548-4653-8ec0-a56bd84ed2f1	\N	\N	285.00	\N	f	\N	\N	\N
5ab22a94-1a10-45d6-b9cf-3543b8a07295	kit-alimento-alimento-essencial-2kg-1796593530988	\N	\N	aguardando_pagamento	kit-alimento	Kit Alimento Essencial 2kg	kit-alimentacao	\N	\N	\N	\N	1	22	0	22	22	retirada	\N	\N	\N	\N	\N	2026-12-06 21:45:31.242+00	2026-12-06 21:45:31.242+00	\N	\N	\N	\N	\N	0	\N	{"kg": 2, "kit": "alimento-essencial-2kg", "tipo": "kit-alimento", "admin": false, "kitId": "alimento-essencial-2kg", "teste": false, "valor": 22, "kit_id": "alimento-essencial-2kg", "origem": "checkout-kit-solidario", "titulo": "Kit Alimento Essencial 2kg", "kgRacao": 0, "kgTotal": 2, "produto": "alimento-essencial-2kg", "racaoKg": 0, "kgPorKit": 2, "kg_racao": 0, "kg_total": 2, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit alimento essencial 2kg", "produtoId": "alimento-essencial-2kg", "kg_por_kit": 2, "produto_id": "alimento-essencial-2kg", "quantidade": 1, "valorTotal": 22, "alimentosKg": 2, "kgAlimentos": 2, "totalPedido": 22, "valor_total": 22, "alimentos_kg": 2, "kgPorUnidade": 2, "kg_alimentos": 2, "valorUnitario": 22, "kg_por_unidade": 2, "valor_unitario": 22, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-alimento-essencial-2kg-1796593530988", "external_reference": "kit-alimento-alimento-essencial-2kg-1796593530988", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-4d79e867-9a5b-449d-9db4-273de9272ae3	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-4d79e867-9a5b-449d-9db4-273de9272ae3	\N	\N	22.00	\N	f	\N	\N	\N
a68fe6a7-7ae4-476c-8378-bc1219e7e39b	kit-alimento-cesta-solidaria-5kg-1796593533829	\N	\N	aguardando_pagamento	kit-alimento	Kit Cesta Solidária 5kg	kit-alimentacao	\N	\N	\N	\N	1	55	0	55	55	retirada	\N	\N	\N	\N	\N	2026-12-06 21:45:33.963+00	2026-12-06 21:45:33.963+00	\N	\N	\N	\N	\N	0	\N	{"kg": 5, "kit": "cesta-solidaria-5kg", "tipo": "kit-alimento", "admin": false, "kitId": "cesta-solidaria-5kg", "teste": false, "valor": 55, "kit_id": "cesta-solidaria-5kg", "origem": "checkout-kit-solidario", "titulo": "Kit Cesta Solidária 5kg", "kgRacao": 0, "kgTotal": 5, "produto": "cesta-solidaria-5kg", "racaoKg": 0, "kgPorKit": 5, "kg_racao": 0, "kg_total": 5, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit cesta solidária 5kg", "produtoId": "cesta-solidaria-5kg", "kg_por_kit": 5, "produto_id": "cesta-solidaria-5kg", "quantidade": 1, "valorTotal": 55, "alimentosKg": 5, "kgAlimentos": 5, "totalPedido": 55, "valor_total": 55, "alimentos_kg": 5, "kgPorUnidade": 5, "kg_alimentos": 5, "valorUnitario": 55, "kg_por_unidade": 5, "valor_unitario": 55, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-cesta-solidaria-5kg-1796593533829", "external_reference": "kit-alimento-cesta-solidaria-5kg-1796593533829", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-254b8a17-4407-40c7-9fa6-476bde43d993	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-254b8a17-4407-40c7-9fa6-476bde43d993	\N	\N	55.00	\N	f	\N	\N	\N
63371c1b-2f33-4ec3-926d-e830961172d2	teste-revela-cota-03	\N	\N	pago	cota	cota-revela-03	cota-projeto-revela	\N	\N	\N	\N	1	325	0	325	325	doacao	\N	\N	\N	\N	\N	2026-12-06 03:53:08.415963+00	2026-12-06 03:53:08.415963+00	\N	\N	\N	\N	\N	0	\N	{"tipo": "cota", "valor": 325, "titulo": "3ª Cota Projeto Revela", "projeto": "hot-dogueres-revela", "termometro": "projeto-revela"}	\N	\N	\N	\N	325.00	\N	f	3ª Cota Projeto Revela	hot-dogueres-revela	projeto-revela
b0781b1f-d6aa-4aa2-a349-b429ec5d1709	teste-revela-cota-04	\N	\N	pago	cota	cota-revela-04	cota-projeto-revela	\N	\N	\N	\N	1	650	0	650	650	doacao	\N	\N	\N	\N	\N	2026-12-06 03:53:08.415963+00	2026-12-06 03:53:08.415963+00	\N	\N	\N	\N	\N	0	\N	{"tipo": "cota", "valor": 650, "titulo": "4ª Cota Projeto Revela", "projeto": "hot-dogueres-revela", "termometro": "projeto-revela"}	\N	\N	\N	\N	650.00	\N	f	4ª Cota Projeto Revela	hot-dogueres-revela	projeto-revela
46deba6f-cc15-48d2-ade2-22aa54e5f61e	kit-alimento-familia-protegida-10kg-1796555094607	\N	\N	aguardando_pagamento	kit-alimento	Kit Família Protegida 10kg	kit-alimentacao	\N	\N	\N	\N	1	120	0	120	120	retirada	\N	\N	\N	\N	\N	2026-12-06 11:04:54.903+00	2026-12-06 11:04:54.903+00	\N	\N	\N	\N	\N	0	\N	{"kg": 10, "kit": "familia-protegida-10kg", "tipo": "kit-alimento", "admin": false, "kitId": "familia-protegida-10kg", "teste": false, "valor": 120, "kit_id": "familia-protegida-10kg", "origem": "checkout-kit-solidario", "titulo": "Kit Família Protegida 10kg", "kgRacao": 0, "kgTotal": 10, "produto": "familia-protegida-10kg", "racaoKg": 0, "kgPorKit": 10, "kg_racao": 0, "kg_total": 10, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit família protegida 10kg", "produtoId": "familia-protegida-10kg", "kg_por_kit": 10, "produto_id": "familia-protegida-10kg", "quantidade": 1, "valorTotal": 120, "alimentosKg": 10, "kgAlimentos": 10, "totalPedido": 120, "valor_total": 120, "alimentos_kg": 10, "kgPorUnidade": 10, "kg_alimentos": 10, "valorUnitario": 120, "kg_por_unidade": 10, "valor_unitario": 120, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-familia-protegida-10kg-1796555094607", "external_reference": "kit-alimento-familia-protegida-10kg-1796555094607", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-4226a159-8489-4c6e-98ef-fb7317c2ff4f	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-4226a159-8489-4c6e-98ef-fb7317c2ff4f	\N	\N	120.00	\N	f	\N	\N	\N
1f8a2512-6c49-43df-9257-4469faeee6dc	racao-patinhas-felizes-5kg-1796560549903	\N	\N	aguardando_pagamento	kit_racao	Kit Patinhas Felizes 5kg	racao	\N	\N	\N	\N	1	75	0	75	75	retirada	\N	\N	\N	\N	\N	2026-12-06 12:35:50.214+00	2026-12-06 12:35:50.214+00	\N	\N	\N	\N	\N	0	\N	{"kit": "patinhas-felizes-5kg", "tipo": "kit_racao", "kitId": "patinhas-felizes-5kg", "valor": 75, "kit_id": "patinhas-felizes-5kg", "origem": "checkout-kit-solidario", "titulo": "Kit Patinhas Felizes 5kg", "kgRacao": 5, "kgTotal": 5, "produto": "patinhas-felizes-5kg", "racaoKg": 5, "kg_racao": 5, "kg_total": 5, "racao_kg": 5, "categoria": "racao", "descricao": "Contribuição para compra, transporte e entrega de ração.", "produtoId": "patinhas-felizes-5kg", "produto_id": "patinhas-felizes-5kg", "quantidade": 1, "valorTotal": 75, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 75, "valor_total": 75, "alimentos_kg": 0, "kgPorUnidade": 5, "kg_alimentos": 0, "valorUnitario": 75, "kg_por_unidade": 5, "valor_unitario": 75, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-patinhas-felizes-5kg-1796560549903", "external_reference": "racao-patinhas-felizes-5kg-1796560549903", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-9580de4a-1a6c-4088-8da4-06ef5baca947	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-9580de4a-1a6c-4088-8da4-06ef5baca947	\N	\N	75.00	\N	f	\N	\N	\N
b59f7b72-5a6d-447b-95c7-8c4dd6a5bd35	kit-alimento-familia-protegida-10kg-1796593535911	\N	\N	aguardando_pagamento	kit-alimento	Kit Família Protegida 10kg	kit-alimentacao	\N	\N	\N	\N	1	120	0	120	120	retirada	\N	\N	\N	\N	\N	2026-12-06 21:45:36.044+00	2026-12-06 21:45:36.044+00	\N	\N	\N	\N	\N	0	\N	{"kg": 10, "kit": "familia-protegida-10kg", "tipo": "kit-alimento", "admin": false, "kitId": "familia-protegida-10kg", "teste": false, "valor": 120, "kit_id": "familia-protegida-10kg", "origem": "checkout-kit-solidario", "titulo": "Kit Família Protegida 10kg", "kgRacao": 0, "kgTotal": 10, "produto": "familia-protegida-10kg", "racaoKg": 0, "kgPorKit": 10, "kg_racao": 0, "kg_total": 10, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit família protegida 10kg", "produtoId": "familia-protegida-10kg", "kg_por_kit": 10, "produto_id": "familia-protegida-10kg", "quantidade": 1, "valorTotal": 120, "alimentosKg": 10, "kgAlimentos": 10, "totalPedido": 120, "valor_total": 120, "alimentos_kg": 10, "kgPorUnidade": 10, "kg_alimentos": 10, "valorUnitario": 120, "kg_por_unidade": 10, "valor_unitario": 120, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-familia-protegida-10kg-1796593535911", "external_reference": "kit-alimento-familia-protegida-10kg-1796593535911", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-fe5978be-75d8-4ba1-9e90-e13571f7c7ca	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-fe5978be-75d8-4ba1-9e90-e13571f7c7ca	\N	\N	120.00	\N	f	\N	\N	\N
fefab395-2448-4491-b3de-200a5168cc4f	kit-alimento-cesta-basica-14kg-1796593538729	\N	\N	aguardando_pagamento	kit-alimento	Kit Cesta Básica 14kg	kit-alimentacao	\N	\N	\N	\N	1	150	0	150	150	retirada	\N	\N	\N	\N	\N	2026-12-06 21:45:38.859+00	2026-12-06 21:45:38.859+00	\N	\N	\N	\N	\N	0	\N	{"kg": 14, "kit": "cesta-basica-14kg", "tipo": "kit-alimento", "admin": false, "kitId": "cesta-basica-14kg", "teste": false, "valor": 150, "kit_id": "cesta-basica-14kg", "origem": "checkout-kit-solidario", "titulo": "Kit Cesta Básica 14kg", "kgRacao": 0, "kgTotal": 14, "produto": "cesta-basica-14kg", "racaoKg": 0, "kgPorKit": 14, "kg_racao": 0, "kg_total": 14, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit cesta básica 14kg", "produtoId": "cesta-basica-14kg", "kg_por_kit": 14, "produto_id": "cesta-basica-14kg", "quantidade": 1, "valorTotal": 150, "alimentosKg": 14, "kgAlimentos": 14, "totalPedido": 150, "valor_total": 150, "alimentos_kg": 14, "kgPorUnidade": 14, "kg_alimentos": 14, "valorUnitario": 150, "kg_por_unidade": 14, "valor_unitario": 150, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-cesta-basica-14kg-1796593538729", "external_reference": "kit-alimento-cesta-basica-14kg-1796593538729", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-0fd07e2f-376b-4978-bfbc-dafd5715bd6e	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-0fd07e2f-376b-4978-bfbc-dafd5715bd6e	\N	\N	150.00	\N	f	\N	\N	\N
b917b263-de75-4847-9900-6114cf9ed80e	racao-ong-20kg-1796520183962	\N	\N	aguardando_pagamento	kit_racao	Kit ONG 20kg	racao	\N	\N	\N	\N	1	285	0	285	285	retirada	\N	\N	\N	\N	\N	2026-12-06 01:23:04.216+00	2026-12-06 01:23:04.216+00	\N	\N	\N	\N	\N	0	\N	{"kit": "ong-20kg", "tipo": "kit_racao", "kitId": "ong-20kg", "valor": 285, "kit_id": "ong-20kg", "origem": "checkout-kit-solidario", "titulo": "Kit ONG 20kg", "kgRacao": 20, "kgTotal": 20, "produto": "ong-20kg", "racaoKg": 20, "kg_racao": 20, "kg_total": 20, "racao_kg": 20, "categoria": "racao", "descricao": "Apoio maior para protetores e ações de cuidado animal.", "produtoId": "ong-20kg", "produto_id": "ong-20kg", "quantidade": 1, "valorTotal": 285, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 285, "valor_total": 285, "alimentos_kg": 0, "kgPorUnidade": 20, "kg_alimentos": 0, "valorUnitario": 285, "kg_por_unidade": 20, "valor_unitario": 285, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-ong-20kg-1796520183962", "external_reference": "racao-ong-20kg-1796520183962", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-6f01d509-51a6-4426-b7c1-7be9cdaf5c5c	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-6f01d509-51a6-4426-b7c1-7be9cdaf5c5c	\N	\N	285.00	\N	f	Kit ONG 20kg	\N	\N
3c77038d-6547-4d67-a8cd-fcee0b771eb2	racao-racao-solidaria-1kg-1796555748736	\N	\N	aguardando_pagamento	kit_racao	Kit Ração Solidária 1kg	racao	\N	\N	\N	\N	1	20	0	20	20	retirada	\N	\N	\N	\N	\N	2026-12-06 11:15:49.036+00	2026-12-06 11:15:49.036+00	\N	\N	\N	\N	\N	0	\N	{"kit": "racao-solidaria-1kg", "tipo": "kit_racao", "kitId": "racao-solidaria-1kg", "valor": 20, "kit_id": "racao-solidaria-1kg", "origem": "checkout-kit-solidario", "titulo": "Kit Ração Solidária 1kg", "kgRacao": 1, "kgTotal": 1, "produto": "racao-solidaria-1kg", "racaoKg": 1, "kg_racao": 1, "kg_total": 1, "racao_kg": 1, "categoria": "racao", "descricao": "Ajuda na compra de ração para cães e gatos em situação de abandono.", "produtoId": "racao-solidaria-1kg", "produto_id": "racao-solidaria-1kg", "quantidade": 1, "valorTotal": 20, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 20, "valor_total": 20, "alimentos_kg": 0, "kgPorUnidade": 1, "kg_alimentos": 0, "valorUnitario": 20, "kg_por_unidade": 1, "valor_unitario": 20, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-racao-solidaria-1kg-1796555748736", "external_reference": "racao-racao-solidaria-1kg-1796555748736", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-5ff87fd9-54af-4e37-898e-c8718aee999d	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-5ff87fd9-54af-4e37-898e-c8718aee999d	\N	\N	20.00	\N	f	\N	\N	\N
d3911a78-8f81-40a7-aff2-e22c21b07e40	kit-alimento-cesta-basica-14kg-1796569744509	\N	\N	aguardando_pagamento	kit-alimento	Kit Cesta Básica 14kg	kit-alimentacao	\N	\N	\N	\N	1	150	0	150	150	retirada	\N	\N	\N	\N	\N	2026-12-06 15:09:04.814+00	2026-12-06 15:09:04.814+00	\N	\N	\N	\N	\N	0	\N	{"kg": 14, "kit": "cesta-basica-14kg", "tipo": "kit-alimento", "admin": false, "kitId": "cesta-basica-14kg", "teste": false, "valor": 150, "kit_id": "cesta-basica-14kg", "origem": "checkout-kit-solidario", "titulo": "Kit Cesta Básica 14kg", "kgRacao": 0, "kgTotal": 14, "produto": "cesta-basica-14kg", "racaoKg": 0, "kgPorKit": 14, "kg_racao": 0, "kg_total": 14, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit cesta básica 14kg", "produtoId": "cesta-basica-14kg", "kg_por_kit": 14, "produto_id": "cesta-basica-14kg", "quantidade": 1, "valorTotal": 150, "alimentosKg": 14, "kgAlimentos": 14, "totalPedido": 150, "valor_total": 150, "alimentos_kg": 14, "kgPorUnidade": 14, "kg_alimentos": 14, "valorUnitario": 150, "kg_por_unidade": 14, "valor_unitario": 150, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-cesta-basica-14kg-1796569744509", "external_reference": "kit-alimento-cesta-basica-14kg-1796569744509", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-69171226-ca3b-4d2c-88c5-1593d941dafe	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-69171226-ca3b-4d2c-88c5-1593d941dafe	\N	\N	150.00	\N	f	\N	\N	\N
fe1fbc42-ff60-47a6-9e50-bd8fc68f38c9	racao-racao-solidaria-1kg-1796593540725	\N	\N	aguardando_pagamento	kit_racao	Kit Ração Solidária 1kg	racao	\N	\N	\N	\N	1	20	0	20	20	retirada	\N	\N	\N	\N	\N	2026-12-06 21:45:40.846+00	2026-12-06 21:45:40.846+00	\N	\N	\N	\N	\N	0	\N	{"kit": "racao-solidaria-1kg", "tipo": "kit_racao", "kitId": "racao-solidaria-1kg", "valor": 20, "kit_id": "racao-solidaria-1kg", "origem": "checkout-kit-solidario", "titulo": "Kit Ração Solidária 1kg", "kgRacao": 1, "kgTotal": 1, "produto": "racao-solidaria-1kg", "racaoKg": 1, "kg_racao": 1, "kg_total": 1, "racao_kg": 1, "categoria": "racao", "descricao": "Ajuda na compra de ração para cães e gatos em situação de abandono.", "produtoId": "racao-solidaria-1kg", "produto_id": "racao-solidaria-1kg", "quantidade": 1, "valorTotal": 20, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 20, "valor_total": 20, "alimentos_kg": 0, "kgPorUnidade": 1, "kg_alimentos": 0, "valorUnitario": 20, "kg_por_unidade": 1, "valor_unitario": 20, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-racao-solidaria-1kg-1796593540725", "external_reference": "racao-racao-solidaria-1kg-1796593540725", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-b9b66825-367f-4429-8881-a992f1c473f5	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-b9b66825-367f-4429-8881-a992f1c473f5	\N	\N	20.00	\N	f	\N	\N	\N
fae7da60-eaf9-4d7e-b508-a14c205d5f77	racao-patinhas-felizes-5kg-1796593543473	\N	\N	aguardando_pagamento	kit_racao	Kit Patinhas Felizes 5kg	racao	\N	\N	\N	\N	1	75	0	75	75	retirada	\N	\N	\N	\N	\N	2026-12-06 21:45:43.581+00	2026-12-06 21:45:43.581+00	\N	\N	\N	\N	\N	0	\N	{"kit": "patinhas-felizes-5kg", "tipo": "kit_racao", "kitId": "patinhas-felizes-5kg", "valor": 75, "kit_id": "patinhas-felizes-5kg", "origem": "checkout-kit-solidario", "titulo": "Kit Patinhas Felizes 5kg", "kgRacao": 5, "kgTotal": 5, "produto": "patinhas-felizes-5kg", "racaoKg": 5, "kg_racao": 5, "kg_total": 5, "racao_kg": 5, "categoria": "racao", "descricao": "Contribuição para compra, transporte e entrega de ração.", "produtoId": "patinhas-felizes-5kg", "produto_id": "patinhas-felizes-5kg", "quantidade": 1, "valorTotal": 75, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 75, "valor_total": 75, "alimentos_kg": 0, "kgPorUnidade": 5, "kg_alimentos": 0, "valorUnitario": 75, "kg_por_unidade": 5, "valor_unitario": 75, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-patinhas-felizes-5kg-1796593543473", "external_reference": "racao-patinhas-felizes-5kg-1796593543473", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-53488ece-aa67-4ee0-80df-0a17c1e0cb17	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-53488ece-aa67-4ee0-80df-0a17c1e0cb17	\N	\N	75.00	\N	f	\N	\N	\N
4c212a8e-53db-421a-90fc-6f581616f13c	racao-racao-solidaria-1kg-1796520189311	\N	\N	aguardando_pagamento	kit_racao	Kit Ração Solidária 1kg	racao	\N	\N	\N	\N	1	20	0	20	20	retirada	\N	\N	\N	\N	\N	2026-12-06 01:23:09.441+00	2026-12-06 01:23:09.441+00	\N	\N	\N	\N	\N	0	\N	{"kit": "racao-solidaria-1kg", "tipo": "kit_racao", "kitId": "racao-solidaria-1kg", "valor": 20, "kit_id": "racao-solidaria-1kg", "origem": "checkout-kit-solidario", "titulo": "Kit Ração Solidária 1kg", "kgRacao": 1, "kgTotal": 1, "produto": "racao-solidaria-1kg", "racaoKg": 1, "kg_racao": 1, "kg_total": 1, "racao_kg": 1, "categoria": "racao", "descricao": "Ajuda na compra de ração para cães e gatos em situação de abandono.", "produtoId": "racao-solidaria-1kg", "produto_id": "racao-solidaria-1kg", "quantidade": 1, "valorTotal": 20, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 20, "valor_total": 20, "alimentos_kg": 0, "kgPorUnidade": 1, "kg_alimentos": 0, "valorUnitario": 20, "kg_por_unidade": 1, "valor_unitario": 20, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-racao-solidaria-1kg-1796520189311", "external_reference": "racao-racao-solidaria-1kg-1796520189311", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-c94857a0-9a86-407c-a34d-2ea205254280	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-c94857a0-9a86-407c-a34d-2ea205254280	\N	\N	20.00	\N	f	Kit Ração Solidária 1kg	\N	\N
f5a4a254-fe32-44eb-9ed5-257fac3a9009	kit-alimento-alimento-essencial-2kg-1796557122967	\N	\N	aguardando_pagamento	kit-alimento	Kit Alimento Essencial 2kg	kit-alimentacao	\N	\N	\N	\N	1	22	0	22	22	retirada	\N	\N	\N	\N	\N	2026-12-06 11:38:43.237+00	2026-12-06 11:38:43.237+00	\N	\N	\N	\N	\N	0	\N	{"kg": 2, "kit": "alimento-essencial-2kg", "tipo": "kit-alimento", "admin": false, "kitId": "alimento-essencial-2kg", "teste": false, "valor": 22, "kit_id": "alimento-essencial-2kg", "origem": "checkout-kit-solidario", "titulo": "Kit Alimento Essencial 2kg", "kgRacao": 0, "kgTotal": 2, "produto": "alimento-essencial-2kg", "racaoKg": 0, "kgPorKit": 2, "kg_racao": 0, "kg_total": 2, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit alimento essencial 2kg", "produtoId": "alimento-essencial-2kg", "kg_por_kit": 2, "produto_id": "alimento-essencial-2kg", "quantidade": 1, "valorTotal": 22, "alimentosKg": 2, "kgAlimentos": 2, "totalPedido": 22, "valor_total": 22, "alimentos_kg": 2, "kgPorUnidade": 2, "kg_alimentos": 2, "valorUnitario": 22, "kg_por_unidade": 2, "valor_unitario": 22, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-alimento-essencial-2kg-1796557122967", "external_reference": "kit-alimento-alimento-essencial-2kg-1796557122967", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-b1c5abf5-e49d-4d68-b873-e5b978d27848	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-b1c5abf5-e49d-4d68-b873-e5b978d27848	\N	\N	22.00	\N	f	\N	\N	\N
97b540b5-3d3d-43e1-aa2d-c1418213e730	racao-ong-20kg-1796575832184	\N	\N	aguardando_pagamento	kit_racao	Kit ONG 20kg	racao	\N	\N	\N	\N	1	285	0	285	285	retirada	\N	\N	\N	\N	\N	2026-12-06 16:50:32.447+00	2026-12-06 16:50:32.447+00	\N	\N	\N	\N	\N	0	\N	{"kit": "ong-20kg", "tipo": "kit_racao", "kitId": "ong-20kg", "valor": 285, "kit_id": "ong-20kg", "origem": "checkout-kit-solidario", "titulo": "Kit ONG 20kg", "kgRacao": 20, "kgTotal": 20, "produto": "ong-20kg", "racaoKg": 20, "kg_racao": 20, "kg_total": 20, "racao_kg": 20, "categoria": "racao", "descricao": "Apoio maior para protetores e ações de cuidado animal.", "produtoId": "ong-20kg", "produto_id": "ong-20kg", "quantidade": 1, "valorTotal": 285, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 285, "valor_total": 285, "alimentos_kg": 0, "kgPorUnidade": 20, "kg_alimentos": 0, "valorUnitario": 285, "kg_por_unidade": 20, "valor_unitario": 285, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-ong-20kg-1796575832184", "external_reference": "racao-ong-20kg-1796575832184", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-b95d827d-b233-4281-bbfb-b2f6c9239c5b	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-b95d827d-b233-4281-bbfb-b2f6c9239c5b	\N	\N	285.00	\N	f	\N	\N	\N
c19cddde-6ace-4597-8e27-533bb8ebcd29	racao-protetor-animal-10kg-1796520186518	\N	\N	aguardando_pagamento	kit_racao	Kit Protetor Animal 10kg	racao	\N	\N	\N	\N	1	150	0	150	150	retirada	\N	\N	\N	\N	\N	2026-12-06 01:23:06.653+00	2026-12-06 01:23:06.653+00	\N	\N	\N	\N	\N	0	\N	{"kit": "protetor-animal-10kg", "tipo": "kit_racao", "kitId": "protetor-animal-10kg", "valor": 150, "kit_id": "protetor-animal-10kg", "origem": "checkout-kit-solidario", "titulo": "Kit Protetor Animal 10kg", "kgRacao": 10, "kgTotal": 10, "produto": "protetor-animal-10kg", "racaoKg": 10, "kg_racao": 10, "kg_total": 10, "racao_kg": 10, "categoria": "racao", "descricao": "Apoio maior para protetores e ações de cuidado animal.", "produtoId": "protetor-animal-10kg", "produto_id": "protetor-animal-10kg", "quantidade": 1, "valorTotal": 150, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 150, "valor_total": 150, "alimentos_kg": 0, "kgPorUnidade": 10, "kg_alimentos": 0, "valorUnitario": 150, "kg_por_unidade": 10, "valor_unitario": 150, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-protetor-animal-10kg-1796520186518", "external_reference": "racao-protetor-animal-10kg-1796520186518", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-adab915c-5496-40ed-8073-59d226cbb2cb	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-adab915c-5496-40ed-8073-59d226cbb2cb	\N	\N	150.00	\N	f	Kit Protetor Animal 10kg	\N	\N
7a4dcc75-c3d1-4bdf-9af0-d0cafb0693ed	kit-alimento-alimento-essencial-2kg-1796520194477	\N	\N	aguardando_pagamento	kit-alimento	Kit Alimento Essencial 2kg	kit-alimentacao	\N	\N	\N	\N	1	22	0	22	22	retirada	\N	\N	\N	\N	\N	2026-12-06 01:23:14.592+00	2026-12-06 01:23:14.592+00	\N	\N	\N	\N	\N	0	\N	{"kg": 2, "kit": "alimento-essencial-2kg", "tipo": "kit-alimento", "admin": false, "kitId": "alimento-essencial-2kg", "teste": false, "valor": 22, "kit_id": "alimento-essencial-2kg", "origem": "checkout-kit-solidario", "titulo": "Kit Alimento Essencial 2kg", "kgRacao": 0, "kgTotal": 2, "produto": "alimento-essencial-2kg", "racaoKg": 0, "kgPorKit": 2, "kg_racao": 0, "kg_total": 2, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit alimento essencial 2kg", "produtoId": "alimento-essencial-2kg", "kg_por_kit": 2, "produto_id": "alimento-essencial-2kg", "quantidade": 1, "valorTotal": 22, "alimentosKg": 2, "kgAlimentos": 2, "totalPedido": 22, "valor_total": 22, "alimentos_kg": 2, "kgPorUnidade": 2, "kg_alimentos": 2, "valorUnitario": 22, "kg_por_unidade": 2, "valor_unitario": 22, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-alimento-essencial-2kg-1796520194477", "external_reference": "kit-alimento-alimento-essencial-2kg-1796520194477", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-1d25a565-00d9-4a0d-932b-1843e928b9a6	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-1d25a565-00d9-4a0d-932b-1843e928b9a6	\N	\N	22.00	\N	f	Kit Alimento Essencial 2kg	\N	\N
da71e642-60f4-4e61-81cb-fb2e1f8e82ad	teste-revela-ingresso-01	\N	\N	pago	ingresso	ingresso-revela-01	ingresso-projeto-revela	\N	\N	\N	\N	1	100	0	100	100	retirada	\N	\N	\N	\N	\N	2026-12-06 03:53:08.415963+00	2026-12-06 03:53:08.415963+00	\N	\N	\N	\N	\N	0	\N	{"tipo": "ingresso", "valor": 100, "titulo": "Ingresso Projeto Revela 01", "projeto": "hot-dogueres-revela", "termometro": "projeto-revela"}	\N	\N	\N	\N	100.00	\N	t	Ingresso Projeto Revela 01	hot-dogueres-revela	projeto-revela
6f5b5468-053b-47a8-bfb8-1d67d26c2383	kit-alimento-cesta-solidaria-5kg-1796557466768	\N	\N	aguardando_pagamento	kit-alimento	Kit Cesta Solidária 5kg	kit-alimentacao	\N	\N	\N	\N	1	55	0	55	55	retirada	\N	\N	\N	\N	\N	2026-12-06 11:44:27.069+00	2026-12-06 11:44:27.069+00	\N	\N	\N	\N	\N	0	\N	{"kg": 5, "kit": "cesta-solidaria-5kg", "tipo": "kit-alimento", "admin": false, "kitId": "cesta-solidaria-5kg", "teste": false, "valor": 55, "kit_id": "cesta-solidaria-5kg", "origem": "checkout-kit-solidario", "titulo": "Kit Cesta Solidária 5kg", "kgRacao": 0, "kgTotal": 5, "produto": "cesta-solidaria-5kg", "racaoKg": 0, "kgPorKit": 5, "kg_racao": 0, "kg_total": 5, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit cesta solidária 5kg", "produtoId": "cesta-solidaria-5kg", "kg_por_kit": 5, "produto_id": "cesta-solidaria-5kg", "quantidade": 1, "valorTotal": 55, "alimentosKg": 5, "kgAlimentos": 5, "totalPedido": 55, "valor_total": 55, "alimentos_kg": 5, "kgPorUnidade": 5, "kg_alimentos": 5, "valorUnitario": 55, "kg_por_unidade": 5, "valor_unitario": 55, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-cesta-solidaria-5kg-1796557466768", "external_reference": "kit-alimento-cesta-solidaria-5kg-1796557466768", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-38d750e5-34d8-427a-af23-a35f8e11e072	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-38d750e5-34d8-427a-af23-a35f8e11e072	\N	\N	55.00	\N	f	\N	\N	\N
a2b99b11-cfec-454a-a17c-9332825e3727	racao-protetor-animal-10kg-1796575839064	\N	\N	aguardando_pagamento	kit_racao	Kit Protetor Animal 10kg	racao	\N	\N	\N	\N	1	150	0	150	150	retirada	\N	\N	\N	\N	\N	2026-12-06 16:50:39.198+00	2026-12-06 16:50:39.198+00	\N	\N	\N	\N	\N	0	\N	{"kit": "protetor-animal-10kg", "tipo": "kit_racao", "kitId": "protetor-animal-10kg", "valor": 150, "kit_id": "protetor-animal-10kg", "origem": "checkout-kit-solidario", "titulo": "Kit Protetor Animal 10kg", "kgRacao": 10, "kgTotal": 10, "produto": "protetor-animal-10kg", "racaoKg": 10, "kg_racao": 10, "kg_total": 10, "racao_kg": 10, "categoria": "racao", "descricao": "Apoio maior para protetores e ações de cuidado animal.", "produtoId": "protetor-animal-10kg", "produto_id": "protetor-animal-10kg", "quantidade": 1, "valorTotal": 150, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 150, "valor_total": 150, "alimentos_kg": 0, "kgPorUnidade": 10, "kg_alimentos": 0, "valorUnitario": 150, "kg_por_unidade": 10, "valor_unitario": 150, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-protetor-animal-10kg-1796575839064", "external_reference": "racao-protetor-animal-10kg-1796575839064", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-a2219b2d-364e-4dd5-b332-eb9be24da5c4	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-a2219b2d-364e-4dd5-b332-eb9be24da5c4	\N	\N	150.00	\N	f	\N	\N	\N
95d02a79-b4a2-42b8-8150-536b2709c82d	kit-alimento-cesta-basica-14kg-1796575859437	\N	\N	aguardando_pagamento	kit-alimento	Kit Cesta Básica 14kg	kit-alimentacao	\N	\N	\N	\N	1	150	0	150	150	retirada	\N	\N	\N	\N	\N	2026-12-06 16:50:59.575+00	2026-12-06 16:50:59.575+00	\N	\N	\N	\N	\N	0	\N	{"kg": 14, "kit": "cesta-basica-14kg", "tipo": "kit-alimento", "admin": false, "kitId": "cesta-basica-14kg", "teste": false, "valor": 150, "kit_id": "cesta-basica-14kg", "origem": "checkout-kit-solidario", "titulo": "Kit Cesta Básica 14kg", "kgRacao": 0, "kgTotal": 14, "produto": "cesta-basica-14kg", "racaoKg": 0, "kgPorKit": 14, "kg_racao": 0, "kg_total": 14, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit cesta básica 14kg", "produtoId": "cesta-basica-14kg", "kg_por_kit": 14, "produto_id": "cesta-basica-14kg", "quantidade": 1, "valorTotal": 150, "alimentosKg": 14, "kgAlimentos": 14, "totalPedido": 150, "valor_total": 150, "alimentos_kg": 14, "kgPorUnidade": 14, "kg_alimentos": 14, "valorUnitario": 150, "kg_por_unidade": 14, "valor_unitario": 150, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-cesta-basica-14kg-1796575859437", "external_reference": "kit-alimento-cesta-basica-14kg-1796575859437", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-1fae442c-8db1-41b3-abad-4d544f225cbb	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-1fae442c-8db1-41b3-abad-4d544f225cbb	\N	\N	150.00	\N	f	\N	\N	\N
3e1968be-f7f4-4628-b490-b297c60c6050	kit-alimento-alimento-essencial-2kg-1796575877841	\N	\N	aguardando_pagamento	kit-alimento	Kit Alimento Essencial 2kg	kit-alimentacao	\N	\N	\N	\N	1	22	0	22	22	retirada	\N	\N	\N	\N	\N	2026-12-06 16:51:17.972+00	2026-12-06 16:51:17.972+00	\N	\N	\N	\N	\N	0	\N	{"kg": 2, "kit": "alimento-essencial-2kg", "tipo": "kit-alimento", "admin": false, "kitId": "alimento-essencial-2kg", "teste": false, "valor": 22, "kit_id": "alimento-essencial-2kg", "origem": "checkout-kit-solidario", "titulo": "Kit Alimento Essencial 2kg", "kgRacao": 0, "kgTotal": 2, "produto": "alimento-essencial-2kg", "racaoKg": 0, "kgPorKit": 2, "kg_racao": 0, "kg_total": 2, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit alimento essencial 2kg", "produtoId": "alimento-essencial-2kg", "kg_por_kit": 2, "produto_id": "alimento-essencial-2kg", "quantidade": 1, "valorTotal": 22, "alimentosKg": 2, "kgAlimentos": 2, "totalPedido": 22, "valor_total": 22, "alimentos_kg": 2, "kgPorUnidade": 2, "kg_alimentos": 2, "valorUnitario": 22, "kg_por_unidade": 2, "valor_unitario": 22, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-alimento-essencial-2kg-1796575877841", "external_reference": "kit-alimento-alimento-essencial-2kg-1796575877841", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-881a57d8-7303-4159-8e00-fccfb8a4e051	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-881a57d8-7303-4159-8e00-fccfb8a4e051	\N	\N	22.00	\N	f	\N	\N	\N
c3f3f798-7c7b-44e4-b75d-3d7afbd8350c	racao-protetor-animal-10kg-1796593545629	\N	\N	aguardando_pagamento	kit_racao	Kit Protetor Animal 10kg	racao	\N	\N	\N	\N	1	150	0	150	150	retirada	\N	\N	\N	\N	\N	2026-12-06 21:45:45.75+00	2026-12-06 21:45:45.75+00	\N	\N	\N	\N	\N	0	\N	{"kit": "protetor-animal-10kg", "tipo": "kit_racao", "kitId": "protetor-animal-10kg", "valor": 150, "kit_id": "protetor-animal-10kg", "origem": "checkout-kit-solidario", "titulo": "Kit Protetor Animal 10kg", "kgRacao": 10, "kgTotal": 10, "produto": "protetor-animal-10kg", "racaoKg": 10, "kg_racao": 10, "kg_total": 10, "racao_kg": 10, "categoria": "racao", "descricao": "Apoio maior para protetores e ações de cuidado animal.", "produtoId": "protetor-animal-10kg", "produto_id": "protetor-animal-10kg", "quantidade": 1, "valorTotal": 150, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 150, "valor_total": 150, "alimentos_kg": 0, "kgPorUnidade": 10, "kg_alimentos": 0, "valorUnitario": 150, "kg_por_unidade": 10, "valor_unitario": 150, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-protetor-animal-10kg-1796593545629", "external_reference": "racao-protetor-animal-10kg-1796593545629", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-eb1026ae-61cd-48e7-bca3-7d322363bc6d	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-eb1026ae-61cd-48e7-bca3-7d322363bc6d	\N	\N	150.00	\N	f	\N	\N	\N
7543f411-dc38-43d3-bec0-797f00a08ea9	racao-protetor-animal-10kg-1796558321691	\N	\N	aguardando_pagamento	kit_racao	Kit Protetor Animal 10kg	racao	\N	\N	\N	\N	1	150	0	150	150	retirada	\N	\N	\N	\N	\N	2026-12-06 11:58:42.003+00	2026-12-06 11:58:42.003+00	\N	\N	\N	\N	\N	0	\N	{"kit": "protetor-animal-10kg", "tipo": "kit_racao", "kitId": "protetor-animal-10kg", "valor": 150, "kit_id": "protetor-animal-10kg", "origem": "checkout-kit-solidario", "titulo": "Kit Protetor Animal 10kg", "kgRacao": 10, "kgTotal": 10, "produto": "protetor-animal-10kg", "racaoKg": 10, "kg_racao": 10, "kg_total": 10, "racao_kg": 10, "categoria": "racao", "descricao": "Apoio maior para protetores e ações de cuidado animal.", "produtoId": "protetor-animal-10kg", "produto_id": "protetor-animal-10kg", "quantidade": 1, "valorTotal": 150, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 150, "valor_total": 150, "alimentos_kg": 0, "kgPorUnidade": 10, "kg_alimentos": 0, "valorUnitario": 150, "kg_por_unidade": 10, "valor_unitario": 150, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-protetor-animal-10kg-1796558321691", "external_reference": "racao-protetor-animal-10kg-1796558321691", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-621f119a-bde0-42c4-b401-d825bcea7760	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-621f119a-bde0-42c4-b401-d825bcea7760	\N	\N	150.00	\N	f	\N	\N	\N
b7ee6316-2cf6-48b5-933c-8200bf0d7969	racao-patinhas-felizes-5kg-1796575846015	\N	\N	aguardando_pagamento	kit_racao	Kit Patinhas Felizes 5kg	racao	\N	\N	\N	\N	1	75	0	75	75	retirada	\N	\N	\N	\N	\N	2026-12-06 16:50:46.159+00	2026-12-06 16:50:46.159+00	\N	\N	\N	\N	\N	0	\N	{"kit": "patinhas-felizes-5kg", "tipo": "kit_racao", "kitId": "patinhas-felizes-5kg", "valor": 75, "kit_id": "patinhas-felizes-5kg", "origem": "checkout-kit-solidario", "titulo": "Kit Patinhas Felizes 5kg", "kgRacao": 5, "kgTotal": 5, "produto": "patinhas-felizes-5kg", "racaoKg": 5, "kg_racao": 5, "kg_total": 5, "racao_kg": 5, "categoria": "racao", "descricao": "Contribuição para compra, transporte e entrega de ração.", "produtoId": "patinhas-felizes-5kg", "produto_id": "patinhas-felizes-5kg", "quantidade": 1, "valorTotal": 75, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 75, "valor_total": 75, "alimentos_kg": 0, "kgPorUnidade": 5, "kg_alimentos": 0, "valorUnitario": 75, "kg_por_unidade": 5, "valor_unitario": 75, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-patinhas-felizes-5kg-1796575846015", "external_reference": "racao-patinhas-felizes-5kg-1796575846015", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-c53c8519-41c3-4226-8d9e-0a2a1cce88f3	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-c53c8519-41c3-4226-8d9e-0a2a1cce88f3	\N	\N	75.00	\N	f	\N	\N	\N
88a9afa1-c625-4efb-9972-9aecc6203553	kit-alimento-familia-protegida-10kg-1796575865735	\N	\N	aguardando_pagamento	kit-alimento	Kit Família Protegida 10kg	kit-alimentacao	\N	\N	\N	\N	1	120	0	120	120	retirada	\N	\N	\N	\N	\N	2026-12-06 16:51:05.868+00	2026-12-06 16:51:05.868+00	\N	\N	\N	\N	\N	0	\N	{"kg": 10, "kit": "familia-protegida-10kg", "tipo": "kit-alimento", "admin": false, "kitId": "familia-protegida-10kg", "teste": false, "valor": 120, "kit_id": "familia-protegida-10kg", "origem": "checkout-kit-solidario", "titulo": "Kit Família Protegida 10kg", "kgRacao": 0, "kgTotal": 10, "produto": "familia-protegida-10kg", "racaoKg": 0, "kgPorKit": 10, "kg_racao": 0, "kg_total": 10, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit família protegida 10kg", "produtoId": "familia-protegida-10kg", "kg_por_kit": 10, "produto_id": "familia-protegida-10kg", "quantidade": 1, "valorTotal": 120, "alimentosKg": 10, "kgAlimentos": 10, "totalPedido": 120, "valor_total": 120, "alimentos_kg": 10, "kgPorUnidade": 10, "kg_alimentos": 10, "valorUnitario": 120, "kg_por_unidade": 10, "valor_unitario": 120, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-familia-protegida-10kg-1796575865735", "external_reference": "kit-alimento-familia-protegida-10kg-1796575865735", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-7bd353c5-8b82-4038-8d8b-01371d006ed9	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-7bd353c5-8b82-4038-8d8b-01371d006ed9	\N	\N	120.00	\N	f	\N	\N	\N
b906a9f1-0df7-486a-84ec-e6adabca148f	racao-ong-20kg-1796593885294	\N	\N	aguardando_pagamento	kit_racao	Kit ONG 20kg	racao	\N	\N	\N	\N	1	285	0	285	285	retirada	\N	\N	\N	\N	\N	2026-12-06 21:51:25.536+00	2026-12-06 21:51:25.536+00	\N	\N	\N	\N	\N	0	\N	{"kit": "ong-20kg", "tipo": "kit_racao", "kitId": "ong-20kg", "valor": 285, "kit_id": "ong-20kg", "origem": "checkout-kit-solidario", "titulo": "Kit ONG 20kg", "kgRacao": 20, "kgTotal": 20, "produto": "ong-20kg", "racaoKg": 20, "kg_racao": 20, "kg_total": 20, "racao_kg": 20, "categoria": "racao", "descricao": "Apoio maior para protetores e ações de cuidado animal.", "produtoId": "ong-20kg", "produto_id": "ong-20kg", "quantidade": 1, "valorTotal": 285, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 285, "valor_total": 285, "alimentos_kg": 0, "kgPorUnidade": 20, "kg_alimentos": 0, "valorUnitario": 285, "kg_por_unidade": 20, "valor_unitario": 285, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-ong-20kg-1796593885294", "external_reference": "racao-ong-20kg-1796593885294", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-61220421-5981-426b-806e-63e8ea5f6e66	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-61220421-5981-426b-806e-63e8ea5f6e66	\N	\N	285.00	\N	f	\N	\N	\N
206b4969-b321-4ff9-b398-678f643e150b	kit-alimento-familia-protegida-10kg-1796647758270	\N	\N	aguardando_pagamento	kit-alimento	Kit Família Protegida 10kg	kit-alimentacao	\N	\N	\N	\N	1	120	0	120	120	retirada	\N	\N	\N	\N	\N	2026-12-07 12:49:18.616+00	2026-12-07 12:49:18.616+00	\N	\N	\N	\N	\N	0	\N	{"kg": 10, "kit": "familia-protegida-10kg", "tipo": "kit-alimento", "admin": false, "kitId": "familia-protegida-10kg", "teste": false, "valor": 120, "kit_id": "familia-protegida-10kg", "origem": "checkout-kit-solidario", "titulo": "Kit Família Protegida 10kg", "kgRacao": 0, "kgTotal": 10, "produto": "familia-protegida-10kg", "racaoKg": 0, "kgPorKit": 10, "kg_racao": 0, "kg_total": 10, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit família protegida 10kg", "produtoId": "familia-protegida-10kg", "kg_por_kit": 10, "produto_id": "familia-protegida-10kg", "quantidade": 1, "valorTotal": 120, "alimentosKg": 10, "kgAlimentos": 10, "totalPedido": 120, "valor_total": 120, "alimentos_kg": 10, "kgPorUnidade": 10, "kg_alimentos": 10, "valorUnitario": 120, "kg_por_unidade": 10, "valor_unitario": 120, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-familia-protegida-10kg-1796647758270", "external_reference": "kit-alimento-familia-protegida-10kg-1796647758270", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-2849a19f-05cb-46b7-9a08-88a4ebe1fafc	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-2849a19f-05cb-46b7-9a08-88a4ebe1fafc	\N	\N	120.00	\N	f	\N	\N	\N
7c792c2c-832f-40df-b1d7-a33c33255d5e	kit-alimento-cesta-basica-14kg-1796558542487	\N	\N	aguardando_pagamento	kit-alimento	Kit Cesta Básica 14kg	kit-alimentacao	\N	\N	\N	\N	1	150	0	150	150	retirada	\N	\N	\N	\N	\N	2026-12-06 12:02:22.804+00	2026-12-06 12:02:22.804+00	\N	\N	\N	\N	\N	0	\N	{"kg": 14, "kit": "cesta-basica-14kg", "tipo": "kit-alimento", "admin": false, "kitId": "cesta-basica-14kg", "teste": false, "valor": 150, "kit_id": "cesta-basica-14kg", "origem": "checkout-kit-solidario", "titulo": "Kit Cesta Básica 14kg", "kgRacao": 0, "kgTotal": 14, "produto": "cesta-basica-14kg", "racaoKg": 0, "kgPorKit": 14, "kg_racao": 0, "kg_total": 14, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit cesta básica 14kg", "produtoId": "cesta-basica-14kg", "kg_por_kit": 14, "produto_id": "cesta-basica-14kg", "quantidade": 1, "valorTotal": 150, "alimentosKg": 14, "kgAlimentos": 14, "totalPedido": 150, "valor_total": 150, "alimentos_kg": 14, "kgPorUnidade": 14, "kg_alimentos": 14, "valorUnitario": 150, "kg_por_unidade": 14, "valor_unitario": 150, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-cesta-basica-14kg-1796558542487", "external_reference": "kit-alimento-cesta-basica-14kg-1796558542487", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-551204a7-6f11-4529-843f-7eb817817e4a	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-551204a7-6f11-4529-843f-7eb817817e4a	\N	\N	150.00	\N	f	\N	\N	\N
98f3f3e1-5bdf-48da-9e01-2efbbf32b569	racao-racao-solidaria-1kg-1796575852762	\N	\N	aguardando_pagamento	kit_racao	Kit Ração Solidária 1kg	racao	\N	\N	\N	\N	1	20	0	20	20	retirada	\N	\N	\N	\N	\N	2026-12-06 16:50:52.893+00	2026-12-06 16:50:52.893+00	\N	\N	\N	\N	\N	0	\N	{"kit": "racao-solidaria-1kg", "tipo": "kit_racao", "kitId": "racao-solidaria-1kg", "valor": 20, "kit_id": "racao-solidaria-1kg", "origem": "checkout-kit-solidario", "titulo": "Kit Ração Solidária 1kg", "kgRacao": 1, "kgTotal": 1, "produto": "racao-solidaria-1kg", "racaoKg": 1, "kg_racao": 1, "kg_total": 1, "racao_kg": 1, "categoria": "racao", "descricao": "Ajuda na compra de ração para cães e gatos em situação de abandono.", "produtoId": "racao-solidaria-1kg", "produto_id": "racao-solidaria-1kg", "quantidade": 1, "valorTotal": 20, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 20, "valor_total": 20, "alimentos_kg": 0, "kgPorUnidade": 1, "kg_alimentos": 0, "valorUnitario": 20, "kg_por_unidade": 1, "valor_unitario": 20, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-racao-solidaria-1kg-1796575852762", "external_reference": "racao-racao-solidaria-1kg-1796575852762", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-3f17acf5-a7eb-4965-a551-ba695a78a4f7	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-3f17acf5-a7eb-4965-a551-ba695a78a4f7	\N	\N	20.00	\N	f	\N	\N	\N
d75c4c4c-f706-4053-a3f2-a890ab59feef	kit-alimento-cesta-solidaria-5kg-1796575871762	\N	\N	aguardando_pagamento	kit-alimento	Kit Cesta Solidária 5kg	kit-alimentacao	\N	\N	\N	\N	1	55	0	55	55	retirada	\N	\N	\N	\N	\N	2026-12-06 16:51:11.901+00	2026-12-06 16:51:11.901+00	\N	\N	\N	\N	\N	0	\N	{"kg": 5, "kit": "cesta-solidaria-5kg", "tipo": "kit-alimento", "admin": false, "kitId": "cesta-solidaria-5kg", "teste": false, "valor": 55, "kit_id": "cesta-solidaria-5kg", "origem": "checkout-kit-solidario", "titulo": "Kit Cesta Solidária 5kg", "kgRacao": 0, "kgTotal": 5, "produto": "cesta-solidaria-5kg", "racaoKg": 0, "kgPorKit": 5, "kg_racao": 0, "kg_total": 5, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit cesta solidária 5kg", "produtoId": "cesta-solidaria-5kg", "kg_por_kit": 5, "produto_id": "cesta-solidaria-5kg", "quantidade": 1, "valorTotal": 55, "alimentosKg": 5, "kgAlimentos": 5, "totalPedido": 55, "valor_total": 55, "alimentos_kg": 5, "kgPorUnidade": 5, "kg_alimentos": 5, "valorUnitario": 55, "kg_por_unidade": 5, "valor_unitario": 55, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-cesta-solidaria-5kg-1796575871762", "external_reference": "kit-alimento-cesta-solidaria-5kg-1796575871762", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-eb2bf156-37aa-46f3-833a-e4a3982740a8	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-eb2bf156-37aa-46f3-833a-e4a3982740a8	\N	\N	55.00	\N	f	\N	\N	\N
eb50e354-f876-4c86-849f-821126a52348	racao-racao-solidaria-1kg-1796607349229	\N	\N	aguardando_pagamento	kit_racao	Kit Ração Solidária 1kg	racao	\N	\N	\N	\N	1	20	0	20	20	retirada	\N	\N	\N	\N	\N	2026-12-07 01:35:49.526+00	2026-12-07 01:35:49.526+00	\N	\N	\N	\N	\N	0	\N	{"kit": "racao-solidaria-1kg", "tipo": "kit_racao", "kitId": "racao-solidaria-1kg", "valor": 20, "kit_id": "racao-solidaria-1kg", "origem": "checkout-kit-solidario", "titulo": "Kit Ração Solidária 1kg", "kgRacao": 1, "kgTotal": 1, "produto": "racao-solidaria-1kg", "racaoKg": 1, "kg_racao": 1, "kg_total": 1, "racao_kg": 1, "categoria": "racao", "descricao": "Ajuda na compra de ração para cães e gatos em situação de abandono.", "produtoId": "racao-solidaria-1kg", "produto_id": "racao-solidaria-1kg", "quantidade": 1, "valorTotal": 20, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 20, "valor_total": 20, "alimentos_kg": 0, "kgPorUnidade": 1, "kg_alimentos": 0, "valorUnitario": 20, "kg_por_unidade": 1, "valor_unitario": 20, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-racao-solidaria-1kg-1796607349229", "external_reference": "racao-racao-solidaria-1kg-1796607349229", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-50392585-d01d-41be-a8f4-61766fab44a2	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-50392585-d01d-41be-a8f4-61766fab44a2	\N	\N	20.00	\N	f	\N	\N	\N
a4a7af49-62e2-40b9-91fc-d92e9a3f2071	teste-revela-ingresso-02	\N	\N	pago	ingresso	ingresso-revela-02	ingresso-projeto-revela	\N	\N	\N	\N	1	100	0	100	100	retirada	\N	\N	\N	\N	\N	2026-12-06 03:53:08.415963+00	2026-12-06 03:53:08.415963+00	\N	\N	\N	\N	\N	0	\N	{"tipo": "ingresso", "valor": 100, "titulo": "Ingresso Projeto Revela 02", "projeto": "hot-dogueres-revela", "termometro": "projeto-revela"}	\N	\N	\N	\N	100.00	\N	t	Ingresso Projeto Revela 02	hot-dogueres-revela	projeto-revela
00c1eafb-ebeb-4cc0-857e-cb41e7c4ba76	teste-revela-ingresso-03	\N	\N	pago	ingresso	ingresso-revela-03	ingresso-projeto-revela	\N	\N	\N	\N	1	100	0	100	100	retirada	\N	\N	\N	\N	\N	2026-12-06 03:53:08.415963+00	2026-12-06 03:53:08.415963+00	\N	\N	\N	\N	\N	0	\N	{"tipo": "ingresso", "valor": 100, "titulo": "Ingresso Projeto Revela 03", "projeto": "hot-dogueres-revela", "termometro": "projeto-revela"}	\N	\N	\N	\N	100.00	\N	t	Ingresso Projeto Revela 03	hot-dogueres-revela	projeto-revela
0fa7db6e-e3dd-4481-9375-0585647d1ea6	teste-revela-cota-01	\N	\N	pago	cota	cota-revela-01	cota-projeto-revela	\N	\N	\N	\N	1	100	0	100	100	doacao	\N	\N	\N	\N	\N	2026-12-06 03:53:08.415963+00	2026-12-06 03:53:08.415963+00	\N	\N	\N	\N	\N	0	\N	{"tipo": "cota", "valor": 100, "titulo": "1ª Cota Projeto Revela", "projeto": "hot-dogueres-revela", "termometro": "projeto-revela"}	\N	\N	\N	\N	100.00	\N	f	1ª Cota Projeto Revela	hot-dogueres-revela	projeto-revela
4373e292-a911-434a-88e9-0d75e9ae1fbf	teste-revela-cota-02	\N	\N	pago	cota	cota-revela-02	cota-projeto-revela	\N	\N	\N	\N	1	200	0	200	200	doacao	\N	\N	\N	\N	\N	2026-12-06 03:53:08.415963+00	2026-12-06 03:53:08.415963+00	\N	\N	\N	\N	\N	0	\N	{"tipo": "cota", "valor": 200, "titulo": "2ª Cota Projeto Revela", "projeto": "hot-dogueres-revela", "termometro": "projeto-revela"}	\N	\N	\N	\N	200.00	\N	f	2ª Cota Projeto Revela	hot-dogueres-revela	projeto-revela
55151f1d-89c4-4ba3-a3ca-404e6c9831b8	racao-patinhas-felizes-5kg-1796520187922	\N	\N	aguardando_pagamento	kit_racao	Kit Patinhas Felizes 5kg	racao	\N	\N	\N	\N	1	75	0	75	75	retirada	\N	\N	\N	\N	\N	2026-12-06 01:23:08.047+00	2026-12-06 01:23:08.047+00	\N	\N	\N	\N	\N	0	\N	{"kit": "patinhas-felizes-5kg", "tipo": "kit_racao", "kitId": "patinhas-felizes-5kg", "valor": 75, "kit_id": "patinhas-felizes-5kg", "origem": "checkout-kit-solidario", "titulo": "Kit Patinhas Felizes 5kg", "kgRacao": 5, "kgTotal": 5, "produto": "patinhas-felizes-5kg", "racaoKg": 5, "kg_racao": 5, "kg_total": 5, "racao_kg": 5, "categoria": "racao", "descricao": "Contribuição para compra, transporte e entrega de ração.", "produtoId": "patinhas-felizes-5kg", "produto_id": "patinhas-felizes-5kg", "quantidade": 1, "valorTotal": 75, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 75, "valor_total": 75, "alimentos_kg": 0, "kgPorUnidade": 5, "kg_alimentos": 0, "valorUnitario": 75, "kg_por_unidade": 5, "valor_unitario": 75, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-patinhas-felizes-5kg-1796520187922", "external_reference": "racao-patinhas-felizes-5kg-1796520187922", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-6f1e0106-bdd4-48d2-8893-1807313dadfb	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-6f1e0106-bdd4-48d2-8893-1807313dadfb	\N	\N	75.00	\N	f	Kit Patinhas Felizes 5kg	\N	\N
dbd45056-32dd-499d-8fba-c78ef72c6bf8	kit-alimento-cesta-basica-14kg-1796520190630	\N	\N	aguardando_pagamento	kit-alimento	Kit Cesta Básica 14kg	kit-alimentacao	\N	\N	\N	\N	1	150	0	150	150	retirada	\N	\N	\N	\N	\N	2026-12-06 01:23:10.768+00	2026-12-06 01:23:10.768+00	\N	\N	\N	\N	\N	0	\N	{"kg": 14, "kit": "cesta-basica-14kg", "tipo": "kit-alimento", "admin": false, "kitId": "cesta-basica-14kg", "teste": false, "valor": 150, "kit_id": "cesta-basica-14kg", "origem": "checkout-kit-solidario", "titulo": "Kit Cesta Básica 14kg", "kgRacao": 0, "kgTotal": 14, "produto": "cesta-basica-14kg", "racaoKg": 0, "kgPorKit": 14, "kg_racao": 0, "kg_total": 14, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit cesta básica 14kg", "produtoId": "cesta-basica-14kg", "kg_por_kit": 14, "produto_id": "cesta-basica-14kg", "quantidade": 1, "valorTotal": 150, "alimentosKg": 14, "kgAlimentos": 14, "totalPedido": 150, "valor_total": 150, "alimentos_kg": 14, "kgPorUnidade": 14, "kg_alimentos": 14, "valorUnitario": 150, "kg_por_unidade": 14, "valor_unitario": 150, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-cesta-basica-14kg-1796520190630", "external_reference": "kit-alimento-cesta-basica-14kg-1796520190630", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-4c8486a9-5d25-4fb1-85ec-6fb9d99f8e6c	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-4c8486a9-5d25-4fb1-85ec-6fb9d99f8e6c	\N	\N	150.00	\N	f	Kit Cesta Básica 14kg	\N	\N
d844a4ae-d4cf-4488-9ca9-7b3a1f983db8	kit-alimento-familia-protegida-10kg-1796520191948	\N	\N	aguardando_pagamento	kit-alimento	Kit Família Protegida 10kg	kit-alimentacao	\N	\N	\N	\N	1	120	0	120	120	retirada	\N	\N	\N	\N	\N	2026-12-06 01:23:12.081+00	2026-12-06 01:23:12.081+00	\N	\N	\N	\N	\N	0	\N	{"kg": 10, "kit": "familia-protegida-10kg", "tipo": "kit-alimento", "admin": false, "kitId": "familia-protegida-10kg", "teste": false, "valor": 120, "kit_id": "familia-protegida-10kg", "origem": "checkout-kit-solidario", "titulo": "Kit Família Protegida 10kg", "kgRacao": 0, "kgTotal": 10, "produto": "familia-protegida-10kg", "racaoKg": 0, "kgPorKit": 10, "kg_racao": 0, "kg_total": 10, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit família protegida 10kg", "produtoId": "familia-protegida-10kg", "kg_por_kit": 10, "produto_id": "familia-protegida-10kg", "quantidade": 1, "valorTotal": 120, "alimentosKg": 10, "kgAlimentos": 10, "totalPedido": 120, "valor_total": 120, "alimentos_kg": 10, "kgPorUnidade": 10, "kg_alimentos": 10, "valorUnitario": 120, "kg_por_unidade": 10, "valor_unitario": 120, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-familia-protegida-10kg-1796520191948", "external_reference": "kit-alimento-familia-protegida-10kg-1796520191948", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-662861f3-6f73-4383-8ea6-738ea3f641b8	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-662861f3-6f73-4383-8ea6-738ea3f641b8	\N	\N	120.00	\N	f	Kit Família Protegida 10kg	\N	\N
04cb62e2-e2af-4c71-97d3-3eb0241f2203	kit-alimento-cesta-solidaria-5kg-1796520193356	\N	\N	aguardando_pagamento	kit-alimento	Kit Cesta Solidária 5kg	kit-alimentacao	\N	\N	\N	\N	1	55	0	55	55	retirada	\N	\N	\N	\N	\N	2026-12-06 01:23:13.497+00	2026-12-06 01:23:13.497+00	\N	\N	\N	\N	\N	0	\N	{"kg": 5, "kit": "cesta-solidaria-5kg", "tipo": "kit-alimento", "admin": false, "kitId": "cesta-solidaria-5kg", "teste": false, "valor": 55, "kit_id": "cesta-solidaria-5kg", "origem": "checkout-kit-solidario", "titulo": "Kit Cesta Solidária 5kg", "kgRacao": 0, "kgTotal": 5, "produto": "cesta-solidaria-5kg", "racaoKg": 0, "kgPorKit": 5, "kg_racao": 0, "kg_total": 5, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit cesta solidária 5kg", "produtoId": "cesta-solidaria-5kg", "kg_por_kit": 5, "produto_id": "cesta-solidaria-5kg", "quantidade": 1, "valorTotal": 55, "alimentosKg": 5, "kgAlimentos": 5, "totalPedido": 55, "valor_total": 55, "alimentos_kg": 5, "kgPorUnidade": 5, "kg_alimentos": 5, "valorUnitario": 55, "kg_por_unidade": 5, "valor_unitario": 55, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-cesta-solidaria-5kg-1796520193356", "external_reference": "kit-alimento-cesta-solidaria-5kg-1796520193356", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-aa2c6cd0-1d0b-4bda-b7dd-54bbc66b45e9	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-aa2c6cd0-1d0b-4bda-b7dd-54bbc66b45e9	\N	\N	55.00	\N	f	Kit Cesta Solidária 5kg	\N	\N
24a6e662-5d96-47b4-be04-947a7c2f03ee	racao-ong-20kg-1796648854300	\N	\N	aguardando_pagamento	kit_racao	Kit ONG 20kg	racao	\N	\N	\N	\N	1	285	0	285	285	retirada	\N	\N	\N	\N	\N	2026-12-07 13:07:34.601+00	2026-12-07 13:07:34.601+00	\N	\N	\N	\N	\N	0	\N	{"kit": "ong-20kg", "tipo": "kit_racao", "kitId": "ong-20kg", "valor": 285, "kit_id": "ong-20kg", "origem": "checkout-kit-solidario", "titulo": "Kit ONG 20kg", "kgRacao": 20, "kgTotal": 20, "produto": "ong-20kg", "racaoKg": 20, "kg_racao": 20, "kg_total": 20, "racao_kg": 20, "categoria": "racao", "descricao": "Apoio maior para protetores e ações de cuidado animal.", "produtoId": "ong-20kg", "produto_id": "ong-20kg", "quantidade": 1, "valorTotal": 285, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 285, "valor_total": 285, "alimentos_kg": 0, "kgPorUnidade": 20, "kg_alimentos": 0, "valorUnitario": 285, "kg_por_unidade": 20, "valor_unitario": 285, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-ong-20kg-1796648854300", "external_reference": "racao-ong-20kg-1796648854300", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-95d1566e-5a86-40cb-b7d8-ada0a4bcfccf	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-95d1566e-5a86-40cb-b7d8-ada0a4bcfccf	\N	\N	285.00	\N	f	\N	\N	\N
ba73903b-09b9-4fb1-973c-d9672874d5cd	kit-alimento-familia-protegida-10kg-1796669784864	\N	\N	aguardando_pagamento	kit-alimento	Kit Família Protegida 10kg	kit-alimentacao	\N	\N	\N	\N	1	120	0	120	120	retirada	\N	\N	\N	\N	\N	2026-12-07 18:56:25.177+00	2026-12-07 18:56:25.177+00	\N	\N	\N	\N	\N	0	\N	{"kg": 10, "kit": "familia-protegida-10kg", "tipo": "kit-alimento", "admin": false, "kitId": "familia-protegida-10kg", "teste": false, "valor": 120, "kit_id": "familia-protegida-10kg", "origem": "checkout-kit-solidario", "titulo": "Kit Família Protegida 10kg", "kgRacao": 0, "kgTotal": 10, "produto": "familia-protegida-10kg", "racaoKg": 0, "kgPorKit": 10, "kg_racao": 0, "kg_total": 10, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit família protegida 10kg", "produtoId": "familia-protegida-10kg", "kg_por_kit": 10, "produto_id": "familia-protegida-10kg", "quantidade": 1, "valorTotal": 120, "alimentosKg": 10, "kgAlimentos": 10, "totalPedido": 120, "valor_total": 120, "alimentos_kg": 10, "kgPorUnidade": 10, "kg_alimentos": 10, "valorUnitario": 120, "kg_por_unidade": 10, "valor_unitario": 120, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-familia-protegida-10kg-1796669784864", "external_reference": "kit-alimento-familia-protegida-10kg-1796669784864", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-e9bb1ed3-1f9b-4d45-818b-0db080af92fe	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-e9bb1ed3-1f9b-4d45-818b-0db080af92fe	\N	\N	120.00	\N	f	\N	\N	\N
38ba1bed-b628-46a6-98e8-bfa745ceee91	kit-alimento-cesta-solidaria-5kg-1796672846878	\N	\N	aguardando_pagamento	kit-alimento	Kit Cesta Solidária 5kg	kit-alimentacao	\N	\N	\N	\N	1	55	0	55	55	retirada	\N	\N	\N	\N	\N	2026-12-07 19:47:27.225+00	2026-12-07 19:47:27.225+00	\N	\N	\N	\N	\N	0	\N	{"kg": 5, "kit": "cesta-solidaria-5kg", "tipo": "kit-alimento", "admin": false, "kitId": "cesta-solidaria-5kg", "teste": false, "valor": 55, "kit_id": "cesta-solidaria-5kg", "origem": "checkout-kit-solidario", "titulo": "Kit Cesta Solidária 5kg", "kgRacao": 0, "kgTotal": 5, "produto": "cesta-solidaria-5kg", "racaoKg": 0, "kgPorKit": 5, "kg_racao": 0, "kg_total": 5, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit cesta solidária 5kg", "produtoId": "cesta-solidaria-5kg", "kg_por_kit": 5, "produto_id": "cesta-solidaria-5kg", "quantidade": 1, "valorTotal": 55, "alimentosKg": 5, "kgAlimentos": 5, "totalPedido": 55, "valor_total": 55, "alimentos_kg": 5, "kgPorUnidade": 5, "kg_alimentos": 5, "valorUnitario": 55, "kg_por_unidade": 5, "valor_unitario": 55, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-cesta-solidaria-5kg-1796672846878", "external_reference": "kit-alimento-cesta-solidaria-5kg-1796672846878", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-2ab79d96-a78c-4c6f-bb28-6980e5949ae6	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-2ab79d96-a78c-4c6f-bb28-6980e5949ae6	\N	\N	55.00	\N	f	\N	\N	\N
f6db1978-b2be-4414-81d5-6080938b895b	racao-racao-solidaria-1kg-1796672964901	\N	\N	aguardando_pagamento	kit_racao	Kit Ração Solidária 1kg	racao	\N	\N	\N	\N	1	20	0	20	20	retirada	\N	\N	\N	\N	\N	2026-12-07 19:49:25.141+00	2026-12-07 19:49:25.141+00	\N	\N	\N	\N	\N	0	\N	{"kit": "racao-solidaria-1kg", "tipo": "kit_racao", "kitId": "racao-solidaria-1kg", "valor": 20, "kit_id": "racao-solidaria-1kg", "origem": "checkout-kit-solidario", "titulo": "Kit Ração Solidária 1kg", "kgRacao": 1, "kgTotal": 1, "produto": "racao-solidaria-1kg", "racaoKg": 1, "kg_racao": 1, "kg_total": 1, "racao_kg": 1, "categoria": "racao", "descricao": "Ajuda na compra de ração para cães e gatos em situação de abandono.", "produtoId": "racao-solidaria-1kg", "produto_id": "racao-solidaria-1kg", "quantidade": 1, "valorTotal": 20, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 20, "valor_total": 20, "alimentos_kg": 0, "kgPorUnidade": 1, "kg_alimentos": 0, "valorUnitario": 20, "kg_por_unidade": 1, "valor_unitario": 20, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-racao-solidaria-1kg-1796672964901", "external_reference": "racao-racao-solidaria-1kg-1796672964901", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-e45f6d4b-fcf3-4f73-a321-544b290265ea	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-e45f6d4b-fcf3-4f73-a321-544b290265ea	\N	\N	20.00	\N	f	\N	\N	\N
4315ecd7-62b6-4734-9506-534c3fbca2c2	racao-racao-solidaria-1kg-1796672983826	\N	\N	aguardando_pagamento	kit_racao	Kit Ração Solidária 1kg	racao	\N	\N	\N	\N	1	20	0	20	20	retirada	\N	\N	\N	\N	\N	2026-12-07 19:49:43.967+00	2026-12-07 19:49:43.967+00	\N	\N	\N	\N	\N	0	\N	{"kit": "racao-solidaria-1kg", "tipo": "kit_racao", "kitId": "racao-solidaria-1kg", "valor": 20, "kit_id": "racao-solidaria-1kg", "origem": "checkout-kit-solidario", "titulo": "Kit Ração Solidária 1kg", "kgRacao": 1, "kgTotal": 1, "produto": "racao-solidaria-1kg", "racaoKg": 1, "kg_racao": 1, "kg_total": 1, "racao_kg": 1, "categoria": "racao", "descricao": "Ajuda na compra de ração para cães e gatos em situação de abandono.", "produtoId": "racao-solidaria-1kg", "produto_id": "racao-solidaria-1kg", "quantidade": 1, "valorTotal": 20, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 20, "valor_total": 20, "alimentos_kg": 0, "kgPorUnidade": 1, "kg_alimentos": 0, "valorUnitario": 20, "kg_por_unidade": 1, "valor_unitario": 20, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-racao-solidaria-1kg-1796672983826", "external_reference": "racao-racao-solidaria-1kg-1796672983826", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-a51238db-d8de-49fa-9bf2-137af68c40b1	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-a51238db-d8de-49fa-9bf2-137af68c40b1	\N	\N	20.00	\N	f	\N	\N	\N
88f243bb-d83f-47f6-a06c-a4ccb2ff7413	racao-racao-solidaria-1kg-1796672995336	\N	\N	aguardando_pagamento	kit_racao	Kit Ração Solidária 1kg	racao	\N	\N	\N	\N	1	20	0	20	20	retirada	\N	\N	\N	\N	\N	2026-12-07 19:49:55.489+00	2026-12-07 19:49:55.489+00	\N	\N	\N	\N	\N	0	\N	{"kit": "racao-solidaria-1kg", "tipo": "kit_racao", "kitId": "racao-solidaria-1kg", "valor": 20, "kit_id": "racao-solidaria-1kg", "origem": "checkout-kit-solidario", "titulo": "Kit Ração Solidária 1kg", "kgRacao": 1, "kgTotal": 1, "produto": "racao-solidaria-1kg", "racaoKg": 1, "kg_racao": 1, "kg_total": 1, "racao_kg": 1, "categoria": "racao", "descricao": "Ajuda na compra de ração para cães e gatos em situação de abandono.", "produtoId": "racao-solidaria-1kg", "produto_id": "racao-solidaria-1kg", "quantidade": 1, "valorTotal": 20, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 20, "valor_total": 20, "alimentos_kg": 0, "kgPorUnidade": 1, "kg_alimentos": 0, "valorUnitario": 20, "kg_por_unidade": 1, "valor_unitario": 20, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-racao-solidaria-1kg-1796672995336", "external_reference": "racao-racao-solidaria-1kg-1796672995336", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-039873c3-5e1c-4cc1-8526-c795a8f55ae9	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-039873c3-5e1c-4cc1-8526-c795a8f55ae9	\N	\N	20.00	\N	f	\N	\N	\N
7c088f45-26ab-498f-8e97-eaad1474de66	racao-ong-20kg-1796673809398	\N	\N	aguardando_pagamento	kit_racao	Kit ONG 20kg	racao	\N	\N	\N	\N	1	285	0	285	285	retirada	\N	\N	\N	\N	\N	2026-12-07 20:03:29.74+00	2026-12-07 20:03:29.74+00	\N	\N	\N	\N	\N	0	\N	{"kit": "ong-20kg", "tipo": "kit_racao", "kitId": "ong-20kg", "valor": 285, "kit_id": "ong-20kg", "origem": "checkout-kit-solidario", "titulo": "Kit ONG 20kg", "kgRacao": 20, "kgTotal": 20, "produto": "ong-20kg", "racaoKg": 20, "kg_racao": 20, "kg_total": 20, "racao_kg": 20, "categoria": "racao", "descricao": "Apoio maior para protetores e ações de cuidado animal.", "produtoId": "ong-20kg", "produto_id": "ong-20kg", "quantidade": 1, "valorTotal": 285, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 285, "valor_total": 285, "alimentos_kg": 0, "kgPorUnidade": 20, "kg_alimentos": 0, "valorUnitario": 285, "kg_por_unidade": 20, "valor_unitario": 285, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-ong-20kg-1796673809398", "external_reference": "racao-ong-20kg-1796673809398", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-52ae8f6b-5a43-4ea7-aa6b-847560f989d6	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-52ae8f6b-5a43-4ea7-aa6b-847560f989d6	\N	\N	285.00	\N	f	\N	\N	\N
dccaca6b-45b1-495a-b479-910bc71855b0	racao-ong-20kg-1796673829974	\N	\N	aguardando_pagamento	kit_racao	Kit ONG 20kg	racao	\N	\N	\N	\N	1	285	0	285	285	retirada	\N	\N	\N	\N	\N	2026-12-07 20:03:50.113+00	2026-12-07 20:03:50.113+00	\N	\N	\N	\N	\N	0	\N	{"kit": "ong-20kg", "tipo": "kit_racao", "kitId": "ong-20kg", "valor": 285, "kit_id": "ong-20kg", "origem": "checkout-kit-solidario", "titulo": "Kit ONG 20kg", "kgRacao": 20, "kgTotal": 20, "produto": "ong-20kg", "racaoKg": 20, "kg_racao": 20, "kg_total": 20, "racao_kg": 20, "categoria": "racao", "descricao": "Apoio maior para protetores e ações de cuidado animal.", "produtoId": "ong-20kg", "produto_id": "ong-20kg", "quantidade": 1, "valorTotal": 285, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 285, "valor_total": 285, "alimentos_kg": 0, "kgPorUnidade": 20, "kg_alimentos": 0, "valorUnitario": 285, "kg_por_unidade": 20, "valor_unitario": 285, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-ong-20kg-1796673829974", "external_reference": "racao-ong-20kg-1796673829974", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-979e9bbe-559c-4858-9c3d-5d12bcfd69e9	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-979e9bbe-559c-4858-9c3d-5d12bcfd69e9	\N	\N	285.00	\N	f	\N	\N	\N
\.


--
-- Data for Name: backup_ranking_pontuacoes_antes_zerar_2026_12_07; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.backup_ranking_pontuacoes_antes_zerar_2026_12_07 (id, usuario_id, participante_nome, participante_documento, participante_email, participante_telefone, categoria, origem, tipo_acao, descricao, pontos, quantidade, multiplicador, referencia_tabela, referencia_id, external_reference, payment_id, status, aprovado, validado_por, validado_em, observacao, metadata, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: camisa_tamanhos; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.camisa_tamanhos (id, camisa_id, tamanho, quantidade_total, quantidade_vendida) FROM stdin;
5e8a1c4a-a308-468f-ba5b-0108b21f092a	a4635274-de26-4656-9c26-143a14384e78	PP	100	0
ed059e49-6d09-4c3c-a06e-adcb5561b13d	a4635274-de26-4656-9c26-143a14384e78	P	100	0
9c7bc7a0-bee4-4022-b396-f379d81d08dd	a4635274-de26-4656-9c26-143a14384e78	M	100	0
fee7b16a-a3da-488e-b428-2ffee3ed8875	a4635274-de26-4656-9c26-143a14384e78	G	100	0
44b95882-9ec6-4d4e-8842-d30e33228e02	a4635274-de26-4656-9c26-143a14384e78	GG	100	0
0663109f-8176-48ce-9d2c-b6f260e64e64	a4635274-de26-4656-9c26-143a14384e78	XG	100	0
cfbd2359-2008-4501-b90c-ff72f43934a2	22238f76-d5a5-4016-920e-0b8ba6a12215	PP	100	0
88aec553-ec2e-4881-8090-65896a719b25	22238f76-d5a5-4016-920e-0b8ba6a12215	P	100	0
f0c2da9f-1747-4e98-bc00-22445d178565	22238f76-d5a5-4016-920e-0b8ba6a12215	M	100	0
995c62cf-6dab-4017-9cb9-251468e91b53	22238f76-d5a5-4016-920e-0b8ba6a12215	G	100	0
6f3a9bc6-2bbb-4cb1-a452-5e0c7c9debcc	22238f76-d5a5-4016-920e-0b8ba6a12215	GG	100	0
b69e277b-253f-40b6-b1a6-94f07ae311ff	22238f76-d5a5-4016-920e-0b8ba6a12215	XG	100	0
\.


--
-- Data for Name: camisas; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.camisas (id, evento_id, nome, descricao, tecido, preco, imagem_url, pre_venda_ini, pre_venda_fim, data_entrega, ativo, created_at) FROM stdin;
a4635274-de26-4656-9c26-143a14384e78	f59efa5f-4f36-4384-a882-c07158231202	Camisa Oficial - Algodão	Camisa oficial 100% algodão. Entrega no evento Dia das Crianças.	ALGODAO	89.90	\N	2026-09-20 23:57:29.309+00	2026-09-26 02:59:59+00	2026-10-12 03:00:00+00	t	2026-09-20 00:48:54.875+00
22238f76-d5a5-4016-920e-0b8ba6a12215	f59efa5f-4f36-4384-a882-c07158231202	Camisa Game - Dry Fit	Camisa Game em tecido Dry Fit. Entrega no evento Dia das Crianças.	DRY_FIT	89.90	\N	2026-09-20 23:57:29.793+00	2026-09-26 02:59:59+00	2026-10-12 03:00:00+00	t	2026-09-20 00:48:55.358+00
\.


--
-- Data for Name: clube_compras_processadas; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.clube_compras_processadas (id, external_reference, usuario_id, membro_id, cpf, nome, email, telefone, plano, valor, ciclo, status, kg_alimentos, created_at) FROM stdin;
\.


--
-- Data for Name: clube_membros; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.clube_membros (id, pessoa_id, plano, valor, periodicidade, status, mercado_pago_preapproval_id, mercado_pago_init_point, external_reference, created_at, updated_at) FROM stdin;
23401d38-8a94-4d9f-8a1f-bfebaa8c7824	68c6489e-d43d-40f1-a149-8f89a37a9d63	apoiador	19.90	mensal	iniciando	\N	\N	clube-apoiador-1791410864525	2026-10-07 22:07:46.808127+00	2026-10-07 22:07:46.808127+00
77679233-327d-4c79-8c81-0ee8c0c611b5	68c6489e-d43d-40f1-a149-8f89a37a9d63	fundador	39.90	mensal	iniciando	\N	\N	clube-fundador-1791571928560	2026-10-09 18:52:09.153555+00	2026-10-09 18:52:09.153555+00
75bf7734-1aac-47c0-ab9f-50b930fe6fb5	3c0bab86-7403-4036-b318-1c3365a279c1	apoiador	19.90	mensal	iniciando	\N	\N	clube-apoiador-1791579621806	2026-10-09 21:00:23.939288+00	2026-10-09 21:00:23.939288+00
34518b69-026f-4937-89ee-c4bcda92a1f6	3c0bab86-7403-4036-b318-1c3365a279c1	apoiador	19.90	mensal	iniciando	\N	\N	clube-apoiador-1791579777541	2026-10-09 21:02:58.457006+00	2026-10-09 21:02:58.457006+00
4e1fecca-3efc-4e21-a775-0a3bc830c164	a5b1ba5b-9c56-4107-8747-3003b7584c69	apoiador	1.00	mensal	iniciando	\N	\N	clube-apoiador-1791582521293	2026-10-09 21:48:42.906262+00	2026-10-09 21:48:42.906262+00
6105a1df-0c36-4aaa-a93c-31832488f827	ccdc0279-c50a-4ec9-bc62-5a3b9ba212c5	apoiador	19.90	mensal	iniciando	\N	\N	clube-apoiador-1791988640827	2026-10-14 14:37:22.232469+00	2026-10-14 14:37:22.232469+00
1c195cc4-9dea-45f5-a076-c61be2987c89	f141fe86-f2ab-416c-ab37-e6967a9be7e2	apoiador	19.90	mensal	iniciando	\N	\N	teste-manual-001	2026-10-14 17:37:13.005695+00	2026-10-14 17:37:13.005695+00
f2962bc8-b8b0-404a-aae7-0bc2ef730e74	f295a90a-8120-47bd-98e2-848931d73dcc	apoiador	19.90	mensal	iniciando	\N	\N	clube-apoiador-1792100659204	2026-10-15 21:44:21.5995+00	2026-10-15 21:44:21.5995+00
64f1ba8c-f261-476c-ac79-7a679d7dffe7	22db1c27-56cf-4391-bde4-99c7ed6b3b53	fundador	39.90	mensal	iniciando	\N	\N	clube-fundador-1794256668936	2026-11-09 20:37:50.281871+00	2026-11-09 20:37:50.281871+00
eec2c6e4-2085-4a02-8275-1199d3e6c1eb	c6b62121-d1d3-4583-b5cc-d9655e2c97e5	apoiador	19.90	mensal	iniciando	\N	\N	clube-apoiador-1795826096394	2026-11-28 00:34:57.621221+00	2026-11-28 00:34:57.621221+00
be681bb0-cd7a-43e0-ae00-5767e9acf01b	c6b62121-d1d3-4583-b5cc-d9655e2c97e5	apoiador	19.90	mensal	iniciando	\N	\N	clube-apoiador-1795832142388	2026-11-28 02:15:43.609647+00	2026-11-28 02:15:43.609647+00
c24558f3-d9f3-4be8-b745-835024897ebc	44bc1842-ea7e-4266-8c4b-822fc966bfda	apoiador	19.90	mensal	iniciando	\N	\N	clube-apoiador-1795832280782	2026-11-28 02:18:01.926509+00	2026-11-28 02:18:01.926509+00
5598b071-9760-44f2-a580-716111205cdc	2e16d107-3879-491d-afa8-5e7e24a5a715	apoiador	19.90	mensal	iniciando	\N	\N	clube-apoiador-1795832774831	2026-11-28 02:26:15.68079+00	2026-11-28 02:26:15.68079+00
02aec3cd-50c5-4bea-acc5-2282cc9a78ae	2482b769-9279-46dc-be00-0c78a4d1b509	apoiador	19.90	mensal	iniciando	\N	\N	clube-apoiador-1795834114395	2026-11-28 02:48:35.676314+00	2026-11-28 02:48:35.676314+00
c2cabb6e-ef28-40b9-a1d0-9ca20bf5db94	d376a3aa-dd4f-4a44-b68d-12ab39087aef	apoiador	19.90	mensal	iniciando	\N	\N	clube-apoiador-1795836137015	2026-11-28 03:22:17.882007+00	2026-11-28 03:22:17.882007+00
3eaf1a09-edad-4d8c-ac1f-9c8a0ed72357	85ba3217-5e1a-4114-8eb4-333cb068d229	apoiador	19.90	mensal	iniciando	\N	\N	clube-apoiador-1795905904937	2026-11-28 22:45:05.515003+00	2026-11-28 22:45:05.515003+00
f84f5c7c-4126-4411-b595-c661d56ecd1c	879f643e-69c1-4ca9-b8bc-efa834dc62c8	fundador	39.90	mensal	iniciando	\N	\N	clube-fundador-1795906296880	2026-11-28 22:51:37.740524+00	2026-11-28 22:51:37.740524+00
05ef11d7-7e52-4de8-af2a-fdc3ae389b3b	14003fb1-a713-4230-bead-5613d063bbe0	apoiador	19.90	mensal	iniciando	\N	\N	clube-apoiador-1795906566857	2026-11-28 22:56:08.166469+00	2026-11-28 22:56:08.166469+00
dd2ffdae-5feb-4772-8483-69b5ef3e5717	0a8186e7-c472-4d13-a21d-e2ef54e87d3f	eternizado	497.00	anual	iniciando	\N	\N	clube-eternizado-1795906729861	2026-11-28 22:58:50.810916+00	2026-11-28 22:58:50.810916+00
90bacc86-2e0a-4056-a48d-e70ddd40a17c	0a8186e7-c472-4d13-a21d-e2ef54e87d3f	eternizado	497.00	anual	iniciando	\N	\N	clube-eternizado-1795909836374	2026-11-28 23:50:37.253366+00	2026-11-28 23:50:37.253366+00
f64db8ac-eb48-4936-859d-0d51948a88aa	0a8186e7-c472-4d13-a21d-e2ef54e87d3f	colecionador	59.90	mensal	iniciando	\N	\N	clube-colecionador-1795910016285	2026-11-28 23:53:37.375343+00	2026-11-28 23:53:37.375343+00
eb844002-7d75-427f-82d9-723e4609d0eb	0a8186e7-c472-4d13-a21d-e2ef54e87d3f	colecionador	59.90	mensal	pendente	6a7a2c18fa524d838bc792fa4c6ddbec	https://www.mercadopago.com.br/subscriptions/checkout?preapproval_id=6a7a2c18fa524d838bc792fa4c6ddbec&activation=true	clube-colecionador-1795918297987	2026-11-29 02:11:39.391637+00	2026-11-29 02:11:39.834+00
e5f5b53b-1bbd-492c-a524-3893720c7c8e	0a8186e7-c472-4d13-a21d-e2ef54e87d3f	apoiador	19.90	mensal	pendente	f1a66c621ae44ab2a2841ba63544a9ff	https://www.mercadopago.com.br/subscriptions/checkout?preapproval_id=f1a66c621ae44ab2a2841ba63544a9ff&activation=true	clube-apoiador-1795959494859	2026-11-29 13:38:15.800274+00	2026-11-29 13:38:16.246+00
cea16594-e64e-4cdc-a11f-465633148437	0a8186e7-c472-4d13-a21d-e2ef54e87d3f	eternizado	497.00	anual	pendente	60215627f6a3481696ab6a46c5faa9ec	https://www.mercadopago.com.br/subscriptions/checkout?preapproval_id=60215627f6a3481696ab6a46c5faa9ec&activation=true	clube-eternizado-1795960270637	2026-11-29 13:51:12.036047+00	2026-11-29 13:51:12.446+00
f3350e65-92e4-4005-b9b5-cca21e8eb424	68c6489e-d43d-40f1-a149-8f89a37a9d63	fundador	39.90	mensal	iniciando	\N	\N	clube-fundador-1796045440433	2026-11-30 13:30:41.466785+00	2026-11-30 13:30:41.466785+00
f5b2aebe-a5de-46dd-9814-9e4602a07451	68c6489e-d43d-40f1-a149-8f89a37a9d63	fundador	39.90	mensal	iniciando	\N	\N	clube-fundador-1796096710541	2026-12-01 03:45:11.387306+00	2026-12-01 03:45:11.387306+00
c7ad4387-f9b7-4c5a-bc32-b518d3a57f3f	692fac0a-120c-4384-b295-a1eee6f7c31a	fundador	39.90	mensal	iniciando	\N	\N	clube-fundador-1796096773627	2026-12-01 03:46:14.583329+00	2026-12-01 03:46:14.583329+00
\.


--
-- Data for Name: clube_membros_pedidos; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.clube_membros_pedidos (id, external_reference, membro_id, nome, cpf, email, telefone, plano, valor, ciclo, kg_alimentos, status, created_at) FROM stdin;
\.


--
-- Data for Name: colecao_usuario; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.colecao_usuario (id, usuario_id, evento_id, tem_modelo_1, tem_modelo_2, tem_modelo_3, tem_modelo_4, tem_modelo_5, tem_modelo_6, total_modelos, colecao_completa, acesso_area_vip, ingresso_especial_liberado, created_at, updated_at, expor_publico, nome_eternizado, qtd_modelo_1, qtd_modelo_2, qtd_modelo_3, qtd_modelo_4, qtd_modelo_5, qtd_modelo_6, total_unidades) FROM stdin;
\.


--
-- Data for Name: colecionador_ingressos; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.colecionador_ingressos (id, pasta_id, external_reference, ingresso_id, titulo, descricao, imagem, tag, especial, quantidade, status, nome_eternizado, metadata, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: colecionador_pastas; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.colecionador_pastas (id, cpf, nome, email, telefone, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: compras; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.compras (id, user_id, nome_item, categoria, quantidade, valor_estimado, prioridade, status, data_limite, observacoes, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: compras_clube; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.compras_clube (id, external_reference, membro_id, usuario_id, plano, valor, ciclo, kg_alimentos, status, created_at, updated_at, plano_id) FROM stdin;
\.


--
-- Data for Name: compras_ingressos; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.compras_ingressos (id, usuario_id, lote_id, quantidade, valor_unitario, valor_total, status, payment_id, payment_method, created_at, updated_at, evento_id, modelo_numero, modelo_id) FROM stdin;
\.


--
-- Data for Name: contador_paginas; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.contador_paginas (path, titulo, total_acessos, visitantes_unicos, created_at, updated_at) FROM stdin;
/ranking-do-bem	Ranking do Bem | Hot Dogueres	169	5	2026-12-10 12:42:46.773323+00	2026-12-18 02:06:12.793537+00
/admin/teste-compra	Hot Dogueres	2	1	2026-12-12 13:54:53.585184+00	2026-12-13 21:02:48.960547+00
/ranking-do-bem/admin/painel	Hot Dogueres	1	0	2026-12-10 12:48:34.299529+00	2026-12-10 12:48:34.299529+00
/ranking-do-bem/admin/relatorio	Hot Dogueres	1	0	2026-12-10 12:49:13.132666+00	2026-12-10 12:49:13.132666+00
/ranking-do-bem/admin/login	Hot Dogueres	2	0	2026-12-10 12:49:29.441416+00	2026-12-10 12:49:37.633211+00
/cadastro	Hot Dogueres	109	19	2026-12-10 02:54:12.996177+00	2026-12-18 01:46:29.64169+00
/admin/pedidos	Hot Dogueres	2	1	2026-12-12 13:52:20.691089+00	2026-12-12 18:56:08.394093+00
/clube/cadastro	Hot Dogueres	7	6	2026-12-10 05:32:40.539401+00	2026-12-16 02:56:38.86295+00
/contrato-parceiro	Hot Dogueres	41	14	2026-12-11 03:21:33.995298+00	2026-12-14 12:32:42.868278+00
/admin/produtos	Hot Dogueres	2	1	2026-12-12 13:53:07.133789+00	2026-12-12 18:56:11.381721+00
/	Hot Dogueres	240	180	2026-12-10 02:22:11.469938+00	2026-12-18 18:04:38.016898+00
/calendario-2027	Hot Dogueres	18	3	2026-12-10 13:35:23.185864+00	2026-12-18 01:49:40.124562+00
/cadastro-parceiro	Cadastro de Parceiro | Hot Dogueres	61	4	2026-12-10 13:25:10.598092+00	2026-12-18 01:49:42.740602+00
/parceiros-empresas	Programa de Parcerias Empresariais | Hot Dogueres	42	3	2026-12-10 13:24:23.528074+00	2026-12-18 01:49:44.426342+00
/impacto-social	Impacto Social | Hot Dogueres	32	3	2026-12-10 13:24:09.382867+00	2026-12-18 01:49:45.853591+00
/loja-solidaria	Hot Dogueres	32	3	2026-12-10 13:23:54.691005+00	2026-12-18 01:49:46.647552+00
/checkout/ingressos	Hot Dogueres	2	1	2026-12-14 14:08:06.68175+00	2026-12-14 14:09:56.222203+00
/area-do-colecionador	Hot Dogueres	31	4	2026-12-10 13:23:45.238758+00	2026-12-18 01:49:47.671744+00
/diagnostico/revela	404: This page could not be found.	1	1	2026-12-17 03:27:26.702716+00	2026-12-17 03:27:26.702716+00
/admin/relatorios	Hot Dogueres	6	2	2026-12-10 12:50:32.035666+00	2026-12-13 21:02:01.034085+00
/admin/cotas-parcerias	Hot Dogueres	3	1	2026-12-12 18:54:54.768317+00	2026-12-13 21:02:08.243668+00
/admin/impacto-social	Hot Dogueres	5	1	2026-12-12 13:54:19.789968+00	2026-12-13 21:02:37.797789+00
/admin/lives	Hot Dogueres	2	1	2026-12-12 13:54:34.660547+00	2026-12-13 21:02:46.164674+00
/clube-de-membros	Clube de Membros | Hot Dogueres	39	3	2026-12-10 13:23:26.907181+00	2026-12-18 01:59:20.530614+00
/nossa-historia	Nossa História | Hot Dogueres	37	4	2026-12-10 12:41:03.420144+00	2026-12-18 02:00:45.846308+00
/admin/painel	Hot Dogueres	14	2	2026-12-10 12:50:17.539223+00	2026-12-15 21:09:43.017347+00
/projeto-revela	Projeto Hot Dogueres Revela | Instituto Hot Dogueres	37	4	2026-12-10 12:41:14.652352+00	2026-12-18 02:00:50.401463+00
/city-quest	Hot Dogueres	40	4	2026-12-10 12:41:44.304222+00	2026-12-18 02:01:04.878092+00
/api/diagnostico/revela	404: This page could not be found.	2	1	2026-12-17 03:32:58.070092+00	2026-12-17 03:33:47.003259+00
\.


--
-- Data for Name: contador_paginas_visitantes; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.contador_paginas_visitantes (id, path, visitante_id, created_at) FROM stdin;
d1e15f3d-acb8-494c-83bf-16e5393bcd10	/	495c74b1-979f-4a52-a8d8-f5afa5ce50ad	2026-12-10 17:37:52.146867+00
a79a7e0c-8121-4483-ba22-816e3369997a	/	6923dd25-42e8-4a1e-b1f4-764eb52aead4	2026-12-10 17:37:52.135952+00
670371f3-0b83-4b32-a595-5cc2c55d79fa	/	c44a9943-1a1e-49f6-8e49-ba2d1ee06c92	2026-12-10 17:43:59.945795+00
27a924ce-0eb1-46b2-acfd-b4f10366ed32	/	4a076550-18b6-43a4-9f36-f7a2a580a3b2	2026-12-10 17:57:30.37438+00
5d7a01e8-36bb-49fb-bac3-ad2199f8cc68	/nossa-historia	4a076550-18b6-43a4-9f36-f7a2a580a3b2	2026-12-10 17:57:42.020998+00
bd574488-8c1f-4ef7-882f-05ce3f8f537a	/projeto-revela	4a076550-18b6-43a4-9f36-f7a2a580a3b2	2026-12-10 17:57:43.089252+00
ceacbbe3-1f14-464d-a7f4-4007c946556c	/city-quest	4a076550-18b6-43a4-9f36-f7a2a580a3b2	2026-12-10 17:57:44.707722+00
1fbb2c69-d9f5-42d1-ba06-ebdebb7df78b	/ranking-do-bem	4a076550-18b6-43a4-9f36-f7a2a580a3b2	2026-12-10 17:57:46.370145+00
38b2395e-c802-4aaf-9f68-0d26057e3064	/admin/painel	c44a9943-1a1e-49f6-8e49-ba2d1ee06c92	2026-12-10 18:14:39.26298+00
a2ec7689-7e0a-4c77-9156-c18a70cff241	/admin/relatorios	c44a9943-1a1e-49f6-8e49-ba2d1ee06c92	2026-12-10 18:15:59.374004+00
bcb8829a-5c8e-4000-9da3-d73b00cf5612	/	67e4792d-d6b0-4284-9e53-8b79f5cb7760	2026-12-10 18:20:55.28147+00
4cd44e07-7f86-4014-bd79-3051ed12dfaa	/	4bf4394a-6fc8-478e-9362-fd02a3a67e75	2026-12-10 18:20:55.287739+00
741241f4-6618-456a-b97e-081fbc6255b2	/	97710815-c495-4b4d-98a8-738d72b30452	2026-12-10 18:25:24.763496+00
be5fcc86-dd41-48d5-9824-00f20ba81def	/ranking-do-bem	97710815-c495-4b4d-98a8-738d72b30452	2026-12-10 18:25:27.269143+00
c3dbb032-7737-490e-a48e-7d3b81ff5cc1	/clube-de-membros	97710815-c495-4b4d-98a8-738d72b30452	2026-12-10 21:16:28.911142+00
f5290bfa-2b8f-4270-88d1-e49df2186ae2	/area-do-colecionador	97710815-c495-4b4d-98a8-738d72b30452	2026-12-10 21:16:31.125623+00
3a993c67-1759-4c12-844c-f3be5f6e9b93	/loja-solidaria	97710815-c495-4b4d-98a8-738d72b30452	2026-12-10 21:16:33.175578+00
3abf4d07-864a-4ac1-bf73-bb7f3b7119e5	/impacto-social	97710815-c495-4b4d-98a8-738d72b30452	2026-12-10 21:16:35.440811+00
2977418e-cf71-4543-9372-716e8ce4d39a	/parceiros-empresas	97710815-c495-4b4d-98a8-738d72b30452	2026-12-10 21:16:36.950282+00
cf364ff5-cc23-49d3-a754-37a2e3d1c9b6	/cadastro-parceiro	97710815-c495-4b4d-98a8-738d72b30452	2026-12-10 21:17:00.712774+00
a383fbf1-92fa-4d6a-b669-5370b9dabcc4	/	83818974-001d-4d8e-94bf-820da23b7f78	2026-12-10 22:21:26.970183+00
c76319d7-31cb-41ca-a200-11813afb14d5	/	fd087c81-209f-4cce-b768-68f14782c0f6	2026-12-10 22:59:07.171321+00
9c4b93f8-612f-4e6c-8445-ae74bb791c23	/	5d71f572-97a3-4c63-bbfb-f6e7e5fcfe2d	2026-12-10 22:59:07.153688+00
04c7f297-ebf5-4ea7-a81a-50a18d4bdc9b	/	b38ee6e3-4295-4809-a861-3236116b8e08	2026-12-10 23:28:47.288157+00
fe28cac2-a1a6-4c5c-bb0f-8a56f20eba71	/	231b1976-cbe0-4c60-8578-f1ab3c1330c0	2026-12-10 23:28:47.533977+00
af2254a5-ce6b-47cc-b969-d37eb94dd59d	/	ee85d459-6ef6-4cf6-859a-1f40b91af57c	2026-12-10 23:35:46.231801+00
0616c96a-a855-481c-9c97-56554ae7cad1	/	a004ce5a-a6e7-4b2e-9c7c-d4dad77e1dd8	2026-12-10 23:35:46.27621+00
a5790c84-7153-4363-98a0-8d17d55fff85	/	6729b412-ef45-47f4-a583-7408b84c8291	2026-12-11 02:07:09.584053+00
7caaedc7-96f3-414b-97b2-cf72ef7544e2	/	770dfaa9-79fe-4f61-977b-aeb522cfd23d	2026-12-11 02:07:09.555127+00
960ae0eb-790f-4c16-89cd-86e0c8461ddf	/	c45815c1-7ed8-443c-b482-0de44d937d3f	2026-12-11 02:43:16.901996+00
9bd3833d-3cb3-484e-a8c2-a4e252d7ed93	/	99bc7b92-908d-45c4-b140-f37f39fd6e91	2026-12-11 02:43:17.011443+00
22ce7a1a-e97b-4e44-a693-5e940d4434ae	/contrato-parceiro	c44a9943-1a1e-49f6-8e49-ba2d1ee06c92	2026-12-11 03:21:33.995298+00
16cf8256-0f36-4e73-a550-c120e07e269b	/calendario-2027	97710815-c495-4b4d-98a8-738d72b30452	2026-12-11 03:47:19.527608+00
3f285d68-98dd-4104-ab42-19bcaa0f6886	/	311cf42d-765f-4b8f-bef8-9f52041c5575	2026-12-11 13:20:40.435539+00
3e3ae42a-ad5e-4188-a954-c04d3abe7bda	/	30550386-4109-4019-9be4-1f38b5caa597	2026-12-11 13:20:40.478757+00
6ff40f9e-46a1-456a-bed0-174698433845	/nossa-historia	97710815-c495-4b4d-98a8-738d72b30452	2026-12-11 13:50:41.615041+00
fe032316-4285-4aa9-8700-aaa5485872c7	/projeto-revela	97710815-c495-4b4d-98a8-738d72b30452	2026-12-11 13:50:45.733228+00
9f42aa3e-ef2f-4e19-8675-84def6ea5b63	/city-quest	97710815-c495-4b4d-98a8-738d72b30452	2026-12-11 13:50:50.695112+00
bb9829e2-265b-4c77-9675-d0589c99fdc1	/contrato-parceiro	97710815-c495-4b4d-98a8-738d72b30452	2026-12-11 13:56:14.234043+00
5b51686a-1f0c-4a52-a7c9-233d8c485e87	/	19b5a47e-add5-4cb4-a1e5-4aee8f24be92	2026-12-11 14:27:02.880892+00
d173ad40-a172-4cc1-a909-f984204a5a56	/	0f345760-d37f-4f52-b3b2-08bedf4001ce	2026-12-11 14:27:02.960266+00
3d0c14f0-b975-4ba8-badc-dc588364edc4	/	3f9278c6-c253-470e-98b9-43ef6a993d07	2026-12-11 14:51:52.061174+00
9685b524-b4b7-4933-aa40-13b5ff03fb51	/	0a839836-55d9-4642-9a51-5f75f5dffbfb	2026-12-11 14:51:52.097408+00
0b2d6926-acec-4fcb-8c22-9996d6dfc65f	/	219e56eb-82e7-4ff2-94e6-9a84cc4dbe7c	2026-12-11 15:23:01.801654+00
c15010e5-c931-48eb-92e6-f4de789b3791	/	0cfba785-0579-41b6-afc6-9b08e16c2cdd	2026-12-11 15:23:01.798761+00
addaea5d-6128-497d-aab2-9154bafcc5cd	/	909d627b-b899-4ead-800f-15d6c65f6583	2026-12-11 17:59:16.365139+00
73a5745e-d836-414c-a935-7827dde790ea	/	ec45e431-3896-4673-82a0-83401b3a2af2	2026-12-11 17:59:18.365295+00
d3e674a0-839f-4ddf-93de-8ed7af441bb5	/	c9ad744e-bdf9-4e1d-9438-3e98b54f70e8	2026-12-11 21:22:08.118399+00
b3b482ef-2805-4a1e-99ab-ee711c5a8170	/	c49b55c3-88f7-4eba-8c03-49e7f16cec71	2026-12-11 21:22:08.104419+00
f6525c18-9011-4ba5-a7da-f5e2c26723ba	/	967a78f9-13ce-4fd0-8b59-433ca179c361	2026-12-11 21:30:55.176749+00
1099cf84-8869-466b-a7a8-557365267d89	/	60c683d5-3307-4fe1-a49c-d4187034fe66	2026-12-11 21:30:55.420349+00
7fc7f96a-55ed-45c8-ab2e-3880ef9a4dbd	/	4e87db63-0096-4dc1-bdfa-266bad9f82e5	2026-12-11 22:46:07.257787+00
538924ac-0bee-4bf2-8c4a-d0323671ff3a	/	8a553fd6-8dab-4deb-8d0d-4811663336d9	2026-12-11 22:46:07.341195+00
b284db0b-6338-4174-8f11-24c5d174cc48	/	27b56ca1-46e6-4b9c-9834-046d5923b1a5	2026-12-11 23:38:37.856682+00
1f2a7611-1f69-4b74-bc40-4c5982e36a42	/	7f6c902f-67ec-4e5b-8d74-455baf75bb76	2026-12-11 23:38:38.005578+00
ef2844ba-0f57-4681-866b-f40613a7fdce	/	0e1d6406-ebc8-4202-8e20-cd3609b96c40	2026-12-11 23:46:30.635221+00
f6bbce47-553e-4625-81bb-778faa274341	/	31efc597-7fec-4f98-bd90-7b8428fc8ade	2026-12-11 23:46:30.686918+00
f4ccb3b8-d7d0-4829-ad0f-6fd6a511cae1	/	00b9ddb3-3048-4ded-8638-9fbdae181e3b	2026-12-12 00:32:13.525959+00
180d5697-8a0d-41b9-a424-3ed5c0953b9d	/	25526e8e-149d-4ae5-ba02-75cf9ffee6f7	2026-12-12 00:32:13.627185+00
624adb8a-eac0-4a0b-acac-18e29c120ebd	/	0df385f3-b937-4621-89f0-1f78dde59916	2026-12-12 00:39:46.303398+00
0d71fddf-cf26-41b6-a672-c5adfc335c28	/	94c775e4-d35f-414d-9323-c47cc9c73e19	2026-12-12 00:39:46.519982+00
10a6bea6-e91b-49e1-9a54-7ae461a896f0	/	6ff3da7f-c316-4f64-9c8a-32224b9ea01f	2026-12-12 01:44:14.554386+00
908079ee-c274-4108-b5d5-c735d3fe74ee	/	4fb4fdc2-9462-42b0-9d53-06727f7229d8	2026-12-12 01:44:14.554611+00
cf1ed4c3-9407-4128-be1e-f0a2b2365ba8	/cadastro	3f716766-6bdc-41c2-a90b-902769ae7b8d	2026-12-12 08:06:16.341457+00
fd5b5bb3-55f0-4712-8e12-c60dc9295f98	/clube/cadastro	641dfbc0-ee61-4137-8e14-dce09d2a0d97	2026-12-12 11:39:03.657217+00
0b794f62-5004-4be3-93f9-caac7e968978	/	747b549b-c978-40bf-a00e-0ad9eaebc846	2026-12-12 13:15:42.648249+00
ad1edf55-7b2f-49f4-b5cf-911a0f9a2db6	/	ce7d5a2f-e0e6-4208-98f1-696fd0748be8	2026-12-12 13:15:42.738855+00
d46e8f12-6ff9-4b58-bd3f-7cc90692f10f	/admin/painel	c94cef84-db16-45f1-a79f-def8759f8118	2026-12-12 13:51:22.866171+00
34271b38-66e6-409b-b787-440d145da858	/admin/pedidos	c94cef84-db16-45f1-a79f-def8759f8118	2026-12-12 13:52:20.691089+00
4e944105-b042-4ded-85a7-9e023ba45f64	/admin/produtos	c94cef84-db16-45f1-a79f-def8759f8118	2026-12-12 13:53:07.133789+00
33a6f26d-a492-49a5-9414-23f893880791	/admin/relatorios	c94cef84-db16-45f1-a79f-def8759f8118	2026-12-12 13:53:40.488688+00
76b29258-4697-4e9f-8eb6-843f4cd39c16	/admin/impacto-social	c94cef84-db16-45f1-a79f-def8759f8118	2026-12-12 13:54:19.789968+00
557e1d23-cfeb-43e7-9607-50460c487ea0	/admin/lives	c94cef84-db16-45f1-a79f-def8759f8118	2026-12-12 13:54:34.660547+00
f7c7da82-0a57-4fb4-83cb-6f4ac6277be2	/admin/teste-compra	c94cef84-db16-45f1-a79f-def8759f8118	2026-12-12 13:54:53.585184+00
66c3292b-32c6-49a8-9fa4-0859e16ccb8f	/	07970e15-87d4-407c-80bf-6a17f0d42207	2026-12-12 14:16:58.49431+00
888d36d5-026d-4b54-aab9-80243d947899	/	e738c2d6-2fd5-4e8b-8acd-8ccc13af70a6	2026-12-12 14:17:00.170437+00
29a0f087-3aa1-4438-a97d-bfa150002b52	/	d84f0c4b-c82b-4929-802e-ea1049ab9e1c	2026-12-12 16:44:52.440441+00
9104add8-0bf8-4170-b12d-40f5b1c3c2b5	/	75832fe9-f388-4e88-9ffe-5ac189e509a5	2026-12-12 16:44:52.540614+00
f56b8bbe-3ebf-4e1b-8f0f-ea2b2eba3476	/	26f4afd7-6819-4ab8-88f6-3fe70b7f07a5	2026-12-12 18:28:08.720944+00
582594da-c5c1-4de7-ad06-63cf23c79896	/	23279e48-922a-4040-ba30-d37a54e03a44	2026-12-12 18:28:08.782838+00
5e00b296-ef16-4391-9b93-ed46708ae955	/cadastro	97710815-c495-4b4d-98a8-738d72b30452	2026-12-12 18:32:55.792255+00
155bfed7-cb45-4278-9ab2-5c733d8e8950	/	26898df7-e0e0-450e-8e2e-ae294ad115e8	2026-12-12 18:52:24.656452+00
8de48d7a-f6ec-4f81-b641-224eebdad661	/	0f3bbe7c-1a27-4a94-a70e-30df7b4cc329	2026-12-12 18:52:24.837086+00
22dc00fb-1e2e-42e1-8fd9-080093f412b5	/admin/cotas-parcerias	c94cef84-db16-45f1-a79f-def8759f8118	2026-12-12 18:54:54.768317+00
59e1ba79-6323-4aa1-855b-dd9a1f523125	/	01286087-2a5b-4eab-aaf4-e2ee8e98d15b	2026-12-12 19:00:53.499744+00
d366db9a-d7e3-4d3a-a91b-5c10443ebe18	/	88773eb9-4325-43b2-ba43-0183c40d1c54	2026-12-12 19:00:55.243817+00
7d45f8ea-35f3-4014-b4a9-936fef5ddf5e	/	e52abc09-884d-4e8d-8970-5b984a996f7f	2026-12-12 19:16:08.297768+00
c9248f5f-23b1-4277-a82c-116d7b22b0d6	/	d7e1f1f6-39a7-494c-9da3-b4d14671fda6	2026-12-12 19:16:08.348166+00
17e558b4-eefd-4580-a9b8-4d2a463dff9c	/	67850ab1-b51e-41bb-81cf-a6d8264fb758	2026-12-12 19:20:12.675564+00
93a3e191-d63a-4042-86c1-b516b0855a6b	/ranking-do-bem	c94cef84-db16-45f1-a79f-def8759f8118	2026-12-12 23:51:00.619141+00
af4f50ce-f274-4bec-9f7a-ada5015472eb	/cadastro	c94cef84-db16-45f1-a79f-def8759f8118	2026-12-12 23:51:47.610206+00
c12b8d18-4f9a-44bb-8f96-8927c64f7dfe	/	80983067-1126-43d9-9ec4-6120d455ea5c	2026-12-13 01:39:57.613509+00
a99a3613-9191-4e9f-a11e-2768640a6ec2	/	7b7bf2c0-89d0-4ae6-94ef-aa3c4d69258a	2026-12-13 01:39:57.675579+00
c167f45a-409e-4e20-9682-3de6d401607d	/	03edc8c2-4659-494e-a77d-6a461ca0e8c1	2026-12-13 01:50:28.244161+00
872c564a-38b9-4f36-8dd3-513ee8b6f08a	/	b0eccf46-89ad-4bec-8bfb-1e1e64bb7fb7	2026-12-13 01:50:28.473884+00
dafcdad5-8c7b-4de7-9333-59311d8da84a	/	9be913c8-0587-4b04-a634-05c239f50f1b	2026-12-13 02:17:57.623441+00
3600770e-cc43-476d-8885-b001842b7517	/	43a82fc9-d8df-42f9-bf0f-57aebcd93dba	2026-12-13 02:17:57.877883+00
bd703946-6b62-488b-a240-cdf575de25d8	/	96c9aed9-55b0-4b65-9bbc-1553ae86faab	2026-12-13 03:05:48.813744+00
02fb25e7-6200-432c-8d59-329784f1d50f	/	54ec8b29-3941-449d-92e4-5bd6ae1ddcf2	2026-12-13 03:05:48.85962+00
6288a3de-4626-42c1-9f87-3796355ab551	/	59bb1184-fed1-40a6-8f05-e894a10cab52	2026-12-13 03:57:39.152236+00
5c94a2b7-7b54-4055-8a51-ef9574a01735	/	eee5bf5d-8470-444d-aa98-ec738102fe3c	2026-12-13 03:57:39.069414+00
5cdf9530-d50f-4107-8c2f-53bd8e1a3af5	/	51979bdd-a752-45e4-9f7b-693d0e433efe	2026-12-13 04:02:03.469573+00
25a222c1-5aab-4a98-9caf-ea52fe96ed25	/	7028e286-71a5-4100-a5e6-353d39e93a84	2026-12-13 04:02:04.010115+00
e47284a9-0894-4817-9923-5d9a89b4ce2e	/clube/cadastro	ece533aa-054d-4acf-89a2-ac6865647ffa	2026-12-13 06:05:20.363609+00
e062fe72-7435-420f-b91d-de865aa3934e	/	f6e5bd63-4759-44fa-8cbd-92a1447c4fb7	2026-12-13 12:40:54.623022+00
c087bf46-eded-48d1-9b9d-2f27320a4c7d	/	591089d4-4c8b-4509-846b-4a803cb9fdc1	2026-12-13 12:40:54.613904+00
f9c91e9b-8359-4fa0-bde9-33abd1fb6eae	/	c15d4291-0bf1-49a7-b083-a57d7ff0223e	2026-12-13 13:28:20.809038+00
c39bc334-6e64-4738-84e1-5beecfb7ca4d	/	28f72f7a-af05-4adc-8c32-bd3e72d74a5b	2026-12-13 13:28:20.833086+00
73871125-3b96-45e3-a0c8-3440f7d47063	/	d6eb0fb4-8367-4cf6-92ba-591bc0da9b0d	2026-12-13 15:41:10.406333+00
9b11329e-6f0e-457a-9a0f-5b1652bd047f	/	d9f101ec-ae82-4d93-a08c-3274a2fe75b6	2026-12-13 15:41:10.474209+00
d339f9d1-7810-4601-86ba-4c03d0df2397	/	42345369-0e32-47f5-8388-3cb522821b35	2026-12-13 22:08:29.143183+00
ce33276e-cdc0-49e7-8c44-90c57e9cf725	/	6c20e59f-aa7f-4e25-afa6-4049c2b97a23	2026-12-13 22:08:29.25317+00
62731557-9614-4412-8c8e-a204e2f1f6a6	/cadastro	4a076550-18b6-43a4-9f36-f7a2a580a3b2	2026-12-13 22:52:40.567158+00
b9631216-ca84-4c24-bb56-f1aa8c49985c	/cadastro-parceiro	dc4e594a-cfd7-4e70-a5d4-5deb42af05e5	2026-12-14 00:26:04.58334+00
02200741-b196-42f3-9931-931149c50edd	/	50a2fe4f-bc5e-48af-ba9f-fa1ef99bbc36	2026-12-14 02:36:52.312317+00
da6fccdb-e127-40b4-8e4a-3201c83207df	/	68718afb-1e4b-4790-920b-e6fbc1179bb6	2026-12-14 02:36:52.290544+00
e8fbe8b8-160d-4ef6-b7f0-f46ef9189bd3	/	5e7b7b5d-d2e1-4453-96c2-fe22093c4bff	2026-12-14 02:50:49.284003+00
daeaff5d-add4-4b9a-b43a-cbbafd775394	/	03af0bc7-7a53-4946-8f06-a9dd0084f2c1	2026-12-14 02:50:49.458291+00
26f5f6d4-bca6-4f96-81d3-7bde195672a0	/	7c82d72a-aba3-4caf-8216-67e7ce42a443	2026-12-14 03:10:16.761501+00
64b29d1a-bad2-41e3-9216-da9d546c6844	/	5b7f3ebb-12a8-47af-9ad1-7fda8e34d8b8	2026-12-14 03:10:16.872663+00
27cddca9-4d4b-4fd0-ac5d-a3e5d36efe9a	/	753f4ea4-4186-48fc-95ae-41d07bf62089	2026-12-14 04:02:33.693865+00
ad374719-dc88-4f49-8dc8-b40811937c8a	/	b4238598-3409-492d-a1b3-2a58d15c4d93	2026-12-14 04:02:33.784678+00
1ea75701-5862-4ac7-b452-6e3b066994fb	/	be96c720-17d0-4ca9-a017-53b1a0793b03	2026-12-14 04:04:03.13128+00
dcab26e4-4205-4195-8e31-ee799a1b49a4	/	9d7e7340-0b0b-4cf3-a431-224b524450ec	2026-12-14 04:04:03.489593+00
0cabdee0-20b8-4fdc-bcb8-fd5a86eb5769	/	be30ccad-650b-43f1-b184-36c7b219ad61	2026-12-14 04:07:18.013464+00
0d944972-55c6-49cd-b8f3-4eaa92999858	/	5813f458-a9ef-4174-b945-0b355a53dedb	2026-12-14 04:07:18.14342+00
35160e6c-bd67-4812-b563-e3eeaaa6145a	/contrato-parceiro	c176ea3b-3716-4bb0-97eb-5bb52eea1758	2026-12-14 06:26:04.356286+00
d3b8d796-d77c-45e6-8d28-db8d6250cdd6	/clube/cadastro	79f94428-7e2b-4ca8-b045-ead4dc68a571	2026-12-14 11:30:16.998691+00
bb5a3851-ed45-4281-9a3f-d485d633d3a6	/contrato-parceiro	c45d3c55-d686-4f6f-af48-2d7b6ef45af4	2026-12-14 12:26:02.407785+00
198f589e-03f9-4cd8-af19-aa232acd6bb6	/contrato-parceiro	668d9395-29d2-4c76-8920-f03aaffa6479	2026-12-14 12:26:02.405786+00
c3922856-155d-4f8e-9f4e-2643b653f469	/contrato-parceiro	01fcc4c0-29bc-415b-99df-caee2d451920	2026-12-14 12:26:02.407997+00
2aac48ba-1684-438c-a24f-dd6028f8a229	/contrato-parceiro	a247ebfc-88a5-4cb8-b091-6c11088fe2e4	2026-12-14 12:26:02.407912+00
0642d99f-56ec-43bd-87cc-806399cf1a78	/contrato-parceiro	ab23c720-d83f-4915-b49a-6eaa0d5aa8e0	2026-12-14 12:26:02.405672+00
85046d1e-5e8b-438e-8c33-bbd989a1e906	/contrato-parceiro	31432c11-b8ef-4fd0-bbf1-3a2c6a3c25bc	2026-12-14 12:29:20.371978+00
5278d9b6-6b69-4406-8fbe-a325dbf8ab85	/contrato-parceiro	c578b8d2-33e9-4027-b11f-75bb17854c7a	2026-12-14 12:29:20.362717+00
c124c6d3-b34f-444d-8581-45429c69ef86	/contrato-parceiro	5fd6eff8-b874-48c0-868f-aefeb977faba	2026-12-14 12:29:20.362632+00
6de6eebc-00fd-46a6-ba9a-77c550e71fe0	/contrato-parceiro	8d7103ce-cb6f-488f-8f26-6ae7e7400ba2	2026-12-14 12:29:20.747602+00
9602c153-6eb0-492d-b976-2332f0ad5c27	/contrato-parceiro	357f06f4-6a81-4c37-80da-5abfacb3d250	2026-12-14 12:29:20.747604+00
c325b4dc-fd23-4f29-82b2-78ca7813becf	/cadastro	36b8d485-cbb1-4067-b087-048823c966f3	2026-12-14 12:32:41.136854+00
195d072d-ce6a-4971-8c50-36688bd6a97d	/contrato-parceiro	9ae6337f-f491-4b04-8215-fe2ef4f74a8f	2026-12-14 12:32:42.868278+00
4ec023da-14e3-4c7d-829c-f6cd36aaaa5a	/checkout/ingressos	97710815-c495-4b4d-98a8-738d72b30452	2026-12-14 14:08:06.68175+00
8640e1ab-4074-448f-a524-a32e40e013ac	/cadastro	cfe0cdce-2116-4d29-9fa3-b9856b3ed605	2026-12-14 14:22:02.526659+00
7fa4adad-2061-46b9-8365-39899fb895f0	/	882873f2-2fad-41ac-8257-11ad9702f7a6	2026-12-14 14:44:48.598444+00
480faa1e-f5b8-412e-b356-64c7ed5c43fa	/	4613845f-0cf9-410e-a540-de262b8ae6d4	2026-12-14 14:44:48.557128+00
6c9d0167-b0f0-4ee7-bd22-903f4bf8f12a	/	91f27737-c9ce-4042-9439-cb5c1e352c5b	2026-12-14 15:02:40.878008+00
9936b7bc-7510-40dd-8099-4284f6e4af95	/	340021b7-b30e-4daf-9ebb-fdcc41e59c27	2026-12-14 15:02:41.097545+00
d2a2f5a9-8559-4cc1-9e1f-199326dc2808	/	37e44eeb-c034-42fa-aac4-2a87778b456d	2026-12-14 15:20:29.328163+00
b473c8d8-fd00-4431-9918-bdf04b29b442	/	a7bd13ab-7d22-4c77-a72c-f8925143e5a6	2026-12-14 15:20:30.890027+00
a87b7e6c-35bd-45fa-9c8b-a1d510e4f439	/	cd2e2ab2-2e3e-4647-ae72-ec5307fa9618	2026-12-14 15:26:46.857713+00
06229aaf-cc86-4856-a4c4-811dbda11d19	/	48be164a-9ade-4336-881f-dd255a377e4f	2026-12-14 15:26:46.954068+00
9b572327-3b52-4672-b463-3aab47ce9274	/	99750815-74b8-4935-9738-6cc144e4df73	2026-12-14 15:43:04.559241+00
153aa009-6054-4a54-ac89-ab8e3fcfd178	/	836146c1-97b7-489b-938e-5f607e27246f	2026-12-14 15:43:04.588744+00
4a7bd9c2-c928-4353-85b7-ba1afde743d2	/	bf5f19a6-c2f4-451a-8d09-7bfddb47ddb9	2026-12-14 16:05:22.954162+00
2018b38d-2248-438f-8c49-ebb6e499735e	/	572253b9-c368-4877-b5d6-97565b4ee80e	2026-12-14 16:05:23.337282+00
fd42bdaa-8a66-44ad-b5ec-a33eb98c926c	/	fd7328b5-72c4-4f65-95d8-8bd72f29a460	2026-12-14 16:52:38.40597+00
493512f8-cb78-4159-a01f-946e902e07ee	/	0b7db915-4510-4b25-8405-b0155f5cf742	2026-12-14 16:52:38.374957+00
706d48c8-0886-4151-ac95-7c7836fd58aa	/	9f1909d4-df15-449b-9515-7d3ad43a33e7	2026-12-14 19:01:30.302228+00
a2fc27a5-e945-4e08-9122-d23ebde61909	/	e11722ee-90ea-4614-aa61-4d50bac4214e	2026-12-14 19:01:30.417306+00
27396ae4-0b5a-458a-931b-b43a7aa92e0b	/	d620b853-b17b-4a92-9ea0-945c916cfc33	2026-12-14 19:01:30.458381+00
f74f3a22-35a1-4ba1-96f6-87c5f2751e52	/cadastro	5b22e8ed-c336-445b-9053-88b47e57bbf2	2026-12-14 19:23:12.442494+00
cbf2979a-9b50-404f-b6c0-97061bdea549	/	5b9c38fc-13dc-4c13-a01c-944f356e2880	2026-12-14 21:16:25.679659+00
2e9d7657-c30e-426c-97c1-fcbaed94b2b3	/	70f57638-f286-45d8-9b4e-2e06830aef69	2026-12-14 21:16:25.9359+00
ddac7dcf-238e-4c85-a31a-92a95df8a79f	/	00948e06-e3f9-4a1f-8e9f-d5c8c3c4d5fa	2026-12-14 21:16:26.074387+00
b06096f3-5c0c-4c61-9890-5044e174514e	/	fc2636b5-44a8-4e60-bd6d-3a436e25f67d	2026-12-14 21:32:34.424418+00
ab4e08de-d096-4843-9a1a-9a778be6643e	/	8381d245-eb79-40b3-8bdd-42f3e262edbf	2026-12-14 21:32:34.617474+00
138d0fe1-69fa-484d-974f-6be1598a288d	/	92178ecf-0598-4a52-80aa-3e26baf76d59	2026-12-14 21:32:34.643227+00
1dc0e0d3-f479-4218-835e-2328b9e23a47	/	8274c451-e767-417b-9214-9ef968421ef2	2026-12-14 21:51:29.89545+00
d2b40ffb-458e-4db2-87c1-cc435f9f3df9	/	8680a4a5-366b-455d-a2da-618b64a3de60	2026-12-14 21:51:29.92609+00
511af944-b974-4172-b70f-5e40d4e50791	/	304d4d56-c19e-41c2-8e80-a1ef3a117fba	2026-12-14 21:51:29.938573+00
16bf0872-c810-4ed7-9973-3897ea47b5fc	/	a539c4a1-93dc-479f-b40c-fcc2e166065d	2026-12-14 21:59:58.504721+00
5117b5d8-c34a-4653-95ee-dcdcb44c8fe8	/	9fd4da02-72bf-48b2-ae0d-dcc1dfb0e44c	2026-12-14 21:59:58.523172+00
e4d07ae0-b288-43e2-b0a1-7b63875d27d9	/	a43917d3-9d06-4edf-a2cc-6ec22ecdff69	2026-12-14 21:59:58.688087+00
630bf571-0b98-4e74-aec4-e38af1a3ab9b	/	2fc31b78-b402-4dd1-b2bd-e54ffa0cca46	2026-12-14 22:21:19.229235+00
909ff4b5-432a-4b8c-9115-796b6f2fb150	/	dc53e084-0c84-4ca8-bd3f-642f43af84c6	2026-12-14 22:21:19.262323+00
586a2d10-d66c-4f43-b844-44ea921c1150	/	5292e031-d760-499c-a853-bef387dac767	2026-12-14 22:21:19.340766+00
6b115dd2-4744-4413-a410-39ae691d000c	/cadastro	3590a429-0674-4b26-bb0f-ec39c83af607	2026-12-15 00:16:42.122189+00
2a695764-a5c8-4f13-9b3d-d7c5541a8238	/cadastro	feb80c9a-04dd-40c5-9599-eaf73f72a8af	2026-12-15 00:35:58.723238+00
817a757d-d17d-4c4e-8d49-1a2dc9f9f29c	/	16539436-f9b1-4693-88b5-eb7576c18cbf	2026-12-15 02:06:00.588617+00
202e1520-dc8a-4872-81ec-894b16660691	/	a473c3a9-852a-4ca0-897e-6cf68e8a5c2e	2026-12-15 02:06:00.753998+00
61c45e50-dfb2-444b-83e3-19c87d5e861d	/	92512f43-ddee-4e0c-97d0-522bcdefd2be	2026-12-15 02:06:00.810697+00
809c32bd-9411-4628-8adb-42db045032fb	/	4fdd0958-e5e6-45be-82e3-33d0390ca0c2	2026-12-15 02:22:25.714745+00
360e2890-6a92-4574-89f3-c29713f9d7f5	/	79d6a9c7-4081-4a24-8733-1821ba57e500	2026-12-15 02:22:25.773029+00
7ed291d8-0711-4f71-a687-0f6674b7c7ad	/	c86bdbad-11e4-4682-9a4c-d57781954ea1	2026-12-15 02:22:25.890363+00
4899f7f4-9d24-4a92-b7df-078e1066ffae	/cadastro	6b3de4f2-e874-4ee8-b801-bb0664c39be1	2026-12-15 03:45:28.132942+00
919d453b-dfd9-4181-add0-a90f5c17daab	/cadastro	9afe859c-cf35-4533-9cd5-8092c679a438	2026-12-15 10:36:08.941623+00
c1747ddf-424c-4b09-91bd-815de3a85d02	/	4db97e9c-2002-4c69-979c-fbea98371089	2026-12-15 14:05:43.014355+00
49472536-a1d6-4ca6-9b87-460b5d744d64	/	fa0727e1-28ee-4d2b-a582-7eb395bd8cd5	2026-12-15 14:05:43.061043+00
f0549bf2-a40f-4a7b-abcf-67545412f3cc	/	c27a8f89-75ee-471b-a649-702ffa79b8df	2026-12-15 14:05:43.160336+00
b9acbce5-515f-46f1-8d93-fbaa35a475d4	/	c9162efe-84ae-437d-bb46-754ec5116362	2026-12-15 15:25:42.441901+00
1ba6c6e1-a0b0-4406-ad6d-7412cdabb37c	/	54cb90d5-ca62-49ce-ab5e-1cd4009e30a5	2026-12-15 15:25:57.453048+00
632db465-46b7-4543-97e1-804b64e04b62	/	6df88c76-d985-4d73-9021-75c51ddfb35f	2026-12-15 16:25:39.414161+00
292bccfe-f65b-4c68-b65f-f736a14d3002	/	ead5abe1-5901-4f40-9432-938df2ddf2c9	2026-12-15 16:25:40.105538+00
e227157f-a39a-4436-9404-112a0b9b01d5	/	6dfc1798-d02c-4208-bdc6-5b4df5a501b2	2026-12-15 16:25:40.316083+00
43881cd2-55e2-471e-8848-654972b0d8f6	/cadastro	5c2e5342-d0eb-464d-8631-4d13083bab38	2026-12-15 19:51:17.549186+00
cc239888-4344-4a37-9b06-cc352967473a	/cadastro	c8806d94-3d2d-4496-a199-6ca75ad6143f	2026-12-15 21:08:50.200923+00
dfd7407d-d7bb-404d-8c39-6d7d78be50b6	/ranking-do-bem	c44a9943-1a1e-49f6-8e49-ba2d1ee06c92	2026-12-15 21:10:46.854102+00
94ca710d-b9ab-4d8a-90bf-cd1a094ae199	/cadastro	c44a9943-1a1e-49f6-8e49-ba2d1ee06c92	2026-12-15 21:11:54.47044+00
97c17cfe-4d37-406f-aa82-a16de1a9575d	/	df382703-197b-4b76-8a4c-5f18b88825e7	2026-12-15 21:32:50.326619+00
20411681-bd5d-49bc-9fb9-0b8b485bd30f	/	c73bfc55-7acf-4ab6-982d-c9250c6bf6d2	2026-12-15 21:32:50.404363+00
3df12d92-3c5f-442c-b6c6-a65f2652c0c7	/	79d702a6-ddab-48b3-8ddd-9461ddecec7c	2026-12-15 21:32:50.457311+00
4add6d37-a836-4061-b9f4-79a06498811a	/	52df9af4-f7a5-42aa-8379-8c77302b4b15	2026-12-15 21:37:10.270915+00
3d412e44-2ddc-4c43-9a9a-27f8fc910747	/	3706f6e8-7d2e-4228-b268-efe10a366925	2026-12-15 21:37:10.498009+00
1fbead83-c8b8-439f-99c3-a55abfe192ca	/	90349e56-f85d-485c-8caf-62544dba72ba	2026-12-15 21:37:10.495405+00
9dd1a68c-f291-4f16-bc58-ec01593a41c5	/	a6b29f5d-44e3-4824-9bd7-e296a5116612	2026-12-15 22:02:07.322606+00
2f15ae53-d8ba-47ee-a2bb-accc2a5a0bf6	/	f394bdf0-7ee2-48fd-b1e7-88064e96f69c	2026-12-15 22:02:07.344736+00
f05531d3-95a0-4981-883b-a6b87acf4aaa	/	55588d39-3758-4329-95b9-bb8bad52645a	2026-12-15 22:05:46.436723+00
82209cda-9c5c-49c7-82d2-a16316ef64c2	/	99600f3f-dcb6-4fb1-b919-762064a3d38f	2026-12-15 22:05:46.853478+00
f4a3a1a2-d0bb-44ba-b628-ce3c81ec8e12	/	da4c61d2-3594-4d17-82e3-ac79111e016f	2026-12-15 22:05:46.939232+00
7138a0ce-b124-416d-be6b-a0dc3e2d7978	/cadastro	970e4363-1929-4178-9ba5-d09331b15311	2026-12-15 22:22:21.857025+00
a26ba630-96b4-4665-b71b-39072a895ea6	/cadastro	92fc7893-e47c-4f7f-b371-6cc27faac713	2026-12-15 23:31:57.42018+00
d238dd86-c707-49c4-8518-53ba30005371	/clube/cadastro	13a401e5-b16e-440e-9360-11ec532213a1	2026-12-16 02:11:19.009629+00
04d1326e-b4ab-4f0e-b6b5-3bd5a13c5b07	/clube/cadastro	09edf9bd-7158-434b-a486-2384938b76fc	2026-12-16 02:49:50.035946+00
6d8d23ae-0d4b-4b7e-a023-150852205edd	/clube/cadastro	0b590c95-5a74-439e-823f-8205ef502e5b	2026-12-16 02:56:38.86295+00
497e2bdf-d25e-46da-a7e7-912251794334	/cadastro	ae405c16-9a91-4c1f-b3b8-cadbe13c605e	2026-12-16 04:26:04.34287+00
9dcdb1bf-cad8-4db7-ad61-e06e39aec3b5	/cadastro	311cea17-dec7-4162-a000-4fefd4eeb83f	2026-12-16 12:29:21.724394+00
4c997add-9fa6-4e62-9ff2-e29eee872649	/nossa-historia	54733e6a-a69d-4f16-9ce8-33a1c306f0c4	2026-12-16 12:53:05.039578+00
22ce758e-9906-49c9-a72b-a2c24ca4dbfa	/projeto-revela	54733e6a-a69d-4f16-9ce8-33a1c306f0c4	2026-12-16 12:53:32.26203+00
566ea58e-917c-4747-b4cc-49823aa46463	/city-quest	54733e6a-a69d-4f16-9ce8-33a1c306f0c4	2026-12-16 12:54:24.807046+00
cc08304e-d3c6-4a37-9e80-5db3b17d2d0a	/ranking-do-bem	54733e6a-a69d-4f16-9ce8-33a1c306f0c4	2026-12-16 12:55:25.811488+00
194a3a29-924f-4e4f-9561-b4bd5e68466d	/cadastro	54733e6a-a69d-4f16-9ce8-33a1c306f0c4	2026-12-16 12:55:31.354088+00
99439a15-8736-43fb-ae94-4d43ad19cfd3	/clube-de-membros	54733e6a-a69d-4f16-9ce8-33a1c306f0c4	2026-12-16 12:57:40.901012+00
ec1fbd33-9d05-4888-be33-d74562361947	/area-do-colecionador	54733e6a-a69d-4f16-9ce8-33a1c306f0c4	2026-12-16 12:58:20.186987+00
e652988e-27f1-4d6c-879c-a3087dd1daf3	/loja-solidaria	54733e6a-a69d-4f16-9ce8-33a1c306f0c4	2026-12-16 12:59:26.044287+00
03804276-94a6-4939-ad47-cea1045c17cf	/impacto-social	54733e6a-a69d-4f16-9ce8-33a1c306f0c4	2026-12-16 13:00:41.800005+00
bc783fa4-2a55-4afe-9f1f-002ac31005fb	/parceiros-empresas	54733e6a-a69d-4f16-9ce8-33a1c306f0c4	2026-12-16 13:01:13.291401+00
f05a7164-a300-44a1-bb83-5d4d1567cddf	/cadastro-parceiro	54733e6a-a69d-4f16-9ce8-33a1c306f0c4	2026-12-16 13:01:22.668322+00
a44f6089-aea9-4306-bbac-9a6eaf24ef9d	/calendario-2027	54733e6a-a69d-4f16-9ce8-33a1c306f0c4	2026-12-16 13:01:31.763579+00
d55e556d-876b-4546-a12f-ee8fd9d2acb3	/	5515d226-f24d-4c54-8d45-939ebb623752	2026-12-16 15:07:01.278895+00
9be80fb7-68a7-4af0-be33-7c69df39c8bb	/	eaef412d-f498-4df3-933c-d76492f550a0	2026-12-16 15:07:01.387864+00
5a23494b-5bb5-4dcb-9b40-c789b05c589e	/	ca6b00cc-a8a8-4925-bdbe-b7a9c7875cfd	2026-12-16 16:50:40.735399+00
9b5c6b0f-3c6d-4aee-8580-99a08c6a30fc	/	98afe7d3-0650-48a4-840c-ef84d3c5c4c4	2026-12-16 16:50:40.895672+00
d4bae110-90c2-42f0-9608-b0634237b575	/	f18eedb9-2b92-4a7f-917e-6c374e248e8f	2026-12-16 17:37:16.940731+00
9aa5a6e9-81c2-4cd0-829a-2be065ba4815	/	63a5e8bf-893f-44d8-9199-61e898542ebe	2026-12-16 17:37:16.995448+00
25191ace-6c99-488f-a06c-fce475e18363	/	689e8d84-2267-40d7-88c4-055b5ae3e69e	2026-12-16 22:24:01.087685+00
05c65c80-c9e5-4f09-9d85-8277c48298af	/	7fe29389-0b4a-4117-bbee-c13de629a795	2026-12-16 23:32:30.139386+00
4b552b5e-f4b4-4b66-a14f-aacf02813f12	/	4aea3d10-a895-4da9-8886-934767df6a30	2026-12-16 23:32:30.265923+00
2a8f6794-fa03-4f72-b57b-51e6411387f0	/	f1e0ae4a-0f67-4db2-9ab3-32ad71b7e37a	2026-12-16 23:32:30.336622+00
d45bee88-3f66-4f31-a275-1d18d5ea5344	/	2216ed0a-3089-43e6-a477-73b874e4b98d	2026-12-16 23:39:09.254397+00
326f6336-e8e5-4ceb-bb7c-8af37e517e2d	/	6e355b45-abb2-4b29-9b66-5c7bd7cc1354	2026-12-16 23:39:09.413216+00
aed0416a-82cc-43b6-8b29-d6087420db12	/nossa-historia	c44a9943-1a1e-49f6-8e49-ba2d1ee06c92	2026-12-17 02:47:52.586005+00
f9e6f4db-9296-44bb-82d5-4cbffa57fc8a	/projeto-revela	c44a9943-1a1e-49f6-8e49-ba2d1ee06c92	2026-12-17 02:48:08.046599+00
e66bd095-9d6d-4f83-b90e-df43cdb45781	/city-quest	c44a9943-1a1e-49f6-8e49-ba2d1ee06c92	2026-12-17 02:48:59.750472+00
11c0ad86-5308-47df-81c1-0fdfdc0fc02e	/diagnostico/revela	c94cef84-db16-45f1-a79f-def8759f8118	2026-12-17 03:27:26.702716+00
9b20287f-ea7b-4481-a9b4-cdc471f2c84c	/api/diagnostico/revela	c94cef84-db16-45f1-a79f-def8759f8118	2026-12-17 03:32:58.070092+00
755150e9-fcf8-41b3-9466-9597917f1fdb	/area-do-colecionador	f84fc893-7400-4c2e-8a0b-bfa700915cf7	2026-12-17 03:58:15.968324+00
44699c50-65d6-4050-a700-ac6aad6f6a14	/	bd2985ad-f94c-492b-9be1-2a63b97ff0f2	2026-12-17 13:39:56.372937+00
d995dd85-69e3-40e3-a995-a6b25786b1e8	/	b8febc04-3dfd-45ec-b815-ff836dcb8955	2026-12-17 13:39:56.457845+00
dd9edee9-a7ef-4fde-99f0-60e2f706f2ff	/	d9ce5b36-c641-4e6d-bb02-6a368449816d	2026-12-17 14:11:29.671217+00
51cb8870-6d97-4509-8ee7-de2b28f4684d	/	189a0fd3-2c77-4b11-9e25-3f56cdcb247b	2026-12-17 14:11:29.740951+00
d29e2eda-7095-4d85-8332-7637c023654f	/	0b6bdc83-765d-4f65-88df-ed7d0fb37d51	2026-12-17 15:08:48.332659+00
ef3ce1db-c7cb-4eed-afe7-afeed79e34a0	/	97e7592b-5b67-4fb5-9b94-b0d9c79a348e	2026-12-17 15:08:48.500705+00
be288e95-047a-4fb8-9f33-f8db9f55928c	/clube-de-membros	c44a9943-1a1e-49f6-8e49-ba2d1ee06c92	2026-12-17 15:35:55.928197+00
dea9c450-b52b-4f76-aa14-98ea8054319b	/area-do-colecionador	c44a9943-1a1e-49f6-8e49-ba2d1ee06c92	2026-12-17 15:36:47.726198+00
02432e22-21de-406c-be69-9da87202f040	/loja-solidaria	c44a9943-1a1e-49f6-8e49-ba2d1ee06c92	2026-12-17 15:37:03.124206+00
2f13c124-d788-4a07-a3f6-1faf42a11e41	/impacto-social	c44a9943-1a1e-49f6-8e49-ba2d1ee06c92	2026-12-17 15:37:36.262137+00
4f635545-26b8-45ac-85e1-1f30ce6c3984	/parceiros-empresas	c44a9943-1a1e-49f6-8e49-ba2d1ee06c92	2026-12-17 15:38:23.359465+00
37d6be66-97e6-4d17-968d-f74a06291430	/cadastro-parceiro	c44a9943-1a1e-49f6-8e49-ba2d1ee06c92	2026-12-17 15:38:47.603514+00
fdbfc925-2a18-49bc-9214-88c398f9494c	/calendario-2027	c44a9943-1a1e-49f6-8e49-ba2d1ee06c92	2026-12-17 15:38:55.450636+00
7e0974cc-30b3-4806-9b6a-02751543514d	/	f5d415b0-76e6-4162-ba98-e25a79a0bb25	2026-12-17 23:58:40.927548+00
f47eefad-52d6-4261-a8a2-81db3bb21ca9	/	3f5d8f15-5f57-4b59-ae53-1a486f879022	2026-12-17 23:58:40.921585+00
0277f879-9e19-4ef3-aaef-044faf45ae2d	/	bacefe79-f6f4-40b5-8d30-cbdaf3148e75	2026-12-18 01:01:43.416032+00
e2565ee2-6edf-4587-b603-41e8b1e3f766	/	2783d4fe-3b21-4d8e-b84d-ed80a4d14a1c	2026-12-18 01:01:43.474412+00
f812314c-4771-4c97-8a5d-dad8bd775e69	/	b8f9a89e-100e-4573-b236-ad6426338731	2026-12-18 01:58:56.608755+00
1f1a4b9a-8595-4b30-9abc-3ecac3ce2a89	/	979c01ea-b758-4cd8-a330-a88b6c9b6abc	2026-12-18 01:58:56.636118+00
5cda113b-a755-4619-9a5b-45bd5f9c3c67	/	318e4991-07e6-430b-b491-00036e0841d2	2026-12-18 02:06:47.146848+00
10189ef9-29b6-46ac-ab1e-50d791c6e364	/	f79a3f34-26e5-4534-afe4-de305c484fbd	2026-12-18 02:06:47.198624+00
6b896fca-0d4d-49b4-a467-9be8261eaa23	/	f7b3e7bd-ac3a-4eb2-a1dd-63fc2174e259	2026-12-18 03:07:44.911158+00
88af1dfa-9638-48bc-b657-b9d5691461e0	/	0a23a659-0af4-43f5-9041-6025f05879e8	2026-12-18 03:07:44.893739+00
c5a84c6a-de0c-433f-a193-3613cc7635e5	/	31858ca3-664e-4ee9-9798-14bdc79f5225	2026-12-18 14:26:36.032812+00
89b16ecd-beb4-4433-a268-37f4554e850a	/	2041b39b-0232-4da7-8504-28a32dec3a49	2026-12-18 14:26:36.146643+00
0ce83dfa-f823-41f6-b63c-85fd105aac17	/	59e0e40b-5e0f-4461-b94a-30b018477b3a	2026-12-18 18:04:38.060397+00
456983d6-6772-4038-a897-a28ba7dc3f4c	/	f1bef953-7afd-4c1f-9546-d50807918ab0	2026-12-18 18:04:38.016898+00
\.


--
-- Data for Name: eventos; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.eventos (id, nome, descricao, data_evento, local, endereco, cidade, estado, imagem_url, capacidade, status, organizador_id, created_at, updated_at, acao_solidaria, total_ingressos, hora_evento) FROM stdin;
f59efa5f-4f36-4384-a882-c07158231202	Hot Dog Day - Dia das Crianças 2027	Evento solidário com ingressos colecionáveis.	2027-10-12 17:00:00+00	Aracaju	Aracaju/SE	Aracaju	SE	\N	26150	ativo	\N	2026-09-20 00:48:53.919+00	2026-09-20 00:48:53.919+00	Doação de alimentos	26150	\N
\.


--
-- Data for Name: ingressos; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.ingressos (id, evento_id, nome, descricao, preco, quantidade_total, quantidade_vendida, status, created_at, updated_at, lote_id, modelo_id, codigo, nome_comprador, cpf_comprador, email_comprador, telefone_comprador, preco_pago, qr_code_hash, data_compra, data_pagamento, data_uso, compra_ingresso_id, usuario_id, modelo_numero) FROM stdin;
\.


--
-- Data for Name: ingressos_estoque; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.ingressos_estoque (numero, nome, preco, alimento_kg, quantidade_total, quantidade_disponivel, especial, criado_em) FROM stdin;
1	Fundador	20.00	1	15000	15000	f	2026-10-07 13:45:51.940842+00
2	Gigante Solidário	20.00	1	15000	15000	f	2026-10-07 13:45:51.940842+00
3	Raízes do Futuro	20.00	1	15000	15000	f	2026-10-07 13:45:51.940842+00
4	Amigos de Pata	20.00	1	15000	15000	f	2026-10-07 13:45:51.940842+00
5	Sua Fome Ajuda a Quem Precisa	20.00	1	15000	15000	f	2026-10-07 13:45:51.940842+00
6	Eternizados 250 Metros	80.00	3	2000	2000	t	2026-10-07 13:45:51.940842+00
\.


--
-- Data for Name: kits_alimentacao; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.kits_alimentacao (id, nome, descricao, preco, kg_doacao, categoria, imagem_url, ativo, created_at) FROM stdin;
00645595-986c-4455-9112-b0186e95398c	Kit Esperança	\N	25.00	2.00	HUMANO	\N	t	2026-09-20 00:48:56.186+00
b6b73e00-85bf-4c43-afd5-3d5f889d69b3	Kit Solidariedade	\N	55.00	5.00	HUMANO	\N	t	2026-09-20 00:48:56.323+00
6f1475d9-f215-48e2-ade3-d2cff7cb5b28	Kit Comunidade	\N	120.00	10.00	HUMANO	\N	t	2026-09-20 00:48:56.643+00
bb726844-3473-4e58-83da-31d91a16da14	Kit Família - Cesta Básica	\N	150.00	0.00	HUMANO	\N	t	2026-09-20 00:48:56.834+00
17636073-bbd8-4de7-a05c-a04bfcf89c80	Kit Pet Solidário	\N	25.00	1.00	PET	\N	t	2026-09-20 00:48:56.97+00
74249949-0225-4daf-978a-0473aa98b959	Kit Pet Esperança	\N	75.00	5.00	PET	\N	t	2026-09-20 00:48:57.115+00
a5e4413e-e44a-438e-acbc-3cc5ce988183	Kit Pet Comunidade	\N	150.00	10.00	PET	\N	t	2026-09-20 00:48:57.227+00
f6dcab8e-fc65-4f9e-a10c-0dedc3b036c0	Kit Pet ONG	\N	285.00	20.00	PET	\N	t	2026-09-20 00:48:57.336+00
\.


--
-- Data for Name: livros; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.livros (id, nome, numero_edicao, descricao, inclui_box, preco_nao_membro, preco_membro, imagem_url, ativo, created_at, categoria, data_lancamento, disponivel, updated_at) FROM stdin;
2db7e783-f9e6-4ac1-90ae-ff46f224f63e	Kit Jornada Hot Dogueres - 1ª Edição	1	Caixa Box + Livro 1ª Edição + Adesivos.	t	149.90	139.90	\N	t	2026-09-20 00:48:57.474+00	JORNADA_HOT_DOGUERES	\N	t	2026-09-20 00:48:57.474+00
bac5d1ce-5814-4512-9c1b-ca4a586de65e	Kit Jornada Hot Dogueres - 2ª Edição	2	Livro 2ª Edição.	f	99.90	89.90	\N	t	2026-09-20 00:48:57.585+00	JORNADA_HOT_DOGUERES	\N	t	2026-09-20 00:48:57.585+00
329d8448-c74d-46ce-9c43-17d2eb030ddd	Livro Infantil - Edição 1	1	Primeira edição da coleção infantil.	f	39.90	34.90	\N	t	2026-09-20 00:48:57.698+00	INFANTIL	2026-10-01 03:00:00+00	f	2026-09-20 00:48:57.698+00
a70468c1-6b2b-469c-9564-e392c4606e19	Livro Infantil - Edição 2	2	Segunda edição da coleção infantil.	f	39.90	34.90	\N	t	2026-09-20 00:48:57.805+00	INFANTIL	2026-11-01 03:00:00+00	f	2026-09-20 00:48:57.805+00
89779df6-7e61-4152-a001-f0adbb544359	Livro Infantil - Edição 3	3	Terceira edição da coleção infantil.	f	39.90	34.90	\N	t	2026-09-20 00:48:57.914+00	INFANTIL	2026-12-01 03:00:00+00	f	2026-09-20 00:48:57.914+00
\.


--
-- Data for Name: lotes; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.lotes (id, evento_id, numero_lote, nome, preco, quantidade_total, quantidade_vendida, is_especial, requer_colecao_completa, status, ordem_abertura, created_at, kg_doacao) FROM stdin;
cd56e7fc-2dc8-494a-9de3-814bcd411a70	f59efa5f-4f36-4384-a882-c07158231202	0	Hot Dog Day - Edição Dia das Crianças	20.00	150	0	f	f	aberto	0	2026-09-20 00:48:54.046	1.00
fd096660-a717-4bbb-bdfd-d5c8a0f0909c	f59efa5f-4f36-4384-a882-c07158231202	1	Ingresso Fundador	20.00	3000	0	t	f	aberto	1	2026-09-20 00:48:54.178	1.00
453f68e1-007c-4fbd-b953-58c9cfb481f6	f59efa5f-4f36-4384-a882-c07158231202	2	Ingresso 2	20.00	5000	0	f	f	fechado	2	2026-09-20 00:48:54.29	1.00
b7f2d10b-25ee-4d6e-b144-469b536f357f	f59efa5f-4f36-4384-a882-c07158231202	3	Ingresso 3	20.00	5000	0	f	f	fechado	3	2026-09-20 00:48:54.397	1.00
c303aad1-d21f-4284-b713-b40f0a1bfe4d	f59efa5f-4f36-4384-a882-c07158231202	4	Ingresso 4	20.00	5000	0	f	f	fechado	4	2026-09-20 00:48:54.511	1.00
b31b4551-f0e1-4d06-977e-98bed87fedc7	f59efa5f-4f36-4384-a882-c07158231202	5	Ingresso 5	20.00	5000	0	f	f	fechado	5	2026-09-20 00:48:54.646	1.00
0758b110-b8f8-479e-81aa-3489b0bb730a	f59efa5f-4f36-4384-a882-c07158231202	6	Eternizados 250 Metros 2026	80.00	2000	0	t	t	fechado	6	2026-09-20 00:48:54.754	3.00
\.


--
-- Data for Name: membros_clube; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.membros_clube (id, usuario_id, plano_id, status, data_inicio, data_proxima_cobranca, data_cancelamento, payment_id, created_at, updated_at, nome, cpf, email, telefone, plano, total_compras, total_kg_alimentos, kg_alimentos, total_contribuido) FROM stdin;
\.


--
-- Data for Name: modelos_ingresso; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.modelos_ingresso (id, evento_id, numero, nome, descricao, imagem_url, preco, quantidade_total, quantidade_vendida, tipo, requer_colecao_completa, ativo, created_at, numero_modelo) FROM stdin;
\.


--
-- Data for Name: notificacoes; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.notificacoes (id, usuario_id, evento_id, tipo, titulo, mensagem, lida, criado_em) FROM stdin;
\.


--
-- Data for Name: pagamentos; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.pagamentos (id, ingresso_id, usuario_id, mp_payment_id, mp_preference_id, mp_external_reference, valor, taxa_mp, valor_liquido, metodo_pagamento, status, status_detail, data_criacao, data_aprovacao, data_atualizacao, compra_ingresso_id, evento_id) FROM stdin;
8115ea58-d244-442d-bf90-d32c0870af1f	\N	11111111-1111-1111-1111-111111111111	teste-mp-123456	\N	\N	100.00	\N	\N	pix	pending	\N	2026-12-18 15:10:35.53352	\N	\N	\N	\N
89482a2b-e260-47bd-b238-3fc0a7fab540	\N	11111111-1111-1111-1111-111111111111	teste-mp-123456	\N	\N	100.00	\N	\N	pix	approved	\N	2026-12-18 15:14:16.012088	2026-12-18 15:17:04.247341	2026-12-18 15:17:04.247341	\N	\N
\.


--
-- Data for Name: parceiros_empresas; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.parceiros_empresas (id, nome_empresa, cnpj, segmento, nome_responsavel, cargo_responsavel, email, telefone, cidade, estado, endereco, instagram, site, tipo_parceria, plano, valor_mensal, objetivo_parceria, mensagem, status, status_contrato, status_pagamento, mercado_pago_customer_id, mercado_pago_subscription_id, external_reference, pontos_ranking, metadata, created_at, updated_at, whatsapp, cpf, modalidade, observacoes) FROM stdin;
\.


--
-- Data for Name: pedido_itens_clube; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.pedido_itens_clube (id, pedido_id, numero, nome, quantidade, valor_unitario, alimento_kg_unitario, valor_total, alimento_total_kg, criado_em) FROM stdin;
\.


--
-- Data for Name: pedidos; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.pedidos (id, external_reference, preference_id, payment_id, status, tipo, produto, categoria, tamanho, nome_comprador, email_comprador, whatsapp, quantidade, valor_unitario, valor_frete, total_produtos, total_pedido, forma_entrega, cep, servico_frete, prazo_frete, endereco_entrega, mercado_pago_metadata, created_at, updated_at, cpf_comprador, evento_id, nome_evento, ano_colecao, ingresso_modelo_id, kg_alimentos, plano, metadata, mercado_pago_preference_id, mercado_pago_init_point, mercado_pago_payment_id, cpf, valor_total, modalidade_entrega, retirada_no_local, titulo, projeto, termometro) FROM stdin;
ae01d9a1-4fa7-411d-9f43-3396e029b111	kit-alimento-alimento-essencial-2kg-1796677651352	\N	\N	aguardando_pagamento	kit-alimento	Kit Alimento Essencial 2kg	kit-alimentacao	\N	\N	\N	\N	1	22	0	22	22	retirada	\N	\N	\N	\N	\N	2026-12-07 21:07:31.672+00	2026-12-07 21:07:31.672+00	\N	\N	\N	\N	\N	0	\N	{"kg": 2, "kit": "alimento-essencial-2kg", "tipo": "kit-alimento", "admin": false, "kitId": "alimento-essencial-2kg", "teste": false, "valor": 22, "kit_id": "alimento-essencial-2kg", "origem": "checkout-kit-solidario", "titulo": "Kit Alimento Essencial 2kg", "kgRacao": 0, "kgTotal": 2, "produto": "alimento-essencial-2kg", "racaoKg": 0, "kgPorKit": 2, "kg_racao": 0, "kg_total": 2, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit alimento essencial 2kg", "produtoId": "alimento-essencial-2kg", "kg_por_kit": 2, "produto_id": "alimento-essencial-2kg", "quantidade": 1, "valorTotal": 22, "alimentosKg": 2, "kgAlimentos": 2, "totalPedido": 22, "valor_total": 22, "alimentos_kg": 2, "kgPorUnidade": 2, "kg_alimentos": 2, "valorUnitario": 22, "kg_por_unidade": 2, "valor_unitario": 22, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-alimento-essencial-2kg-1796677651352", "external_reference": "kit-alimento-alimento-essencial-2kg-1796677651352", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-431641de-8129-486e-b48c-630b4f28fe80	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-431641de-8129-486e-b48c-630b4f28fe80	\N	\N	22.00	\N	f	\N	\N	\N
9d88fca1-27fc-4a6c-a48a-4a85b59015a2	racao-ong-20kg-1796679182581	\N	\N	aguardando_pagamento	kit_racao	Kit ONG 20kg	racao	\N	\N	\N	\N	1	285	0	285	285	retirada	\N	\N	\N	\N	\N	2026-12-07 21:33:02.908+00	2026-12-07 21:33:02.908+00	\N	\N	\N	\N	\N	0	\N	{"kit": "ong-20kg", "tipo": "kit_racao", "kitId": "ong-20kg", "valor": 285, "kit_id": "ong-20kg", "origem": "checkout-kit-solidario", "titulo": "Kit ONG 20kg", "kgRacao": 20, "kgTotal": 20, "produto": "ong-20kg", "racaoKg": 20, "kg_racao": 20, "kg_total": 20, "racao_kg": 20, "categoria": "racao", "descricao": "Apoio maior para protetores e ações de cuidado animal.", "produtoId": "ong-20kg", "produto_id": "ong-20kg", "quantidade": 1, "valorTotal": 285, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 285, "valor_total": 285, "alimentos_kg": 0, "kgPorUnidade": 20, "kg_alimentos": 0, "valorUnitario": 285, "kg_por_unidade": 20, "valor_unitario": 285, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-ong-20kg-1796679182581", "external_reference": "racao-ong-20kg-1796679182581", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-01818f06-cc66-4d6a-ab76-584c258faeff	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-01818f06-cc66-4d6a-ab76-584c258faeff	\N	\N	285.00	\N	f	\N	\N	\N
df92f786-c301-4da6-8f9a-85a14d9cad1d	kit-alimento-cesta-solidaria-5kg-1796682721150	\N	\N	aguardando_pagamento	kit-alimento	Kit Cesta Solidária 5kg	kit-alimentacao	\N	\N	\N	\N	1	55	0	55	55	retirada	\N	\N	\N	\N	\N	2026-12-07 22:32:01.474+00	2026-12-07 22:32:01.474+00	\N	\N	\N	\N	\N	0	\N	{"kg": 5, "kit": "cesta-solidaria-5kg", "tipo": "kit-alimento", "admin": false, "kitId": "cesta-solidaria-5kg", "teste": false, "valor": 55, "kit_id": "cesta-solidaria-5kg", "origem": "checkout-kit-solidario", "titulo": "Kit Cesta Solidária 5kg", "kgRacao": 0, "kgTotal": 5, "produto": "cesta-solidaria-5kg", "racaoKg": 0, "kgPorKit": 5, "kg_racao": 0, "kg_total": 5, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit cesta solidária 5kg", "produtoId": "cesta-solidaria-5kg", "kg_por_kit": 5, "produto_id": "cesta-solidaria-5kg", "quantidade": 1, "valorTotal": 55, "alimentosKg": 5, "kgAlimentos": 5, "totalPedido": 55, "valor_total": 55, "alimentos_kg": 5, "kgPorUnidade": 5, "kg_alimentos": 5, "valorUnitario": 55, "kg_por_unidade": 5, "valor_unitario": 55, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-cesta-solidaria-5kg-1796682721150", "external_reference": "kit-alimento-cesta-solidaria-5kg-1796682721150", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-ef6b22e3-1ee2-4f8b-bd8f-93eb820b23b9	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-ef6b22e3-1ee2-4f8b-bd8f-93eb820b23b9	\N	\N	55.00	\N	f	\N	\N	\N
b7a8ea29-3124-4e38-8748-ba300a2fa089	racao-protetor-animal-10kg-1796682953215	\N	\N	aguardando_pagamento	kit_racao	Kit Protetor Animal 10kg	racao	\N	\N	\N	\N	1	150	0	150	150	retirada	\N	\N	\N	\N	\N	2026-12-07 22:35:53.526+00	2026-12-07 22:35:53.526+00	\N	\N	\N	\N	\N	0	\N	{"kit": "protetor-animal-10kg", "tipo": "kit_racao", "kitId": "protetor-animal-10kg", "valor": 150, "kit_id": "protetor-animal-10kg", "origem": "checkout-kit-solidario", "titulo": "Kit Protetor Animal 10kg", "kgRacao": 10, "kgTotal": 10, "produto": "protetor-animal-10kg", "racaoKg": 10, "kg_racao": 10, "kg_total": 10, "racao_kg": 10, "categoria": "racao", "descricao": "Apoio maior para protetores e ações de cuidado animal.", "produtoId": "protetor-animal-10kg", "produto_id": "protetor-animal-10kg", "quantidade": 1, "valorTotal": 150, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 150, "valor_total": 150, "alimentos_kg": 0, "kgPorUnidade": 10, "kg_alimentos": 0, "valorUnitario": 150, "kg_por_unidade": 10, "valor_unitario": 150, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-protetor-animal-10kg-1796682953215", "external_reference": "racao-protetor-animal-10kg-1796682953215", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-7b48f8b2-aac5-4cc7-98a4-c2b14cb4c7f4	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-7b48f8b2-aac5-4cc7-98a4-c2b14cb4c7f4	\N	\N	150.00	\N	f	\N	\N	\N
1c884b01-8cb5-41d3-9901-57734f307193	teste-city-quest-meta-minima-5327-bf13c8af-cd16-430f-b2bb-e83cf9613042	\N	\N	pago	ingresso-solidario-colecionavel	hot-dogueres-city-quest-2027-01	ingresso	\N	\N	\N	\N	5327	20.00	0	106540.00	106540.00	retirada	\N	\N	\N	\N	\N	2026-12-08 19:12:49.597908+00	2026-12-08 19:12:49.597908+00	\N	hot-dogueres-city-quest-2027-01	\N	\N	hot-dogueres-city-quest-2027-01	5327	\N	{"tipo": "ingresso-solidario-colecionavel", "teste": true, "origem": "teste-city-quest-meta-minima", "titulo": "Hot Dogueres City Quest 2027 - 1º município de Sergipe", "produto": "hot-dogueres-city-quest-2027-01", "projeto": "City Quest", "categoria": "ingresso", "evento_id": "hot-dogueres-city-quest-2027-01", "ingressos": 5327, "municipio": "1º município de Sergipe", "produto_id": "hot-dogueres-city-quest-2027-01", "quantidade": 5327, "termometro": "city-quest", "valor_total": 106540.00, "kg_alimentos": 5327, "valor_unitario": 20.00, "quantidade_total": 5327, "ingresso_modelo_id": "hot-dogueres-city-quest-2027-01"}	\N	\N	\N	\N	106540.00	\N	f	Hot Dogueres City Quest 2027 - 1º município de Sergipe	City Quest	city-quest
c1d081ad-6af6-4c2f-b9f8-47a139d8880e	kit-alimento-alimento-essencial-2kg-1796683027853	\N	\N	aguardando_pagamento	kit-alimento	Kit Alimento Essencial 2kg	kit-alimentacao	\N	\N	\N	\N	1	22	0	22	22	retirada	\N	\N	\N	\N	\N	2026-12-07 22:37:08.116+00	2026-12-07 22:37:08.116+00	\N	\N	\N	\N	\N	0	\N	{"kg": 2, "kit": "alimento-essencial-2kg", "tipo": "kit-alimento", "admin": false, "kitId": "alimento-essencial-2kg", "teste": false, "valor": 22, "kit_id": "alimento-essencial-2kg", "origem": "checkout-kit-solidario", "titulo": "Kit Alimento Essencial 2kg", "kgRacao": 0, "kgTotal": 2, "produto": "alimento-essencial-2kg", "racaoKg": 0, "kgPorKit": 2, "kg_racao": 0, "kg_total": 2, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit alimento essencial 2kg", "produtoId": "alimento-essencial-2kg", "kg_por_kit": 2, "produto_id": "alimento-essencial-2kg", "quantidade": 1, "valorTotal": 22, "alimentosKg": 2, "kgAlimentos": 2, "totalPedido": 22, "valor_total": 22, "alimentos_kg": 2, "kgPorUnidade": 2, "kg_alimentos": 2, "valorUnitario": 22, "kg_por_unidade": 2, "valor_unitario": 22, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-alimento-essencial-2kg-1796683027853", "external_reference": "kit-alimento-alimento-essencial-2kg-1796683027853", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-5995ae05-a511-408d-91d1-1d6f42c36baa	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-5995ae05-a511-408d-91d1-1d6f42c36baa	\N	\N	22.00	\N	f	\N	\N	\N
c93e7eb8-89b2-4188-8c9d-e966d5d46539	kit-alimento-cesta-basica-14kg-1796683147647	\N	\N	aguardando_pagamento	kit-alimento	Kit Cesta Básica 14kg	kit-alimentacao	\N	\N	\N	\N	1	150	0	150	150	retirada	\N	\N	\N	\N	\N	2026-12-07 22:39:07.964+00	2026-12-07 22:39:07.964+00	\N	\N	\N	\N	\N	0	\N	{"kg": 14, "kit": "cesta-basica-14kg", "tipo": "kit-alimento", "admin": false, "kitId": "cesta-basica-14kg", "teste": false, "valor": 150, "kit_id": "cesta-basica-14kg", "origem": "checkout-kit-solidario", "titulo": "Kit Cesta Básica 14kg", "kgRacao": 0, "kgTotal": 14, "produto": "cesta-basica-14kg", "racaoKg": 0, "kgPorKit": 14, "kg_racao": 0, "kg_total": 14, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit cesta básica 14kg", "produtoId": "cesta-basica-14kg", "kg_por_kit": 14, "produto_id": "cesta-basica-14kg", "quantidade": 1, "valorTotal": 150, "alimentosKg": 14, "kgAlimentos": 14, "totalPedido": 150, "valor_total": 150, "alimentos_kg": 14, "kgPorUnidade": 14, "kg_alimentos": 14, "valorUnitario": 150, "kg_por_unidade": 14, "valor_unitario": 150, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-cesta-basica-14kg-1796683147647", "external_reference": "kit-alimento-cesta-basica-14kg-1796683147647", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-f4306d62-3977-4e98-aee0-e51912be5d99	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-f4306d62-3977-4e98-aee0-e51912be5d99	\N	\N	150.00	\N	f	\N	\N	\N
1344dc93-128b-4469-8c40-2974de18ae0d	racao-patinhas-felizes-5kg-1796687914271	\N	\N	aguardando_pagamento	kit_racao	Kit Patinhas Felizes 5kg	racao	\N	\N	\N	\N	1	75	0	75	75	retirada	\N	\N	\N	\N	\N	2026-12-07 23:58:34.586+00	2026-12-07 23:58:34.586+00	\N	\N	\N	\N	\N	0	\N	{"kit": "patinhas-felizes-5kg", "tipo": "kit_racao", "kitId": "patinhas-felizes-5kg", "valor": 75, "kit_id": "patinhas-felizes-5kg", "origem": "checkout-kit-solidario", "titulo": "Kit Patinhas Felizes 5kg", "kgRacao": 5, "kgTotal": 5, "produto": "patinhas-felizes-5kg", "racaoKg": 5, "kg_racao": 5, "kg_total": 5, "racao_kg": 5, "categoria": "racao", "descricao": "Contribuição para compra, transporte e entrega de ração.", "produtoId": "patinhas-felizes-5kg", "produto_id": "patinhas-felizes-5kg", "quantidade": 1, "valorTotal": 75, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 75, "valor_total": 75, "alimentos_kg": 0, "kgPorUnidade": 5, "kg_alimentos": 0, "valorUnitario": 75, "kg_por_unidade": 5, "valor_unitario": 75, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-patinhas-felizes-5kg-1796687914271", "external_reference": "racao-patinhas-felizes-5kg-1796687914271", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-22a31e7a-51a4-4f39-9cfa-fdda03d3f8fd	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-22a31e7a-51a4-4f39-9cfa-fdda03d3f8fd	\N	\N	75.00	\N	f	\N	\N	\N
5f6b649c-b0b9-484b-8432-e99414789213	racao-patinhas-felizes-5kg-1796687920902	\N	\N	aguardando_pagamento	kit_racao	Kit Patinhas Felizes 5kg	racao	\N	\N	\N	\N	1	75	0	75	75	retirada	\N	\N	\N	\N	\N	2026-12-07 23:58:41.034+00	2026-12-07 23:58:41.034+00	\N	\N	\N	\N	\N	0	\N	{"kit": "patinhas-felizes-5kg", "tipo": "kit_racao", "kitId": "patinhas-felizes-5kg", "valor": 75, "kit_id": "patinhas-felizes-5kg", "origem": "checkout-kit-solidario", "titulo": "Kit Patinhas Felizes 5kg", "kgRacao": 5, "kgTotal": 5, "produto": "patinhas-felizes-5kg", "racaoKg": 5, "kg_racao": 5, "kg_total": 5, "racao_kg": 5, "categoria": "racao", "descricao": "Contribuição para compra, transporte e entrega de ração.", "produtoId": "patinhas-felizes-5kg", "produto_id": "patinhas-felizes-5kg", "quantidade": 1, "valorTotal": 75, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 75, "valor_total": 75, "alimentos_kg": 0, "kgPorUnidade": 5, "kg_alimentos": 0, "valorUnitario": 75, "kg_por_unidade": 5, "valor_unitario": 75, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-patinhas-felizes-5kg-1796687920902", "external_reference": "racao-patinhas-felizes-5kg-1796687920902", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-7706e4a9-d14d-4ac5-8a33-8c0f15da29fe	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-7706e4a9-d14d-4ac5-8a33-8c0f15da29fe	\N	\N	75.00	\N	f	\N	\N	\N
d62a4396-ff1b-41a7-a15d-bf0c2476eeb2	kit-alimento-cesta-basica-14kg-1796706526389	\N	\N	aguardando_pagamento	kit-alimento	Kit Cesta Básica 14kg	kit-alimentacao	\N	\N	\N	\N	1	150	0	150	150	retirada	\N	\N	\N	\N	\N	2026-12-08 05:08:46.681+00	2026-12-08 05:08:46.681+00	\N	\N	\N	\N	\N	0	\N	{"kg": 14, "kit": "cesta-basica-14kg", "tipo": "kit-alimento", "admin": false, "kitId": "cesta-basica-14kg", "teste": false, "valor": 150, "kit_id": "cesta-basica-14kg", "origem": "checkout-kit-solidario", "titulo": "Kit Cesta Básica 14kg", "kgRacao": 0, "kgTotal": 14, "produto": "cesta-basica-14kg", "racaoKg": 0, "kgPorKit": 14, "kg_racao": 0, "kg_total": 14, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit cesta básica 14kg", "produtoId": "cesta-basica-14kg", "kg_por_kit": 14, "produto_id": "cesta-basica-14kg", "quantidade": 1, "valorTotal": 150, "alimentosKg": 14, "kgAlimentos": 14, "totalPedido": 150, "valor_total": 150, "alimentos_kg": 14, "kgPorUnidade": 14, "kg_alimentos": 14, "valorUnitario": 150, "kg_por_unidade": 14, "valor_unitario": 150, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-cesta-basica-14kg-1796706526389", "external_reference": "kit-alimento-cesta-basica-14kg-1796706526389", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-4d713c56-579d-4d77-96bc-f064ad53f05d	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-4d713c56-579d-4d77-96bc-f064ad53f05d	\N	\N	150.00	\N	f	\N	\N	\N
207cf659-e33f-4eaa-985f-1dc94bd54546	racao-patinhas-felizes-5kg-1796707212139	\N	\N	aguardando_pagamento	kit_racao	Kit Patinhas Felizes 5kg	racao	\N	\N	\N	\N	1	75	0	75	75	retirada	\N	\N	\N	\N	\N	2026-12-08 05:20:12.448+00	2026-12-08 05:20:12.448+00	\N	\N	\N	\N	\N	0	\N	{"kit": "patinhas-felizes-5kg", "tipo": "kit_racao", "kitId": "patinhas-felizes-5kg", "valor": 75, "kit_id": "patinhas-felizes-5kg", "origem": "checkout-kit-solidario", "titulo": "Kit Patinhas Felizes 5kg", "kgRacao": 5, "kgTotal": 5, "produto": "patinhas-felizes-5kg", "racaoKg": 5, "kg_racao": 5, "kg_total": 5, "racao_kg": 5, "categoria": "racao", "descricao": "Contribuição para compra, transporte e entrega de ração.", "produtoId": "patinhas-felizes-5kg", "produto_id": "patinhas-felizes-5kg", "quantidade": 1, "valorTotal": 75, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 75, "valor_total": 75, "alimentos_kg": 0, "kgPorUnidade": 5, "kg_alimentos": 0, "valorUnitario": 75, "kg_por_unidade": 5, "valor_unitario": 75, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-patinhas-felizes-5kg-1796707212139", "external_reference": "racao-patinhas-felizes-5kg-1796707212139", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-2d46f1da-8890-44e1-a083-a12ac323e011	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-2d46f1da-8890-44e1-a083-a12ac323e011	\N	\N	75.00	\N	f	\N	\N	\N
adae3996-103b-4c13-993a-3a001cb74051	racao-patinhas-felizes-5kg-1796731552493	\N	\N	aguardando_pagamento	kit_racao	Kit Patinhas Felizes 5kg	racao	\N	\N	\N	\N	1	75	0	75	75	retirada	\N	\N	\N	\N	\N	2026-12-08 12:05:52.806+00	2026-12-08 12:05:52.806+00	\N	\N	\N	\N	\N	0	\N	{"kit": "patinhas-felizes-5kg", "tipo": "kit_racao", "kitId": "patinhas-felizes-5kg", "valor": 75, "kit_id": "patinhas-felizes-5kg", "origem": "checkout-kit-solidario", "titulo": "Kit Patinhas Felizes 5kg", "kgRacao": 5, "kgTotal": 5, "produto": "patinhas-felizes-5kg", "racaoKg": 5, "kg_racao": 5, "kg_total": 5, "racao_kg": 5, "categoria": "racao", "descricao": "Contribuição para compra, transporte e entrega de ração.", "produtoId": "patinhas-felizes-5kg", "produto_id": "patinhas-felizes-5kg", "quantidade": 1, "valorTotal": 75, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 75, "valor_total": 75, "alimentos_kg": 0, "kgPorUnidade": 5, "kg_alimentos": 0, "valorUnitario": 75, "kg_por_unidade": 5, "valor_unitario": 75, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-patinhas-felizes-5kg-1796731552493", "external_reference": "racao-patinhas-felizes-5kg-1796731552493", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-49e683f0-0a42-440b-9a8b-a5992c5502c7	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-49e683f0-0a42-440b-9a8b-a5992c5502c7	\N	\N	75.00	\N	f	\N	\N	\N
b33a917c-3e8f-48f9-86b8-a045d1a0c713	kit-alimento-alimento-essencial-2kg-1796736335972	\N	\N	aguardando_pagamento	kit-alimento	Kit Alimento Essencial 2kg	kit-alimentacao	\N	\N	\N	\N	1	22	0	22	22	retirada	\N	\N	\N	\N	\N	2026-12-08 13:25:36.346+00	2026-12-08 13:25:36.346+00	\N	\N	\N	\N	\N	0	\N	{"kg": 2, "kit": "alimento-essencial-2kg", "tipo": "kit-alimento", "admin": false, "kitId": "alimento-essencial-2kg", "teste": false, "valor": 22, "kit_id": "alimento-essencial-2kg", "origem": "checkout-kit-solidario", "titulo": "Kit Alimento Essencial 2kg", "kgRacao": 0, "kgTotal": 2, "produto": "alimento-essencial-2kg", "racaoKg": 0, "kgPorKit": 2, "kg_racao": 0, "kg_total": 2, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit alimento essencial 2kg", "produtoId": "alimento-essencial-2kg", "kg_por_kit": 2, "produto_id": "alimento-essencial-2kg", "quantidade": 1, "valorTotal": 22, "alimentosKg": 2, "kgAlimentos": 2, "totalPedido": 22, "valor_total": 22, "alimentos_kg": 2, "kgPorUnidade": 2, "kg_alimentos": 2, "valorUnitario": 22, "kg_por_unidade": 2, "valor_unitario": 22, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-alimento-essencial-2kg-1796736335972", "external_reference": "kit-alimento-alimento-essencial-2kg-1796736335972", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-0de4ce98-b185-49bb-a0ab-8e0132dd0341	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-0de4ce98-b185-49bb-a0ab-8e0132dd0341	\N	\N	22.00	\N	f	\N	\N	\N
7f81658c-1e56-4b1d-9461-b976ed3eb773	racao-patinhas-felizes-5kg-1796736730524	\N	\N	aguardando_pagamento	kit_racao	Kit Patinhas Felizes 5kg	racao	\N	\N	\N	\N	1	75	0	75	75	retirada	\N	\N	\N	\N	\N	2026-12-08 13:32:10.87+00	2026-12-08 13:32:10.87+00	\N	\N	\N	\N	\N	0	\N	{"kit": "patinhas-felizes-5kg", "tipo": "kit_racao", "kitId": "patinhas-felizes-5kg", "valor": 75, "kit_id": "patinhas-felizes-5kg", "origem": "checkout-kit-solidario", "titulo": "Kit Patinhas Felizes 5kg", "kgRacao": 5, "kgTotal": 5, "produto": "patinhas-felizes-5kg", "racaoKg": 5, "kg_racao": 5, "kg_total": 5, "racao_kg": 5, "categoria": "racao", "descricao": "Contribuição para compra, transporte e entrega de ração.", "produtoId": "patinhas-felizes-5kg", "produto_id": "patinhas-felizes-5kg", "quantidade": 1, "valorTotal": 75, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 75, "valor_total": 75, "alimentos_kg": 0, "kgPorUnidade": 5, "kg_alimentos": 0, "valorUnitario": 75, "kg_por_unidade": 5, "valor_unitario": 75, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-patinhas-felizes-5kg-1796736730524", "external_reference": "racao-patinhas-felizes-5kg-1796736730524", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-c9a99569-73ee-47cf-a5d9-69923c6b7001	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-c9a99569-73ee-47cf-a5d9-69923c6b7001	\N	\N	75.00	\N	f	\N	\N	\N
d04f3855-bef3-4804-9262-fc123737b6dc	kit-alimento-alimento-essencial-2kg-1796737929912	\N	\N	aguardando_pagamento	kit-alimento	Kit Alimento Essencial 2kg	kit-alimentacao	\N	\N	\N	\N	1	22	0	22	22	retirada	\N	\N	\N	\N	\N	2026-12-08 13:52:10.116+00	2026-12-08 13:52:10.116+00	\N	\N	\N	\N	\N	0	\N	{"kg": 2, "kit": "alimento-essencial-2kg", "tipo": "kit-alimento", "admin": false, "kitId": "alimento-essencial-2kg", "teste": false, "valor": 22, "kit_id": "alimento-essencial-2kg", "origem": "checkout-kit-solidario", "titulo": "Kit Alimento Essencial 2kg", "kgRacao": 0, "kgTotal": 2, "produto": "alimento-essencial-2kg", "racaoKg": 0, "kgPorKit": 2, "kg_racao": 0, "kg_total": 2, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit alimento essencial 2kg", "produtoId": "alimento-essencial-2kg", "kg_por_kit": 2, "produto_id": "alimento-essencial-2kg", "quantidade": 1, "valorTotal": 22, "alimentosKg": 2, "kgAlimentos": 2, "totalPedido": 22, "valor_total": 22, "alimentos_kg": 2, "kgPorUnidade": 2, "kg_alimentos": 2, "valorUnitario": 22, "kg_por_unidade": 2, "valor_unitario": 22, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-alimento-essencial-2kg-1796737929912", "external_reference": "kit-alimento-alimento-essencial-2kg-1796737929912", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-820b314e-9584-4833-8667-d2d53ba709a2	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-820b314e-9584-4833-8667-d2d53ba709a2	\N	\N	22.00	\N	f	\N	\N	\N
fd82ec31-c1b5-4010-910d-ac62b497208f	racao-racao-solidaria-1kg-1796737929546	\N	\N	aguardando_pagamento	kit_racao	Kit Ração Solidária 1kg	racao	\N	\N	\N	\N	1	20	0	20	20	retirada	\N	\N	\N	\N	\N	2026-12-08 13:52:09.85+00	2026-12-08 13:52:09.85+00	\N	\N	\N	\N	\N	0	\N	{"kit": "racao-solidaria-1kg", "tipo": "kit_racao", "kitId": "racao-solidaria-1kg", "valor": 20, "kit_id": "racao-solidaria-1kg", "origem": "checkout-kit-solidario", "titulo": "Kit Ração Solidária 1kg", "kgRacao": 1, "kgTotal": 1, "produto": "racao-solidaria-1kg", "racaoKg": 1, "kg_racao": 1, "kg_total": 1, "racao_kg": 1, "categoria": "racao", "descricao": "Ajuda na compra de ração para cães e gatos em situação de abandono.", "produtoId": "racao-solidaria-1kg", "produto_id": "racao-solidaria-1kg", "quantidade": 1, "valorTotal": 20, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 20, "valor_total": 20, "alimentos_kg": 0, "kgPorUnidade": 1, "kg_alimentos": 0, "valorUnitario": 20, "kg_por_unidade": 1, "valor_unitario": 20, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-racao-solidaria-1kg-1796737929546", "external_reference": "racao-racao-solidaria-1kg-1796737929546", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-e705681a-e7bf-4186-b08c-04b651388f9e	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-e705681a-e7bf-4186-b08c-04b651388f9e	\N	\N	20.00	\N	f	\N	\N	\N
87302778-8852-481c-8380-4925ebbe322f	racao-ong-20kg-1796738130135	\N	\N	aguardando_pagamento	kit_racao	Kit ONG 20kg	racao	\N	\N	\N	\N	1	285	0	285	285	retirada	\N	\N	\N	\N	\N	2026-12-08 13:55:30.37+00	2026-12-08 13:55:30.37+00	\N	\N	\N	\N	\N	0	\N	{"kit": "ong-20kg", "tipo": "kit_racao", "kitId": "ong-20kg", "valor": 285, "kit_id": "ong-20kg", "origem": "checkout-kit-solidario", "titulo": "Kit ONG 20kg", "kgRacao": 20, "kgTotal": 20, "produto": "ong-20kg", "racaoKg": 20, "kg_racao": 20, "kg_total": 20, "racao_kg": 20, "categoria": "racao", "descricao": "Apoio maior para protetores e ações de cuidado animal.", "produtoId": "ong-20kg", "produto_id": "ong-20kg", "quantidade": 1, "valorTotal": 285, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 285, "valor_total": 285, "alimentos_kg": 0, "kgPorUnidade": 20, "kg_alimentos": 0, "valorUnitario": 285, "kg_por_unidade": 20, "valor_unitario": 285, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-ong-20kg-1796738130135", "external_reference": "racao-ong-20kg-1796738130135", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-0d5b94cb-ae2c-4821-98aa-caee2b180e98	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-0d5b94cb-ae2c-4821-98aa-caee2b180e98	\N	\N	285.00	\N	f	\N	\N	\N
bcf269aa-17cc-4140-b37f-c6a354abaadc	racao-protetor-animal-10kg-1796738329122	\N	\N	aguardando_pagamento	kit_racao	Kit Protetor Animal 10kg	racao	\N	\N	\N	\N	1	150	0	150	150	retirada	\N	\N	\N	\N	\N	2026-12-08 13:58:49.345+00	2026-12-08 13:58:49.345+00	\N	\N	\N	\N	\N	0	\N	{"kit": "protetor-animal-10kg", "tipo": "kit_racao", "kitId": "protetor-animal-10kg", "valor": 150, "kit_id": "protetor-animal-10kg", "origem": "checkout-kit-solidario", "titulo": "Kit Protetor Animal 10kg", "kgRacao": 10, "kgTotal": 10, "produto": "protetor-animal-10kg", "racaoKg": 10, "kg_racao": 10, "kg_total": 10, "racao_kg": 10, "categoria": "racao", "descricao": "Apoio maior para protetores e ações de cuidado animal.", "produtoId": "protetor-animal-10kg", "produto_id": "protetor-animal-10kg", "quantidade": 1, "valorTotal": 150, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 150, "valor_total": 150, "alimentos_kg": 0, "kgPorUnidade": 10, "kg_alimentos": 0, "valorUnitario": 150, "kg_por_unidade": 10, "valor_unitario": 150, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-protetor-animal-10kg-1796738329122", "external_reference": "racao-protetor-animal-10kg-1796738329122", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-e55b9179-102a-4d24-8e94-6698093af287	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-e55b9179-102a-4d24-8e94-6698093af287	\N	\N	150.00	\N	f	\N	\N	\N
ef8944dd-53cd-4979-847f-5c2902699713	racao-patinhas-felizes-5kg-1796738732027	\N	\N	aguardando_pagamento	kit_racao	Kit Patinhas Felizes 5kg	racao	\N	\N	\N	\N	1	75	0	75	75	retirada	\N	\N	\N	\N	\N	2026-12-08 14:05:32.34+00	2026-12-08 14:05:32.34+00	\N	\N	\N	\N	\N	0	\N	{"kit": "patinhas-felizes-5kg", "tipo": "kit_racao", "kitId": "patinhas-felizes-5kg", "valor": 75, "kit_id": "patinhas-felizes-5kg", "origem": "checkout-kit-solidario", "titulo": "Kit Patinhas Felizes 5kg", "kgRacao": 5, "kgTotal": 5, "produto": "patinhas-felizes-5kg", "racaoKg": 5, "kg_racao": 5, "kg_total": 5, "racao_kg": 5, "categoria": "racao", "descricao": "Contribuição para compra, transporte e entrega de ração.", "produtoId": "patinhas-felizes-5kg", "produto_id": "patinhas-felizes-5kg", "quantidade": 1, "valorTotal": 75, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 75, "valor_total": 75, "alimentos_kg": 0, "kgPorUnidade": 5, "kg_alimentos": 0, "valorUnitario": 75, "kg_por_unidade": 5, "valor_unitario": 75, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-patinhas-felizes-5kg-1796738732027", "external_reference": "racao-patinhas-felizes-5kg-1796738732027", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-499a3b8b-be9b-4f61-b15f-77239ebd49dd	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-499a3b8b-be9b-4f61-b15f-77239ebd49dd	\N	\N	75.00	\N	f	\N	\N	\N
c9543041-3a00-48aa-8861-f0de3a96b4e7	teste-city-quest-2027-5-ingressos-001	\N	\N	pago	ingresso-solidario-colecionavel	hot-dogueres-city-quest-2027-01	ingresso	\N	\N	\N	\N	5	20.00	0	100.00	100.00	retirada	\N	\N	\N	\N	\N	2026-12-08 14:22:29.776282+00	2026-12-08 14:22:29.776282+00	\N	hot-dogueres-city-quest-2027-01	Hot Dogueres City Quest 2027	\N	hot-dogueres-city-quest-2027-01	5	\N	{"tipo": "ingresso-solidario-colecionavel", "teste": "teste-city-quest-5-ingressos", "origem": "teste-supabase", "titulo": "Hot Dogueres City Quest 2027 - 1º município", "produto": "hot-dogueres-city-quest-2027-01", "eventoId": "hot-dogueres-city-quest-2027-01", "categoria": "ingresso", "evento_id": "hot-dogueres-city-quest-2027-01", "ingressos": 5, "produtoId": "hot-dogueres-city-quest-2027-01", "nomeEvento": "Hot Dogueres City Quest 2027", "produto_id": "hot-dogueres-city-quest-2027-01", "quantidade": 5, "valorTotal": 100.00, "kgAlimentos": 5, "nome_evento": "Hot Dogueres City Quest 2027", "totalPedido": 100.00, "valor_total": 100.00, "kg_alimentos": 5, "valorUnitario": 20.00, "valor_unitario": 20.00, "quantidadeTotal": 5, "ingressoModeloId": "hot-dogueres-city-quest-2027-01", "quantidade_total": 5, "ingresso_modelo_id": "hot-dogueres-city-quest-2027-01"}	\N	\N	\N	\N	100.00	\N	f	Hot Dogueres City Quest 2027 - 1º município	\N	\N
a57fc274-599e-43c8-a153-0adf2785130a	camisa-1796771529385-ct9iykcn	\N	\N	aguardando_pagamento	camisa_evento	Camisa Oficial do Público	camisa-evento	G	thaisa de araujo	thayaraujo@hotmail.com	79981314109	1	79.9	0	79.9	79.9	retirada	\N	Retirada no local do evento	Retirada no local do evento, mediante conferência de nome, CPF e tamanho.	\N	\N	2026-12-08 23:12:09.647+00	2026-12-08 23:12:09.647+00	\N	\N	\N	\N	\N	0	\N	{"cpf": "01413253563", "nome": "thaisa de araujo", "tipo": "camisa_evento", "email": "thayaraujo@hotmail.com", "valor": 79.9, "origem": "checkout-camisas", "titulo": "Camisa Oficial do Público", "produto": "camisa-camisa-oficial-do-publico-1796771529385", "tamanho": "G", "telefone": "79981314109", "whatsapp": "79981314109", "categoria": "camisa-evento", "quantidade": 1, "valorFrete": 0, "kgAlimentos": 0, "tipoEntrega": "Retirada no local do evento", "totalPedido": 79.9, "valor_frete": 0, "cpfComprador": "01413253563", "freteSergipe": 0, "kg_alimentos": 0, "total_pedido": 79.9, "nomeComprador": "thaisa de araujo", "totalProdutos": 79.9, "valorUnitario": 79.9, "dataDisponivel": "Retirada no local do evento, mediante conferência de nome, CPF e tamanho.", "emailComprador": "thayaraujo@hotmail.com", "total_produtos": 79.9, "data_disponivel": "Retirada no local do evento, mediante conferência de nome, CPF e tamanho.", "retiradaNoLocal": true, "pedidoReferencia": "camisa-1796771529385-ct9iykcn", "quantidade_total": 1, "dataDisponivelISO": "2026-12-15", "externalReference": "camisa-1796771529385-ct9iykcn", "modalidadeEntrega": "retirada_evento", "observacaoEntrega": "Retirada no local do evento, mediante conferência de nome, CPF e tamanho.", "pedido_referencia": "camisa-1796771529385-ct9iykcn", "retirada_no_local": true, "external_reference": "camisa-1796771529385-ct9iykcn", "modalidade_entrega": "retirada_evento", "cpf_somente_numeros": "01413253563", "ingressosSimbolicos": 0, "ingressos_simbolicos": 0}	3109178745-38c735f5-bacd-4d6e-b532-6516317e89a0	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-38c735f5-bacd-4d6e-b532-6516317e89a0	\N	01413253563	\N	retirada_evento	t	\N	\N	\N
8751b494-b9bf-4c08-9b4c-caf898966e19	kit-alimento-cesta-solidaria-5kg-1796809667736	\N	\N	aguardando_pagamento	kit-alimento	Kit Cesta Solidária 5kg	kit-alimentacao	\N	\N	\N	\N	1	55	0	55	55	retirada	\N	\N	\N	\N	\N	2026-12-09 09:47:47.861+00	2026-12-09 09:47:47.861+00	\N	\N	\N	\N	\N	0	\N	{"kg": 5, "kit": "cesta-solidaria-5kg", "tipo": "kit-alimento", "admin": false, "kitId": "cesta-solidaria-5kg", "teste": false, "valor": 55, "kit_id": "cesta-solidaria-5kg", "origem": "checkout-kit-solidario", "titulo": "Kit Cesta Solidária 5kg", "kgRacao": 0, "kgTotal": 5, "produto": "cesta-solidaria-5kg", "racaoKg": 0, "kgPorKit": 5, "kg_racao": 0, "kg_total": 5, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit cesta solidária 5kg", "produtoId": "cesta-solidaria-5kg", "kg_por_kit": 5, "produto_id": "cesta-solidaria-5kg", "quantidade": 1, "valorTotal": 55, "alimentosKg": 5, "kgAlimentos": 5, "totalPedido": 55, "valor_total": 55, "alimentos_kg": 5, "kgPorUnidade": 5, "kg_alimentos": 5, "valorUnitario": 55, "kg_por_unidade": 5, "valor_unitario": 55, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-cesta-solidaria-5kg-1796809667736", "external_reference": "kit-alimento-cesta-solidaria-5kg-1796809667736", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-ad164fa1-1627-4c02-b5f9-41ef7f0e24b1	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-ad164fa1-1627-4c02-b5f9-41ef7f0e24b1	\N	\N	55.00	\N	f	\N	\N	\N
48c82ede-1f96-43ce-a337-53efac7a27a4	kit-alimento-alimento-essencial-2kg-1796809667448	\N	\N	aguardando_pagamento	kit-alimento	Kit Alimento Essencial 2kg	kit-alimentacao	\N	\N	\N	\N	1	22	0	22	22	retirada	\N	\N	\N	\N	\N	2026-12-09 09:47:47.695+00	2026-12-09 09:47:47.695+00	\N	\N	\N	\N	\N	0	\N	{"kg": 2, "kit": "alimento-essencial-2kg", "tipo": "kit-alimento", "admin": false, "kitId": "alimento-essencial-2kg", "teste": false, "valor": 22, "kit_id": "alimento-essencial-2kg", "origem": "checkout-kit-solidario", "titulo": "Kit Alimento Essencial 2kg", "kgRacao": 0, "kgTotal": 2, "produto": "alimento-essencial-2kg", "racaoKg": 0, "kgPorKit": 2, "kg_racao": 0, "kg_total": 2, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit alimento essencial 2kg", "produtoId": "alimento-essencial-2kg", "kg_por_kit": 2, "produto_id": "alimento-essencial-2kg", "quantidade": 1, "valorTotal": 22, "alimentosKg": 2, "kgAlimentos": 2, "totalPedido": 22, "valor_total": 22, "alimentos_kg": 2, "kgPorUnidade": 2, "kg_alimentos": 2, "valorUnitario": 22, "kg_por_unidade": 2, "valor_unitario": 22, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-alimento-essencial-2kg-1796809667448", "external_reference": "kit-alimento-alimento-essencial-2kg-1796809667448", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-df1b53d8-0777-42e7-b250-78271ee6b6e4	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-df1b53d8-0777-42e7-b250-78271ee6b6e4	\N	\N	22.00	\N	f	\N	\N	\N
66987133-ea19-42a2-a94c-a32dca9dd12f	kit-alimento-familia-protegida-10kg-1796809667974	\N	\N	aguardando_pagamento	kit-alimento	Kit Família Protegida 10kg	kit-alimentacao	\N	\N	\N	\N	1	120	0	120	120	retirada	\N	\N	\N	\N	\N	2026-12-09 09:47:48.093+00	2026-12-09 09:47:48.093+00	\N	\N	\N	\N	\N	0	\N	{"kg": 10, "kit": "familia-protegida-10kg", "tipo": "kit-alimento", "admin": false, "kitId": "familia-protegida-10kg", "teste": false, "valor": 120, "kit_id": "familia-protegida-10kg", "origem": "checkout-kit-solidario", "titulo": "Kit Família Protegida 10kg", "kgRacao": 0, "kgTotal": 10, "produto": "familia-protegida-10kg", "racaoKg": 0, "kgPorKit": 10, "kg_racao": 0, "kg_total": 10, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit família protegida 10kg", "produtoId": "familia-protegida-10kg", "kg_por_kit": 10, "produto_id": "familia-protegida-10kg", "quantidade": 1, "valorTotal": 120, "alimentosKg": 10, "kgAlimentos": 10, "totalPedido": 120, "valor_total": 120, "alimentos_kg": 10, "kgPorUnidade": 10, "kg_alimentos": 10, "valorUnitario": 120, "kg_por_unidade": 10, "valor_unitario": 120, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-familia-protegida-10kg-1796809667974", "external_reference": "kit-alimento-familia-protegida-10kg-1796809667974", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-b16d6697-5b39-4e99-abdc-bc0779eb8915	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-b16d6697-5b39-4e99-abdc-bc0779eb8915	\N	\N	120.00	\N	f	\N	\N	\N
8201d4f6-5d0d-444b-80f2-8e5bb8f77f87	kit-alimento-cesta-basica-14kg-1796809668409	\N	\N	aguardando_pagamento	kit-alimento	Kit Cesta Básica 14kg	kit-alimentacao	\N	\N	\N	\N	1	150	0	150	150	retirada	\N	\N	\N	\N	\N	2026-12-09 09:47:48.527+00	2026-12-09 09:47:48.527+00	\N	\N	\N	\N	\N	0	\N	{"kg": 14, "kit": "cesta-basica-14kg", "tipo": "kit-alimento", "admin": false, "kitId": "cesta-basica-14kg", "teste": false, "valor": 150, "kit_id": "cesta-basica-14kg", "origem": "checkout-kit-solidario", "titulo": "Kit Cesta Básica 14kg", "kgRacao": 0, "kgTotal": 14, "produto": "cesta-basica-14kg", "racaoKg": 0, "kgPorKit": 14, "kg_racao": 0, "kg_total": 14, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit cesta básica 14kg", "produtoId": "cesta-basica-14kg", "kg_por_kit": 14, "produto_id": "cesta-basica-14kg", "quantidade": 1, "valorTotal": 150, "alimentosKg": 14, "kgAlimentos": 14, "totalPedido": 150, "valor_total": 150, "alimentos_kg": 14, "kgPorUnidade": 14, "kg_alimentos": 14, "valorUnitario": 150, "kg_por_unidade": 14, "valor_unitario": 150, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-cesta-basica-14kg-1796809668409", "external_reference": "kit-alimento-cesta-basica-14kg-1796809668409", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-b46c7d33-1315-498f-bdb2-74b685c60036	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-b46c7d33-1315-498f-bdb2-74b685c60036	\N	\N	150.00	\N	f	\N	\N	\N
8db6ca1e-5f55-4552-832c-2af01fa1ca72	racao-racao-solidaria-1kg-1796809669805	\N	\N	aguardando_pagamento	kit_racao	Kit Ração Solidária 1kg	racao	\N	\N	\N	\N	1	20	0	20	20	retirada	\N	\N	\N	\N	\N	2026-12-09 09:47:49.919+00	2026-12-09 09:47:49.919+00	\N	\N	\N	\N	\N	0	\N	{"kit": "racao-solidaria-1kg", "tipo": "kit_racao", "kitId": "racao-solidaria-1kg", "valor": 20, "kit_id": "racao-solidaria-1kg", "origem": "checkout-kit-solidario", "titulo": "Kit Ração Solidária 1kg", "kgRacao": 1, "kgTotal": 1, "produto": "racao-solidaria-1kg", "racaoKg": 1, "kg_racao": 1, "kg_total": 1, "racao_kg": 1, "categoria": "racao", "descricao": "Ajuda na compra de ração para cães e gatos em situação de abandono.", "produtoId": "racao-solidaria-1kg", "produto_id": "racao-solidaria-1kg", "quantidade": 1, "valorTotal": 20, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 20, "valor_total": 20, "alimentos_kg": 0, "kgPorUnidade": 1, "kg_alimentos": 0, "valorUnitario": 20, "kg_por_unidade": 1, "valor_unitario": 20, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-racao-solidaria-1kg-1796809669805", "external_reference": "racao-racao-solidaria-1kg-1796809669805", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-0182cd9f-05a9-4986-a6ab-38b24127fd4a	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-0182cd9f-05a9-4986-a6ab-38b24127fd4a	\N	\N	20.00	\N	f	\N	\N	\N
e7cfdc96-2d72-474b-8359-0ef0e6cc3c90	racao-patinhas-felizes-5kg-1796809670547	\N	\N	aguardando_pagamento	kit_racao	Kit Patinhas Felizes 5kg	racao	\N	\N	\N	\N	1	75	0	75	75	retirada	\N	\N	\N	\N	\N	2026-12-09 09:47:50.814+00	2026-12-09 09:47:50.814+00	\N	\N	\N	\N	\N	0	\N	{"kit": "patinhas-felizes-5kg", "tipo": "kit_racao", "kitId": "patinhas-felizes-5kg", "valor": 75, "kit_id": "patinhas-felizes-5kg", "origem": "checkout-kit-solidario", "titulo": "Kit Patinhas Felizes 5kg", "kgRacao": 5, "kgTotal": 5, "produto": "patinhas-felizes-5kg", "racaoKg": 5, "kg_racao": 5, "kg_total": 5, "racao_kg": 5, "categoria": "racao", "descricao": "Contribuição para compra, transporte e entrega de ração.", "produtoId": "patinhas-felizes-5kg", "produto_id": "patinhas-felizes-5kg", "quantidade": 1, "valorTotal": 75, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 75, "valor_total": 75, "alimentos_kg": 0, "kgPorUnidade": 5, "kg_alimentos": 0, "valorUnitario": 75, "kg_por_unidade": 5, "valor_unitario": 75, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-patinhas-felizes-5kg-1796809670547", "external_reference": "racao-patinhas-felizes-5kg-1796809670547", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-63fe26c9-cf6f-4898-bf97-02755d2003ae	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-63fe26c9-cf6f-4898-bf97-02755d2003ae	\N	\N	75.00	\N	f	\N	\N	\N
8a26e674-298b-48b2-88e3-7738e309ea7c	racao-protetor-animal-10kg-1796809670134	\N	\N	aguardando_pagamento	kit_racao	Kit Protetor Animal 10kg	racao	\N	\N	\N	\N	1	150	0	150	150	retirada	\N	\N	\N	\N	\N	2026-12-09 09:47:50.249+00	2026-12-09 09:47:50.249+00	\N	\N	\N	\N	\N	0	\N	{"kit": "protetor-animal-10kg", "tipo": "kit_racao", "kitId": "protetor-animal-10kg", "valor": 150, "kit_id": "protetor-animal-10kg", "origem": "checkout-kit-solidario", "titulo": "Kit Protetor Animal 10kg", "kgRacao": 10, "kgTotal": 10, "produto": "protetor-animal-10kg", "racaoKg": 10, "kg_racao": 10, "kg_total": 10, "racao_kg": 10, "categoria": "racao", "descricao": "Apoio maior para protetores e ações de cuidado animal.", "produtoId": "protetor-animal-10kg", "produto_id": "protetor-animal-10kg", "quantidade": 1, "valorTotal": 150, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 150, "valor_total": 150, "alimentos_kg": 0, "kgPorUnidade": 10, "kg_alimentos": 0, "valorUnitario": 150, "kg_por_unidade": 10, "valor_unitario": 150, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-protetor-animal-10kg-1796809670134", "external_reference": "racao-protetor-animal-10kg-1796809670134", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-5b243478-eed5-400e-8379-b1a4f9a121e3	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-5b243478-eed5-400e-8379-b1a4f9a121e3	\N	\N	150.00	\N	f	\N	\N	\N
8c3c89a4-2fc9-489b-84c7-817b377b4ba8	racao-ong-20kg-1796809670514	\N	\N	aguardando_pagamento	kit_racao	Kit ONG 20kg	racao	\N	\N	\N	\N	1	285	0	285	285	retirada	\N	\N	\N	\N	\N	2026-12-09 09:47:50.625+00	2026-12-09 09:47:50.625+00	\N	\N	\N	\N	\N	0	\N	{"kit": "ong-20kg", "tipo": "kit_racao", "kitId": "ong-20kg", "valor": 285, "kit_id": "ong-20kg", "origem": "checkout-kit-solidario", "titulo": "Kit ONG 20kg", "kgRacao": 20, "kgTotal": 20, "produto": "ong-20kg", "racaoKg": 20, "kg_racao": 20, "kg_total": 20, "racao_kg": 20, "categoria": "racao", "descricao": "Apoio maior para protetores e ações de cuidado animal.", "produtoId": "ong-20kg", "produto_id": "ong-20kg", "quantidade": 1, "valorTotal": 285, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 285, "valor_total": 285, "alimentos_kg": 0, "kgPorUnidade": 20, "kg_alimentos": 0, "valorUnitario": 285, "kg_por_unidade": 20, "valor_unitario": 285, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-ong-20kg-1796809670514", "external_reference": "racao-ong-20kg-1796809670514", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-abddaa43-d342-4a15-8d4f-78a73230c277	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-abddaa43-d342-4a15-8d4f-78a73230c277	\N	\N	285.00	\N	f	\N	\N	\N
de3bda74-2675-4559-922a-a39f010a2b9e	kit-alimento-cesta-solidaria-5kg-1796812721967	\N	\N	aguardando_pagamento	kit-alimento	Kit Cesta Solidária 5kg	kit-alimentacao	\N	\N	\N	\N	1	55	0	55	55	retirada	\N	\N	\N	\N	\N	2026-12-09 10:38:42.184+00	2026-12-09 10:38:42.184+00	\N	\N	\N	\N	\N	0	\N	{"kg": 5, "kit": "cesta-solidaria-5kg", "tipo": "kit-alimento", "admin": false, "kitId": "cesta-solidaria-5kg", "teste": false, "valor": 55, "kit_id": "cesta-solidaria-5kg", "origem": "checkout-kit-solidario", "titulo": "Kit Cesta Solidária 5kg", "kgRacao": 0, "kgTotal": 5, "produto": "cesta-solidaria-5kg", "racaoKg": 0, "kgPorKit": 5, "kg_racao": 0, "kg_total": 5, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit cesta solidária 5kg", "produtoId": "cesta-solidaria-5kg", "kg_por_kit": 5, "produto_id": "cesta-solidaria-5kg", "quantidade": 1, "valorTotal": 55, "alimentosKg": 5, "kgAlimentos": 5, "totalPedido": 55, "valor_total": 55, "alimentos_kg": 5, "kgPorUnidade": 5, "kg_alimentos": 5, "valorUnitario": 55, "kg_por_unidade": 5, "valor_unitario": 55, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-cesta-solidaria-5kg-1796812721967", "external_reference": "kit-alimento-cesta-solidaria-5kg-1796812721967", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-cf08ca27-6674-4c75-9b83-6d9e036baf4d	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-cf08ca27-6674-4c75-9b83-6d9e036baf4d	\N	\N	55.00	\N	f	\N	\N	\N
e3c46e56-971a-4468-9235-92746fad4896	kit-alimento-alimento-essencial-2kg-1796812721531	\N	\N	aguardando_pagamento	kit-alimento	Kit Alimento Essencial 2kg	kit-alimentacao	\N	\N	\N	\N	1	22	0	22	22	retirada	\N	\N	\N	\N	\N	2026-12-09 10:38:41.783+00	2026-12-09 10:38:41.783+00	\N	\N	\N	\N	\N	0	\N	{"kg": 2, "kit": "alimento-essencial-2kg", "tipo": "kit-alimento", "admin": false, "kitId": "alimento-essencial-2kg", "teste": false, "valor": 22, "kit_id": "alimento-essencial-2kg", "origem": "checkout-kit-solidario", "titulo": "Kit Alimento Essencial 2kg", "kgRacao": 0, "kgTotal": 2, "produto": "alimento-essencial-2kg", "racaoKg": 0, "kgPorKit": 2, "kg_racao": 0, "kg_total": 2, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit alimento essencial 2kg", "produtoId": "alimento-essencial-2kg", "kg_por_kit": 2, "produto_id": "alimento-essencial-2kg", "quantidade": 1, "valorTotal": 22, "alimentosKg": 2, "kgAlimentos": 2, "totalPedido": 22, "valor_total": 22, "alimentos_kg": 2, "kgPorUnidade": 2, "kg_alimentos": 2, "valorUnitario": 22, "kg_por_unidade": 2, "valor_unitario": 22, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-alimento-essencial-2kg-1796812721531", "external_reference": "kit-alimento-alimento-essencial-2kg-1796812721531", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-baf5eac3-bb9d-446d-8532-32830a64db16	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-baf5eac3-bb9d-446d-8532-32830a64db16	\N	\N	22.00	\N	f	\N	\N	\N
ec65fea6-5ec1-4ae5-8f8a-818cc3bfec16	kit-alimento-familia-protegida-10kg-1796812722455	\N	\N	aguardando_pagamento	kit-alimento	Kit Família Protegida 10kg	kit-alimentacao	\N	\N	\N	\N	1	120	0	120	120	retirada	\N	\N	\N	\N	\N	2026-12-09 10:38:42.568+00	2026-12-09 10:38:42.568+00	\N	\N	\N	\N	\N	0	\N	{"kg": 10, "kit": "familia-protegida-10kg", "tipo": "kit-alimento", "admin": false, "kitId": "familia-protegida-10kg", "teste": false, "valor": 120, "kit_id": "familia-protegida-10kg", "origem": "checkout-kit-solidario", "titulo": "Kit Família Protegida 10kg", "kgRacao": 0, "kgTotal": 10, "produto": "familia-protegida-10kg", "racaoKg": 0, "kgPorKit": 10, "kg_racao": 0, "kg_total": 10, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit família protegida 10kg", "produtoId": "familia-protegida-10kg", "kg_por_kit": 10, "produto_id": "familia-protegida-10kg", "quantidade": 1, "valorTotal": 120, "alimentosKg": 10, "kgAlimentos": 10, "totalPedido": 120, "valor_total": 120, "alimentos_kg": 10, "kgPorUnidade": 10, "kg_alimentos": 10, "valorUnitario": 120, "kg_por_unidade": 10, "valor_unitario": 120, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-familia-protegida-10kg-1796812722455", "external_reference": "kit-alimento-familia-protegida-10kg-1796812722455", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-3bb7f4e3-5920-43ea-8693-5039e42dd04c	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-3bb7f4e3-5920-43ea-8693-5039e42dd04c	\N	\N	120.00	\N	f	\N	\N	\N
da537336-9b9e-471f-b5a6-19a1e123988c	kit-alimento-cesta-basica-14kg-1796812722952	\N	\N	aguardando_pagamento	kit-alimento	Kit Cesta Básica 14kg	kit-alimentacao	\N	\N	\N	\N	1	150	0	150	150	retirada	\N	\N	\N	\N	\N	2026-12-09 10:38:43.057+00	2026-12-09 10:38:43.057+00	\N	\N	\N	\N	\N	0	\N	{"kg": 14, "kit": "cesta-basica-14kg", "tipo": "kit-alimento", "admin": false, "kitId": "cesta-basica-14kg", "teste": false, "valor": 150, "kit_id": "cesta-basica-14kg", "origem": "checkout-kit-solidario", "titulo": "Kit Cesta Básica 14kg", "kgRacao": 0, "kgTotal": 14, "produto": "cesta-basica-14kg", "racaoKg": 0, "kgPorKit": 14, "kg_racao": 0, "kg_total": 14, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit cesta básica 14kg", "produtoId": "cesta-basica-14kg", "kg_por_kit": 14, "produto_id": "cesta-basica-14kg", "quantidade": 1, "valorTotal": 150, "alimentosKg": 14, "kgAlimentos": 14, "totalPedido": 150, "valor_total": 150, "alimentos_kg": 14, "kgPorUnidade": 14, "kg_alimentos": 14, "valorUnitario": 150, "kg_por_unidade": 14, "valor_unitario": 150, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-cesta-basica-14kg-1796812722952", "external_reference": "kit-alimento-cesta-basica-14kg-1796812722952", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-598f3492-2a2c-4790-ae7d-e57e6c0e3377	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-598f3492-2a2c-4790-ae7d-e57e6c0e3377	\N	\N	150.00	\N	f	\N	\N	\N
7b4892b0-2bec-4c01-aae6-9de8ed8a5fc6	racao-racao-solidaria-1kg-1796812724476	\N	\N	aguardando_pagamento	kit_racao	Kit Ração Solidária 1kg	racao	\N	\N	\N	\N	1	20	0	20	20	retirada	\N	\N	\N	\N	\N	2026-12-09 10:38:44.582+00	2026-12-09 10:38:44.582+00	\N	\N	\N	\N	\N	0	\N	{"kit": "racao-solidaria-1kg", "tipo": "kit_racao", "kitId": "racao-solidaria-1kg", "valor": 20, "kit_id": "racao-solidaria-1kg", "origem": "checkout-kit-solidario", "titulo": "Kit Ração Solidária 1kg", "kgRacao": 1, "kgTotal": 1, "produto": "racao-solidaria-1kg", "racaoKg": 1, "kg_racao": 1, "kg_total": 1, "racao_kg": 1, "categoria": "racao", "descricao": "Ajuda na compra de ração para cães e gatos em situação de abandono.", "produtoId": "racao-solidaria-1kg", "produto_id": "racao-solidaria-1kg", "quantidade": 1, "valorTotal": 20, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 20, "valor_total": 20, "alimentos_kg": 0, "kgPorUnidade": 1, "kg_alimentos": 0, "valorUnitario": 20, "kg_por_unidade": 1, "valor_unitario": 20, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-racao-solidaria-1kg-1796812724476", "external_reference": "racao-racao-solidaria-1kg-1796812724476", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-5a649039-7d67-4c9b-a31e-c0c6d2501f5f	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-5a649039-7d67-4c9b-a31e-c0c6d2501f5f	\N	\N	20.00	\N	f	\N	\N	\N
8fba29af-7d62-4f99-8bbb-ae85ba3d6bfb	racao-ong-20kg-1796812724944	\N	\N	aguardando_pagamento	kit_racao	Kit ONG 20kg	racao	\N	\N	\N	\N	1	285	0	285	285	retirada	\N	\N	\N	\N	\N	2026-12-09 10:38:45.059+00	2026-12-09 10:38:45.059+00	\N	\N	\N	\N	\N	0	\N	{"kit": "ong-20kg", "tipo": "kit_racao", "kitId": "ong-20kg", "valor": 285, "kit_id": "ong-20kg", "origem": "checkout-kit-solidario", "titulo": "Kit ONG 20kg", "kgRacao": 20, "kgTotal": 20, "produto": "ong-20kg", "racaoKg": 20, "kg_racao": 20, "kg_total": 20, "racao_kg": 20, "categoria": "racao", "descricao": "Apoio maior para protetores e ações de cuidado animal.", "produtoId": "ong-20kg", "produto_id": "ong-20kg", "quantidade": 1, "valorTotal": 285, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 285, "valor_total": 285, "alimentos_kg": 0, "kgPorUnidade": 20, "kg_alimentos": 0, "valorUnitario": 285, "kg_por_unidade": 20, "valor_unitario": 285, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-ong-20kg-1796812724944", "external_reference": "racao-ong-20kg-1796812724944", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-55b47f85-65ec-450e-8d64-0e2c4a836e77	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-55b47f85-65ec-450e-8d64-0e2c4a836e77	\N	\N	285.00	\N	f	\N	\N	\N
3d0b237d-c718-4c09-b321-21f48d78af9d	racao-protetor-animal-10kg-1796812724739	\N	\N	aguardando_pagamento	kit_racao	Kit Protetor Animal 10kg	racao	\N	\N	\N	\N	1	150	0	150	150	retirada	\N	\N	\N	\N	\N	2026-12-09 10:38:44.852+00	2026-12-09 10:38:44.852+00	\N	\N	\N	\N	\N	0	\N	{"kit": "protetor-animal-10kg", "tipo": "kit_racao", "kitId": "protetor-animal-10kg", "valor": 150, "kit_id": "protetor-animal-10kg", "origem": "checkout-kit-solidario", "titulo": "Kit Protetor Animal 10kg", "kgRacao": 10, "kgTotal": 10, "produto": "protetor-animal-10kg", "racaoKg": 10, "kg_racao": 10, "kg_total": 10, "racao_kg": 10, "categoria": "racao", "descricao": "Apoio maior para protetores e ações de cuidado animal.", "produtoId": "protetor-animal-10kg", "produto_id": "protetor-animal-10kg", "quantidade": 1, "valorTotal": 150, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 150, "valor_total": 150, "alimentos_kg": 0, "kgPorUnidade": 10, "kg_alimentos": 0, "valorUnitario": 150, "kg_por_unidade": 10, "valor_unitario": 150, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-protetor-animal-10kg-1796812724739", "external_reference": "racao-protetor-animal-10kg-1796812724739", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-d88229c1-24a3-4776-80a3-f882757897e1	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-d88229c1-24a3-4776-80a3-f882757897e1	\N	\N	150.00	\N	f	\N	\N	\N
06f5696a-fa4f-4f38-a978-b0c37b1fc9e4	racao-patinhas-felizes-5kg-1796812725287	\N	\N	aguardando_pagamento	kit_racao	Kit Patinhas Felizes 5kg	racao	\N	\N	\N	\N	1	75	0	75	75	retirada	\N	\N	\N	\N	\N	2026-12-09 10:38:45.487+00	2026-12-09 10:38:45.487+00	\N	\N	\N	\N	\N	0	\N	{"kit": "patinhas-felizes-5kg", "tipo": "kit_racao", "kitId": "patinhas-felizes-5kg", "valor": 75, "kit_id": "patinhas-felizes-5kg", "origem": "checkout-kit-solidario", "titulo": "Kit Patinhas Felizes 5kg", "kgRacao": 5, "kgTotal": 5, "produto": "patinhas-felizes-5kg", "racaoKg": 5, "kg_racao": 5, "kg_total": 5, "racao_kg": 5, "categoria": "racao", "descricao": "Contribuição para compra, transporte e entrega de ração.", "produtoId": "patinhas-felizes-5kg", "produto_id": "patinhas-felizes-5kg", "quantidade": 1, "valorTotal": 75, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 75, "valor_total": 75, "alimentos_kg": 0, "kgPorUnidade": 5, "kg_alimentos": 0, "valorUnitario": 75, "kg_por_unidade": 5, "valor_unitario": 75, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-patinhas-felizes-5kg-1796812725287", "external_reference": "racao-patinhas-felizes-5kg-1796812725287", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-422046b4-2957-4a5b-83c0-23adbf2e9e4d	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-422046b4-2957-4a5b-83c0-23adbf2e9e4d	\N	\N	75.00	\N	f	\N	\N	\N
479a4b46-fdae-44aa-873a-f069a3ceb91a	kit-alimento-alimento-essencial-2kg-1797071884084	\N	\N	aguardando_pagamento	kit-alimento	Kit Alimento Essencial 2kg	kit-alimentacao	\N	\N	\N	\N	1	22	0	22	22	retirada	\N	\N	\N	\N	\N	2026-12-12 10:38:04.364+00	2026-12-12 10:38:04.364+00	\N	\N	\N	\N	\N	0	\N	{"kg": 2, "kit": "alimento-essencial-2kg", "tipo": "kit-alimento", "admin": false, "kitId": "alimento-essencial-2kg", "teste": false, "valor": 22, "kit_id": "alimento-essencial-2kg", "origem": "checkout-kit-solidario", "titulo": "Kit Alimento Essencial 2kg", "kgRacao": 0, "kgTotal": 2, "produto": "alimento-essencial-2kg", "racaoKg": 0, "kgPorKit": 2, "kg_racao": 0, "kg_total": 2, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit alimento essencial 2kg", "produtoId": "alimento-essencial-2kg", "kg_por_kit": 2, "produto_id": "alimento-essencial-2kg", "quantidade": 1, "valorTotal": 22, "alimentosKg": 2, "kgAlimentos": 2, "totalPedido": 22, "valor_total": 22, "alimentos_kg": 2, "kgPorUnidade": 2, "kg_alimentos": 2, "valorUnitario": 22, "kg_por_unidade": 2, "valor_unitario": 22, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-alimento-essencial-2kg-1797071884084", "external_reference": "kit-alimento-alimento-essencial-2kg-1797071884084", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-de065c45-b02c-4d2b-aac7-af622a622f76	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-de065c45-b02c-4d2b-aac7-af622a622f76	\N	\N	22.00	\N	f	\N	\N	\N
b1c18817-c28a-4535-95a6-5d80e559000b	racao-ong-20kg-1797084704166	\N	\N	aguardando_pagamento	kit_racao	Kit ONG 20kg	racao	\N	\N	\N	\N	1	285	0	285	285	retirada	\N	\N	\N	\N	\N	2026-12-12 14:11:44.435+00	2026-12-12 14:11:44.435+00	\N	\N	\N	\N	\N	0	\N	{"kit": "ong-20kg", "tipo": "kit_racao", "kitId": "ong-20kg", "valor": 285, "kit_id": "ong-20kg", "origem": "checkout-kit-solidario", "titulo": "Kit ONG 20kg", "kgRacao": 20, "kgTotal": 20, "produto": "ong-20kg", "racaoKg": 20, "kg_racao": 20, "kg_total": 20, "racao_kg": 20, "categoria": "racao", "descricao": "Apoio maior para protetores e ações de cuidado animal.", "produtoId": "ong-20kg", "produto_id": "ong-20kg", "quantidade": 1, "valorTotal": 285, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 285, "valor_total": 285, "alimentos_kg": 0, "kgPorUnidade": 20, "kg_alimentos": 0, "valorUnitario": 285, "kg_por_unidade": 20, "valor_unitario": 285, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-ong-20kg-1797084704166", "external_reference": "racao-ong-20kg-1797084704166", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-e453ef60-252b-41d5-9eac-61490e7030a4	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-e453ef60-252b-41d5-9eac-61490e7030a4	\N	\N	285.00	\N	f	\N	\N	\N
6b8dee2f-6cb8-4c45-8369-2f0e33796fa5	kit-alimento-familia-protegida-10kg-1797147401213	\N	\N	aguardando_pagamento	kit-alimento	Kit Família Protegida 10kg	kit-alimentacao	\N	\N	\N	\N	1	120	0	120	120	retirada	\N	\N	\N	\N	\N	2026-12-13 07:36:41.501+00	2026-12-13 07:36:41.501+00	\N	\N	\N	\N	\N	0	\N	{"kg": 10, "kit": "familia-protegida-10kg", "tipo": "kit-alimento", "admin": false, "kitId": "familia-protegida-10kg", "teste": false, "valor": 120, "kit_id": "familia-protegida-10kg", "origem": "checkout-kit-solidario", "titulo": "Kit Família Protegida 10kg", "kgRacao": 0, "kgTotal": 10, "produto": "familia-protegida-10kg", "racaoKg": 0, "kgPorKit": 10, "kg_racao": 0, "kg_total": 10, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit família protegida 10kg", "produtoId": "familia-protegida-10kg", "kg_por_kit": 10, "produto_id": "familia-protegida-10kg", "quantidade": 1, "valorTotal": 120, "alimentosKg": 10, "kgAlimentos": 10, "totalPedido": 120, "valor_total": 120, "alimentos_kg": 10, "kgPorUnidade": 10, "kg_alimentos": 10, "valorUnitario": 120, "kg_por_unidade": 10, "valor_unitario": 120, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-familia-protegida-10kg-1797147401213", "external_reference": "kit-alimento-familia-protegida-10kg-1797147401213", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-cef9adb3-9956-4bd3-8f4b-c58a29fff297	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-cef9adb3-9956-4bd3-8f4b-c58a29fff297	\N	\N	120.00	\N	f	\N	\N	\N
33efc6e8-3ddc-4000-8eb7-598a89e4e52b	kit-alimento-cesta-solidaria-5kg-1797174211879	\N	\N	aguardando_pagamento	kit-alimento	Kit Cesta Solidária 5kg	kit-alimentacao	\N	\N	\N	\N	1	55	0	55	55	retirada	\N	\N	\N	\N	\N	2026-12-13 15:03:32.009+00	2026-12-13 15:03:32.009+00	\N	\N	\N	\N	\N	0	\N	{"kg": 5, "kit": "cesta-solidaria-5kg", "tipo": "kit-alimento", "admin": false, "kitId": "cesta-solidaria-5kg", "teste": false, "valor": 55, "kit_id": "cesta-solidaria-5kg", "origem": "checkout-kit-solidario", "titulo": "Kit Cesta Solidária 5kg", "kgRacao": 0, "kgTotal": 5, "produto": "cesta-solidaria-5kg", "racaoKg": 0, "kgPorKit": 5, "kg_racao": 0, "kg_total": 5, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit cesta solidária 5kg", "produtoId": "cesta-solidaria-5kg", "kg_por_kit": 5, "produto_id": "cesta-solidaria-5kg", "quantidade": 1, "valorTotal": 55, "alimentosKg": 5, "kgAlimentos": 5, "totalPedido": 55, "valor_total": 55, "alimentos_kg": 5, "kgPorUnidade": 5, "kg_alimentos": 5, "valorUnitario": 55, "kg_por_unidade": 5, "valor_unitario": 55, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-cesta-solidaria-5kg-1797174211879", "external_reference": "kit-alimento-cesta-solidaria-5kg-1797174211879", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-50fdae6e-cf74-45c7-960d-ca331444ac75	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-50fdae6e-cf74-45c7-960d-ca331444ac75	\N	\N	55.00	\N	f	\N	\N	\N
d1842fb9-0181-4760-a545-7289f730b540	racao-protetor-animal-10kg-1797174213969	\N	\N	aguardando_pagamento	kit_racao	Kit Protetor Animal 10kg	racao	\N	\N	\N	\N	1	150	0	150	150	retirada	\N	\N	\N	\N	\N	2026-12-13 15:03:34.078+00	2026-12-13 15:03:34.078+00	\N	\N	\N	\N	\N	0	\N	{"kit": "protetor-animal-10kg", "tipo": "kit_racao", "kitId": "protetor-animal-10kg", "valor": 150, "kit_id": "protetor-animal-10kg", "origem": "checkout-kit-solidario", "titulo": "Kit Protetor Animal 10kg", "kgRacao": 10, "kgTotal": 10, "produto": "protetor-animal-10kg", "racaoKg": 10, "kg_racao": 10, "kg_total": 10, "racao_kg": 10, "categoria": "racao", "descricao": "Apoio maior para protetores e ações de cuidado animal.", "produtoId": "protetor-animal-10kg", "produto_id": "protetor-animal-10kg", "quantidade": 1, "valorTotal": 150, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 150, "valor_total": 150, "alimentos_kg": 0, "kgPorUnidade": 10, "kg_alimentos": 0, "valorUnitario": 150, "kg_por_unidade": 10, "valor_unitario": 150, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-protetor-animal-10kg-1797174213969", "external_reference": "racao-protetor-animal-10kg-1797174213969", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-1585ba35-ceba-4696-b712-0754d62a86e1	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-1585ba35-ceba-4696-b712-0754d62a86e1	\N	\N	150.00	\N	f	\N	\N	\N
bbfd9555-05c0-40d4-aec5-2d918371a101	racao-patinhas-felizes-5kg-1797174214487	\N	\N	aguardando_pagamento	kit_racao	Kit Patinhas Felizes 5kg	racao	\N	\N	\N	\N	1	75	0	75	75	retirada	\N	\N	\N	\N	\N	2026-12-13 15:03:34.685+00	2026-12-13 15:03:34.685+00	\N	\N	\N	\N	\N	0	\N	{"kit": "patinhas-felizes-5kg", "tipo": "kit_racao", "kitId": "patinhas-felizes-5kg", "valor": 75, "kit_id": "patinhas-felizes-5kg", "origem": "checkout-kit-solidario", "titulo": "Kit Patinhas Felizes 5kg", "kgRacao": 5, "kgTotal": 5, "produto": "patinhas-felizes-5kg", "racaoKg": 5, "kg_racao": 5, "kg_total": 5, "racao_kg": 5, "categoria": "racao", "descricao": "Contribuição para compra, transporte e entrega de ração.", "produtoId": "patinhas-felizes-5kg", "produto_id": "patinhas-felizes-5kg", "quantidade": 1, "valorTotal": 75, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 75, "valor_total": 75, "alimentos_kg": 0, "kgPorUnidade": 5, "kg_alimentos": 0, "valorUnitario": 75, "kg_por_unidade": 5, "valor_unitario": 75, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-patinhas-felizes-5kg-1797174214487", "external_reference": "racao-patinhas-felizes-5kg-1797174214487", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-d92407b9-108c-4ed6-b950-cf3e1ec5c2b9	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-d92407b9-108c-4ed6-b950-cf3e1ec5c2b9	\N	\N	75.00	\N	f	\N	\N	\N
0cba0d56-ede2-447a-b86d-91a48a1a2c88	kit-alimento-familia-protegida-10kg-1797174212345	\N	\N	aguardando_pagamento	kit-alimento	Kit Família Protegida 10kg	kit-alimentacao	\N	\N	\N	\N	1	120	0	120	120	retirada	\N	\N	\N	\N	\N	2026-12-13 15:03:32.475+00	2026-12-13 15:03:32.475+00	\N	\N	\N	\N	\N	0	\N	{"kg": 10, "kit": "familia-protegida-10kg", "tipo": "kit-alimento", "admin": false, "kitId": "familia-protegida-10kg", "teste": false, "valor": 120, "kit_id": "familia-protegida-10kg", "origem": "checkout-kit-solidario", "titulo": "Kit Família Protegida 10kg", "kgRacao": 0, "kgTotal": 10, "produto": "familia-protegida-10kg", "racaoKg": 0, "kgPorKit": 10, "kg_racao": 0, "kg_total": 10, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit família protegida 10kg", "produtoId": "familia-protegida-10kg", "kg_por_kit": 10, "produto_id": "familia-protegida-10kg", "quantidade": 1, "valorTotal": 120, "alimentosKg": 10, "kgAlimentos": 10, "totalPedido": 120, "valor_total": 120, "alimentos_kg": 10, "kgPorUnidade": 10, "kg_alimentos": 10, "valorUnitario": 120, "kg_por_unidade": 10, "valor_unitario": 120, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-familia-protegida-10kg-1797174212345", "external_reference": "kit-alimento-familia-protegida-10kg-1797174212345", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-c77b08a7-8ec1-458e-8a79-57000c787df4	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-c77b08a7-8ec1-458e-8a79-57000c787df4	\N	\N	120.00	\N	f	\N	\N	\N
1895e4bc-1145-4609-9094-bdd1ea002114	kit-alimento-cesta-basica-14kg-1797174212629	\N	\N	aguardando_pagamento	kit-alimento	Kit Cesta Básica 14kg	kit-alimentacao	\N	\N	\N	\N	1	150	0	150	150	retirada	\N	\N	\N	\N	\N	2026-12-13 15:03:32.748+00	2026-12-13 15:03:32.748+00	\N	\N	\N	\N	\N	0	\N	{"kg": 14, "kit": "cesta-basica-14kg", "tipo": "kit-alimento", "admin": false, "kitId": "cesta-basica-14kg", "teste": false, "valor": 150, "kit_id": "cesta-basica-14kg", "origem": "checkout-kit-solidario", "titulo": "Kit Cesta Básica 14kg", "kgRacao": 0, "kgTotal": 14, "produto": "cesta-basica-14kg", "racaoKg": 0, "kgPorKit": 14, "kg_racao": 0, "kg_total": 14, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit cesta básica 14kg", "produtoId": "cesta-basica-14kg", "kg_por_kit": 14, "produto_id": "cesta-basica-14kg", "quantidade": 1, "valorTotal": 150, "alimentosKg": 14, "kgAlimentos": 14, "totalPedido": 150, "valor_total": 150, "alimentos_kg": 14, "kgPorUnidade": 14, "kg_alimentos": 14, "valorUnitario": 150, "kg_por_unidade": 14, "valor_unitario": 150, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-cesta-basica-14kg-1797174212629", "external_reference": "kit-alimento-cesta-basica-14kg-1797174212629", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-dcfbf849-d234-4f13-a22f-9c322d9c9027	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-dcfbf849-d234-4f13-a22f-9c322d9c9027	\N	\N	150.00	\N	f	\N	\N	\N
ebb61a84-3a1e-4b2c-a128-c28e3e630ea2	racao-ong-20kg-1797174214537	\N	\N	aguardando_pagamento	kit_racao	Kit ONG 20kg	racao	\N	\N	\N	\N	1	285	0	285	285	retirada	\N	\N	\N	\N	\N	2026-12-13 15:03:34.66+00	2026-12-13 15:03:34.66+00	\N	\N	\N	\N	\N	0	\N	{"kit": "ong-20kg", "tipo": "kit_racao", "kitId": "ong-20kg", "valor": 285, "kit_id": "ong-20kg", "origem": "checkout-kit-solidario", "titulo": "Kit ONG 20kg", "kgRacao": 20, "kgTotal": 20, "produto": "ong-20kg", "racaoKg": 20, "kg_racao": 20, "kg_total": 20, "racao_kg": 20, "categoria": "racao", "descricao": "Apoio maior para protetores e ações de cuidado animal.", "produtoId": "ong-20kg", "produto_id": "ong-20kg", "quantidade": 1, "valorTotal": 285, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 285, "valor_total": 285, "alimentos_kg": 0, "kgPorUnidade": 20, "kg_alimentos": 0, "valorUnitario": 285, "kg_por_unidade": 20, "valor_unitario": 285, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-ong-20kg-1797174214537", "external_reference": "racao-ong-20kg-1797174214537", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-d07d13e9-6521-4b2a-a9f3-0a044e3c93a7	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-d07d13e9-6521-4b2a-a9f3-0a044e3c93a7	\N	\N	285.00	\N	f	\N	\N	\N
babc1dff-06a9-4ab8-b983-3789f960b4bc	kit-alimento-alimento-essencial-2kg-1797174211566	\N	\N	aguardando_pagamento	kit-alimento	Kit Alimento Essencial 2kg	kit-alimentacao	\N	\N	\N	\N	1	22	0	22	22	retirada	\N	\N	\N	\N	\N	2026-12-13 15:03:31.837+00	2026-12-13 15:03:31.837+00	\N	\N	\N	\N	\N	0	\N	{"kg": 2, "kit": "alimento-essencial-2kg", "tipo": "kit-alimento", "admin": false, "kitId": "alimento-essencial-2kg", "teste": false, "valor": 22, "kit_id": "alimento-essencial-2kg", "origem": "checkout-kit-solidario", "titulo": "Kit Alimento Essencial 2kg", "kgRacao": 0, "kgTotal": 2, "produto": "alimento-essencial-2kg", "racaoKg": 0, "kgPorKit": 2, "kg_racao": 0, "kg_total": 2, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit alimento essencial 2kg", "produtoId": "alimento-essencial-2kg", "kg_por_kit": 2, "produto_id": "alimento-essencial-2kg", "quantidade": 1, "valorTotal": 22, "alimentosKg": 2, "kgAlimentos": 2, "totalPedido": 22, "valor_total": 22, "alimentos_kg": 2, "kgPorUnidade": 2, "kg_alimentos": 2, "valorUnitario": 22, "kg_por_unidade": 2, "valor_unitario": 22, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-alimento-essencial-2kg-1797174211566", "external_reference": "kit-alimento-alimento-essencial-2kg-1797174211566", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-b664b2e0-2848-4674-891d-abe3476e98ec	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-b664b2e0-2848-4674-891d-abe3476e98ec	\N	\N	22.00	\N	f	\N	\N	\N
42e6e0eb-1889-402a-ac50-3c36dab06b39	racao-racao-solidaria-1kg-1797174213770	\N	\N	aguardando_pagamento	kit_racao	Kit Ração Solidária 1kg	racao	\N	\N	\N	\N	1	20	0	20	20	retirada	\N	\N	\N	\N	\N	2026-12-13 15:03:33.903+00	2026-12-13 15:03:33.903+00	\N	\N	\N	\N	\N	0	\N	{"kit": "racao-solidaria-1kg", "tipo": "kit_racao", "kitId": "racao-solidaria-1kg", "valor": 20, "kit_id": "racao-solidaria-1kg", "origem": "checkout-kit-solidario", "titulo": "Kit Ração Solidária 1kg", "kgRacao": 1, "kgTotal": 1, "produto": "racao-solidaria-1kg", "racaoKg": 1, "kg_racao": 1, "kg_total": 1, "racao_kg": 1, "categoria": "racao", "descricao": "Ajuda na compra de ração para cães e gatos em situação de abandono.", "produtoId": "racao-solidaria-1kg", "produto_id": "racao-solidaria-1kg", "quantidade": 1, "valorTotal": 20, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 20, "valor_total": 20, "alimentos_kg": 0, "kgPorUnidade": 1, "kg_alimentos": 0, "valorUnitario": 20, "kg_por_unidade": 1, "valor_unitario": 20, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-racao-solidaria-1kg-1797174213770", "external_reference": "racao-racao-solidaria-1kg-1797174213770", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-b44fb503-e418-4d00-aab7-65314958864c	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-b44fb503-e418-4d00-aab7-65314958864c	\N	\N	20.00	\N	f	\N	\N	\N
5cb98c34-136d-457e-9a8c-615e69fab755	kit-alimento-cesta-solidaria-5kg-1797180789484	\N	\N	aguardando_pagamento	kit-alimento	Kit Cesta Solidária 5kg	kit-alimentacao	\N	\N	\N	\N	1	55	0	55	55	retirada	\N	\N	\N	\N	\N	2026-12-13 16:53:09.634+00	2026-12-13 16:53:09.634+00	\N	\N	\N	\N	\N	0	\N	{"kg": 5, "kit": "cesta-solidaria-5kg", "tipo": "kit-alimento", "admin": false, "kitId": "cesta-solidaria-5kg", "teste": false, "valor": 55, "kit_id": "cesta-solidaria-5kg", "origem": "checkout-kit-solidario", "titulo": "Kit Cesta Solidária 5kg", "kgRacao": 0, "kgTotal": 5, "produto": "cesta-solidaria-5kg", "racaoKg": 0, "kgPorKit": 5, "kg_racao": 0, "kg_total": 5, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit cesta solidária 5kg", "produtoId": "cesta-solidaria-5kg", "kg_por_kit": 5, "produto_id": "cesta-solidaria-5kg", "quantidade": 1, "valorTotal": 55, "alimentosKg": 5, "kgAlimentos": 5, "totalPedido": 55, "valor_total": 55, "alimentos_kg": 5, "kgPorUnidade": 5, "kg_alimentos": 5, "valorUnitario": 55, "kg_por_unidade": 5, "valor_unitario": 55, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-cesta-solidaria-5kg-1797180789484", "external_reference": "kit-alimento-cesta-solidaria-5kg-1797180789484", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-85e15af3-ec14-49d0-abca-0f15ebef3679	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-85e15af3-ec14-49d0-abca-0f15ebef3679	\N	\N	55.00	\N	f	\N	\N	\N
68186e1d-6798-4608-9877-510dee79aecc	kit-alimento-familia-protegida-10kg-1797180789719	\N	\N	aguardando_pagamento	kit-alimento	Kit Família Protegida 10kg	kit-alimentacao	\N	\N	\N	\N	1	120	0	120	120	retirada	\N	\N	\N	\N	\N	2026-12-13 16:53:09.846+00	2026-12-13 16:53:09.846+00	\N	\N	\N	\N	\N	0	\N	{"kg": 10, "kit": "familia-protegida-10kg", "tipo": "kit-alimento", "admin": false, "kitId": "familia-protegida-10kg", "teste": false, "valor": 120, "kit_id": "familia-protegida-10kg", "origem": "checkout-kit-solidario", "titulo": "Kit Família Protegida 10kg", "kgRacao": 0, "kgTotal": 10, "produto": "familia-protegida-10kg", "racaoKg": 0, "kgPorKit": 10, "kg_racao": 0, "kg_total": 10, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit família protegida 10kg", "produtoId": "familia-protegida-10kg", "kg_por_kit": 10, "produto_id": "familia-protegida-10kg", "quantidade": 1, "valorTotal": 120, "alimentosKg": 10, "kgAlimentos": 10, "totalPedido": 120, "valor_total": 120, "alimentos_kg": 10, "kgPorUnidade": 10, "kg_alimentos": 10, "valorUnitario": 120, "kg_por_unidade": 10, "valor_unitario": 120, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-familia-protegida-10kg-1797180789719", "external_reference": "kit-alimento-familia-protegida-10kg-1797180789719", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-ef419158-d7b6-47c8-8e79-ac4ad2bb968d	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-ef419158-d7b6-47c8-8e79-ac4ad2bb968d	\N	\N	120.00	\N	f	\N	\N	\N
a4f6c23a-9eb9-4b9f-8cf3-7f13c064223a	kit-alimento-cesta-basica-14kg-1797180790033	\N	\N	aguardando_pagamento	kit-alimento	Kit Cesta Básica 14kg	kit-alimentacao	\N	\N	\N	\N	1	150	0	150	150	retirada	\N	\N	\N	\N	\N	2026-12-13 16:53:10.15+00	2026-12-13 16:53:10.15+00	\N	\N	\N	\N	\N	0	\N	{"kg": 14, "kit": "cesta-basica-14kg", "tipo": "kit-alimento", "admin": false, "kitId": "cesta-basica-14kg", "teste": false, "valor": 150, "kit_id": "cesta-basica-14kg", "origem": "checkout-kit-solidario", "titulo": "Kit Cesta Básica 14kg", "kgRacao": 0, "kgTotal": 14, "produto": "cesta-basica-14kg", "racaoKg": 0, "kgPorKit": 14, "kg_racao": 0, "kg_total": 14, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit cesta básica 14kg", "produtoId": "cesta-basica-14kg", "kg_por_kit": 14, "produto_id": "cesta-basica-14kg", "quantidade": 1, "valorTotal": 150, "alimentosKg": 14, "kgAlimentos": 14, "totalPedido": 150, "valor_total": 150, "alimentos_kg": 14, "kgPorUnidade": 14, "kg_alimentos": 14, "valorUnitario": 150, "kg_por_unidade": 14, "valor_unitario": 150, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-cesta-basica-14kg-1797180790033", "external_reference": "kit-alimento-cesta-basica-14kg-1797180790033", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-4e80ed96-ce88-418a-941c-1fca30301ff2	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-4e80ed96-ce88-418a-941c-1fca30301ff2	\N	\N	150.00	\N	f	\N	\N	\N
f8cdb5c7-d866-4064-9d19-980878390381	kit-alimento-alimento-essencial-2kg-1797180789202	\N	\N	aguardando_pagamento	kit-alimento	Kit Alimento Essencial 2kg	kit-alimentacao	\N	\N	\N	\N	1	22	0	22	22	retirada	\N	\N	\N	\N	\N	2026-12-13 16:53:09.495+00	2026-12-13 16:53:09.495+00	\N	\N	\N	\N	\N	0	\N	{"kg": 2, "kit": "alimento-essencial-2kg", "tipo": "kit-alimento", "admin": false, "kitId": "alimento-essencial-2kg", "teste": false, "valor": 22, "kit_id": "alimento-essencial-2kg", "origem": "checkout-kit-solidario", "titulo": "Kit Alimento Essencial 2kg", "kgRacao": 0, "kgTotal": 2, "produto": "alimento-essencial-2kg", "racaoKg": 0, "kgPorKit": 2, "kg_racao": 0, "kg_total": 2, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit alimento essencial 2kg", "produtoId": "alimento-essencial-2kg", "kg_por_kit": 2, "produto_id": "alimento-essencial-2kg", "quantidade": 1, "valorTotal": 22, "alimentosKg": 2, "kgAlimentos": 2, "totalPedido": 22, "valor_total": 22, "alimentos_kg": 2, "kgPorUnidade": 2, "kg_alimentos": 2, "valorUnitario": 22, "kg_por_unidade": 2, "valor_unitario": 22, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-alimento-essencial-2kg-1797180789202", "external_reference": "kit-alimento-alimento-essencial-2kg-1797180789202", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-644c27d9-c159-4b8a-9ead-17d43b9860a9	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-644c27d9-c159-4b8a-9ead-17d43b9860a9	\N	\N	22.00	\N	f	\N	\N	\N
2c655d4c-6eed-442a-9f8f-873a36486230	racao-ong-20kg-1797180792289	\N	\N	aguardando_pagamento	kit_racao	Kit ONG 20kg	racao	\N	\N	\N	\N	1	285	0	285	285	retirada	\N	\N	\N	\N	\N	2026-12-13 16:53:12.408+00	2026-12-13 16:53:12.408+00	\N	\N	\N	\N	\N	0	\N	{"kit": "ong-20kg", "tipo": "kit_racao", "kitId": "ong-20kg", "valor": 285, "kit_id": "ong-20kg", "origem": "checkout-kit-solidario", "titulo": "Kit ONG 20kg", "kgRacao": 20, "kgTotal": 20, "produto": "ong-20kg", "racaoKg": 20, "kg_racao": 20, "kg_total": 20, "racao_kg": 20, "categoria": "racao", "descricao": "Apoio maior para protetores e ações de cuidado animal.", "produtoId": "ong-20kg", "produto_id": "ong-20kg", "quantidade": 1, "valorTotal": 285, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 285, "valor_total": 285, "alimentos_kg": 0, "kgPorUnidade": 20, "kg_alimentos": 0, "valorUnitario": 285, "kg_por_unidade": 20, "valor_unitario": 285, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-ong-20kg-1797180792289", "external_reference": "racao-ong-20kg-1797180792289", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-4dbfc88b-8198-4e15-b759-0a5da83bf590	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-4dbfc88b-8198-4e15-b759-0a5da83bf590	\N	\N	285.00	\N	f	\N	\N	\N
b06803bf-968d-468c-a75d-ff8d96e06d83	racao-patinhas-felizes-5kg-1797180791501	\N	\N	aguardando_pagamento	kit_racao	Kit Patinhas Felizes 5kg	racao	\N	\N	\N	\N	1	75	0	75	75	retirada	\N	\N	\N	\N	\N	2026-12-13 16:53:11.621+00	2026-12-13 16:53:11.621+00	\N	\N	\N	\N	\N	0	\N	{"kit": "patinhas-felizes-5kg", "tipo": "kit_racao", "kitId": "patinhas-felizes-5kg", "valor": 75, "kit_id": "patinhas-felizes-5kg", "origem": "checkout-kit-solidario", "titulo": "Kit Patinhas Felizes 5kg", "kgRacao": 5, "kgTotal": 5, "produto": "patinhas-felizes-5kg", "racaoKg": 5, "kg_racao": 5, "kg_total": 5, "racao_kg": 5, "categoria": "racao", "descricao": "Contribuição para compra, transporte e entrega de ração.", "produtoId": "patinhas-felizes-5kg", "produto_id": "patinhas-felizes-5kg", "quantidade": 1, "valorTotal": 75, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 75, "valor_total": 75, "alimentos_kg": 0, "kgPorUnidade": 5, "kg_alimentos": 0, "valorUnitario": 75, "kg_por_unidade": 5, "valor_unitario": 75, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-patinhas-felizes-5kg-1797180791501", "external_reference": "racao-patinhas-felizes-5kg-1797180791501", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-3315ce7c-bdc6-46e2-9b79-df7c8935e8f7	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-3315ce7c-bdc6-46e2-9b79-df7c8935e8f7	\N	\N	75.00	\N	f	\N	\N	\N
561618d1-34b7-43aa-8d9b-68fd2f5e79d6	racao-racao-solidaria-1kg-1797180791480	\N	\N	aguardando_pagamento	kit_racao	Kit Ração Solidária 1kg	racao	\N	\N	\N	\N	1	20	0	20	20	retirada	\N	\N	\N	\N	\N	2026-12-13 16:53:11.604+00	2026-12-13 16:53:11.604+00	\N	\N	\N	\N	\N	0	\N	{"kit": "racao-solidaria-1kg", "tipo": "kit_racao", "kitId": "racao-solidaria-1kg", "valor": 20, "kit_id": "racao-solidaria-1kg", "origem": "checkout-kit-solidario", "titulo": "Kit Ração Solidária 1kg", "kgRacao": 1, "kgTotal": 1, "produto": "racao-solidaria-1kg", "racaoKg": 1, "kg_racao": 1, "kg_total": 1, "racao_kg": 1, "categoria": "racao", "descricao": "Ajuda na compra de ração para cães e gatos em situação de abandono.", "produtoId": "racao-solidaria-1kg", "produto_id": "racao-solidaria-1kg", "quantidade": 1, "valorTotal": 20, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 20, "valor_total": 20, "alimentos_kg": 0, "kgPorUnidade": 1, "kg_alimentos": 0, "valorUnitario": 20, "kg_por_unidade": 1, "valor_unitario": 20, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-racao-solidaria-1kg-1797180791480", "external_reference": "racao-racao-solidaria-1kg-1797180791480", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-3125935d-edd8-4d86-b08f-f7bd063cf92f	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-3125935d-edd8-4d86-b08f-f7bd063cf92f	\N	\N	20.00	\N	f	\N	\N	\N
19f0f388-d398-40bb-bb3c-89cfa95dd99c	racao-protetor-animal-10kg-1797180791924	\N	\N	aguardando_pagamento	kit_racao	Kit Protetor Animal 10kg	racao	\N	\N	\N	\N	1	150	0	150	150	retirada	\N	\N	\N	\N	\N	2026-12-13 16:53:12.042+00	2026-12-13 16:53:12.042+00	\N	\N	\N	\N	\N	0	\N	{"kit": "protetor-animal-10kg", "tipo": "kit_racao", "kitId": "protetor-animal-10kg", "valor": 150, "kit_id": "protetor-animal-10kg", "origem": "checkout-kit-solidario", "titulo": "Kit Protetor Animal 10kg", "kgRacao": 10, "kgTotal": 10, "produto": "protetor-animal-10kg", "racaoKg": 10, "kg_racao": 10, "kg_total": 10, "racao_kg": 10, "categoria": "racao", "descricao": "Apoio maior para protetores e ações de cuidado animal.", "produtoId": "protetor-animal-10kg", "produto_id": "protetor-animal-10kg", "quantidade": 1, "valorTotal": 150, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 150, "valor_total": 150, "alimentos_kg": 0, "kgPorUnidade": 10, "kg_alimentos": 0, "valorUnitario": 150, "kg_por_unidade": 10, "valor_unitario": 150, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-protetor-animal-10kg-1797180791924", "external_reference": "racao-protetor-animal-10kg-1797180791924", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-b6ca75e8-3698-4983-8346-25eadb024c5a	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-b6ca75e8-3698-4983-8346-25eadb024c5a	\N	\N	150.00	\N	f	\N	\N	\N
fd7dd712-0e4f-4d49-9502-f9eca60104d0	kit-alimento-familia-protegida-10kg-1797251559663	\N	\N	aguardando_pagamento	kit-alimento	Kit Família Protegida 10kg	kit-alimentacao	\N	\N	\N	\N	1	120	0	120	120	retirada	\N	\N	\N	\N	\N	2026-12-14 12:32:39.972+00	2026-12-14 12:32:39.972+00	\N	\N	\N	\N	\N	0	\N	{"kg": 10, "kit": "familia-protegida-10kg", "tipo": "kit-alimento", "admin": false, "kitId": "familia-protegida-10kg", "teste": false, "valor": 120, "kit_id": "familia-protegida-10kg", "origem": "checkout-kit-solidario", "titulo": "Kit Família Protegida 10kg", "kgRacao": 0, "kgTotal": 10, "produto": "familia-protegida-10kg", "racaoKg": 0, "kgPorKit": 10, "kg_racao": 0, "kg_total": 10, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit família protegida 10kg", "produtoId": "familia-protegida-10kg", "kg_por_kit": 10, "produto_id": "familia-protegida-10kg", "quantidade": 1, "valorTotal": 120, "alimentosKg": 10, "kgAlimentos": 10, "totalPedido": 120, "valor_total": 120, "alimentos_kg": 10, "kgPorUnidade": 10, "kg_alimentos": 10, "valorUnitario": 120, "kg_por_unidade": 10, "valor_unitario": 120, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-familia-protegida-10kg-1797251559663", "external_reference": "kit-alimento-familia-protegida-10kg-1797251559663", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-6fd91403-2cf8-4199-92d9-9ca2a388f99d	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-6fd91403-2cf8-4199-92d9-9ca2a388f99d	\N	\N	120.00	\N	f	\N	\N	\N
8f38fff3-7fd8-4887-8ef6-387fbc469865	kit-alimento-alimento-essencial-2kg-1797251559672	\N	\N	aguardando_pagamento	kit-alimento	Kit Alimento Essencial 2kg	kit-alimentacao	\N	\N	\N	\N	1	22	0	22	22	retirada	\N	\N	\N	\N	\N	2026-12-14 12:32:39.955+00	2026-12-14 12:32:39.955+00	\N	\N	\N	\N	\N	0	\N	{"kg": 2, "kit": "alimento-essencial-2kg", "tipo": "kit-alimento", "admin": false, "kitId": "alimento-essencial-2kg", "teste": false, "valor": 22, "kit_id": "alimento-essencial-2kg", "origem": "checkout-kit-solidario", "titulo": "Kit Alimento Essencial 2kg", "kgRacao": 0, "kgTotal": 2, "produto": "alimento-essencial-2kg", "racaoKg": 0, "kgPorKit": 2, "kg_racao": 0, "kg_total": 2, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit alimento essencial 2kg", "produtoId": "alimento-essencial-2kg", "kg_por_kit": 2, "produto_id": "alimento-essencial-2kg", "quantidade": 1, "valorTotal": 22, "alimentosKg": 2, "kgAlimentos": 2, "totalPedido": 22, "valor_total": 22, "alimentos_kg": 2, "kgPorUnidade": 2, "kg_alimentos": 2, "valorUnitario": 22, "kg_por_unidade": 2, "valor_unitario": 22, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-alimento-essencial-2kg-1797251559672", "external_reference": "kit-alimento-alimento-essencial-2kg-1797251559672", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-3fb9f948-61a9-4c39-8b4c-2cd8a7041a05	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-3fb9f948-61a9-4c39-8b4c-2cd8a7041a05	\N	\N	22.00	\N	f	\N	\N	\N
cb42e6af-6047-4ea7-995c-8d70f13514a5	racao-racao-solidaria-1kg-1797279171454	\N	\N	aguardando_pagamento	kit_racao	Kit Ração Solidária 1kg	racao	\N	\N	\N	\N	1	20	0	20	20	retirada	\N	\N	\N	\N	\N	2026-12-14 20:12:51.761+00	2026-12-14 20:12:51.761+00	\N	\N	\N	\N	\N	0	\N	{"kit": "racao-solidaria-1kg", "tipo": "kit_racao", "kitId": "racao-solidaria-1kg", "valor": 20, "kit_id": "racao-solidaria-1kg", "origem": "checkout-kit-solidario", "titulo": "Kit Ração Solidária 1kg", "kgRacao": 1, "kgTotal": 1, "produto": "racao-solidaria-1kg", "racaoKg": 1, "kg_racao": 1, "kg_total": 1, "racao_kg": 1, "categoria": "racao", "descricao": "Ajuda na compra de ração para cães e gatos em situação de abandono.", "produtoId": "racao-solidaria-1kg", "produto_id": "racao-solidaria-1kg", "quantidade": 1, "valorTotal": 20, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 20, "valor_total": 20, "alimentos_kg": 0, "kgPorUnidade": 1, "kg_alimentos": 0, "valorUnitario": 20, "kg_por_unidade": 1, "valor_unitario": 20, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-racao-solidaria-1kg-1797279171454", "external_reference": "racao-racao-solidaria-1kg-1797279171454", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-7fc53eab-53ba-4bc1-81a7-9ba9f6d0c4dd	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-7fc53eab-53ba-4bc1-81a7-9ba9f6d0c4dd	\N	\N	20.00	\N	f	\N	\N	\N
82dde413-6f7a-47f3-b84c-a565278adfe4	racao-ong-20kg-1797298479012	\N	\N	aguardando_pagamento	kit_racao	Kit ONG 20kg	racao	\N	\N	\N	\N	1	285	0	285	285	retirada	\N	\N	\N	\N	\N	2026-12-15 01:34:39.314+00	2026-12-15 01:34:39.314+00	\N	\N	\N	\N	\N	0	\N	{"kit": "ong-20kg", "tipo": "kit_racao", "kitId": "ong-20kg", "valor": 285, "kit_id": "ong-20kg", "origem": "checkout-kit-solidario", "titulo": "Kit ONG 20kg", "kgRacao": 20, "kgTotal": 20, "produto": "ong-20kg", "racaoKg": 20, "kg_racao": 20, "kg_total": 20, "racao_kg": 20, "categoria": "racao", "descricao": "Apoio maior para protetores e ações de cuidado animal.", "produtoId": "ong-20kg", "produto_id": "ong-20kg", "quantidade": 1, "valorTotal": 285, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 285, "valor_total": 285, "alimentos_kg": 0, "kgPorUnidade": 20, "kg_alimentos": 0, "valorUnitario": 285, "kg_por_unidade": 20, "valor_unitario": 285, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-ong-20kg-1797298479012", "external_reference": "racao-ong-20kg-1797298479012", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-dade4b88-79f8-476d-a656-4b073f871b70	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-dade4b88-79f8-476d-a656-4b073f871b70	\N	\N	285.00	\N	f	\N	\N	\N
551e1f8b-4adb-421c-bd8a-6aee0328ec2d	kit-alimento-alimento-essencial-2kg-1797326017783	\N	\N	aguardando_pagamento	kit-alimento	Kit Alimento Essencial 2kg	kit-alimentacao	\N	\N	\N	\N	1	22	0	22	22	retirada	\N	\N	\N	\N	\N	2026-12-15 09:13:38.052+00	2026-12-15 09:13:38.052+00	\N	\N	\N	\N	\N	0	\N	{"kg": 2, "kit": "alimento-essencial-2kg", "tipo": "kit-alimento", "admin": false, "kitId": "alimento-essencial-2kg", "teste": false, "valor": 22, "kit_id": "alimento-essencial-2kg", "origem": "checkout-kit-solidario", "titulo": "Kit Alimento Essencial 2kg", "kgRacao": 0, "kgTotal": 2, "produto": "alimento-essencial-2kg", "racaoKg": 0, "kgPorKit": 2, "kg_racao": 0, "kg_total": 2, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit alimento essencial 2kg", "produtoId": "alimento-essencial-2kg", "kg_por_kit": 2, "produto_id": "alimento-essencial-2kg", "quantidade": 1, "valorTotal": 22, "alimentosKg": 2, "kgAlimentos": 2, "totalPedido": 22, "valor_total": 22, "alimentos_kg": 2, "kgPorUnidade": 2, "kg_alimentos": 2, "valorUnitario": 22, "kg_por_unidade": 2, "valor_unitario": 22, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-alimento-essencial-2kg-1797326017783", "external_reference": "kit-alimento-alimento-essencial-2kg-1797326017783", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-c2e3b3c5-8145-41e2-9637-664e552f3f89	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-c2e3b3c5-8145-41e2-9637-664e552f3f89	\N	\N	22.00	\N	f	\N	\N	\N
f153aa6f-b56a-4e10-9b9e-fcd98edd1294	kit-alimento-cesta-solidaria-5kg-1797326021068	\N	\N	aguardando_pagamento	kit-alimento	Kit Cesta Solidária 5kg	kit-alimentacao	\N	\N	\N	\N	1	55	0	55	55	retirada	\N	\N	\N	\N	\N	2026-12-15 09:13:41.188+00	2026-12-15 09:13:41.188+00	\N	\N	\N	\N	\N	0	\N	{"kg": 5, "kit": "cesta-solidaria-5kg", "tipo": "kit-alimento", "admin": false, "kitId": "cesta-solidaria-5kg", "teste": false, "valor": 55, "kit_id": "cesta-solidaria-5kg", "origem": "checkout-kit-solidario", "titulo": "Kit Cesta Solidária 5kg", "kgRacao": 0, "kgTotal": 5, "produto": "cesta-solidaria-5kg", "racaoKg": 0, "kgPorKit": 5, "kg_racao": 0, "kg_total": 5, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit cesta solidária 5kg", "produtoId": "cesta-solidaria-5kg", "kg_por_kit": 5, "produto_id": "cesta-solidaria-5kg", "quantidade": 1, "valorTotal": 55, "alimentosKg": 5, "kgAlimentos": 5, "totalPedido": 55, "valor_total": 55, "alimentos_kg": 5, "kgPorUnidade": 5, "kg_alimentos": 5, "valorUnitario": 55, "kg_por_unidade": 5, "valor_unitario": 55, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-cesta-solidaria-5kg-1797326021068", "external_reference": "kit-alimento-cesta-solidaria-5kg-1797326021068", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-561f02b9-adb4-4fad-9402-f6454978ecaa	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-561f02b9-adb4-4fad-9402-f6454978ecaa	\N	\N	55.00	\N	f	\N	\N	\N
75a05e9a-656c-445f-aba9-49e0d716d408	kit-alimento-familia-protegida-10kg-1797326021120	\N	\N	aguardando_pagamento	kit-alimento	Kit Família Protegida 10kg	kit-alimentacao	\N	\N	\N	\N	1	120	0	120	120	retirada	\N	\N	\N	\N	\N	2026-12-15 09:13:41.28+00	2026-12-15 09:13:41.28+00	\N	\N	\N	\N	\N	0	\N	{"kg": 10, "kit": "familia-protegida-10kg", "tipo": "kit-alimento", "admin": false, "kitId": "familia-protegida-10kg", "teste": false, "valor": 120, "kit_id": "familia-protegida-10kg", "origem": "checkout-kit-solidario", "titulo": "Kit Família Protegida 10kg", "kgRacao": 0, "kgTotal": 10, "produto": "familia-protegida-10kg", "racaoKg": 0, "kgPorKit": 10, "kg_racao": 0, "kg_total": 10, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit família protegida 10kg", "produtoId": "familia-protegida-10kg", "kg_por_kit": 10, "produto_id": "familia-protegida-10kg", "quantidade": 1, "valorTotal": 120, "alimentosKg": 10, "kgAlimentos": 10, "totalPedido": 120, "valor_total": 120, "alimentos_kg": 10, "kgPorUnidade": 10, "kg_alimentos": 10, "valorUnitario": 120, "kg_por_unidade": 10, "valor_unitario": 120, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-familia-protegida-10kg-1797326021120", "external_reference": "kit-alimento-familia-protegida-10kg-1797326021120", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-08c1df31-7081-4aa6-bfce-3431d4bec69d	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-08c1df31-7081-4aa6-bfce-3431d4bec69d	\N	\N	120.00	\N	f	\N	\N	\N
e2942641-c55e-44be-b497-53f2074007c5	racao-protetor-animal-10kg-1797326021448	\N	\N	aguardando_pagamento	kit_racao	Kit Protetor Animal 10kg	racao	\N	\N	\N	\N	1	150	0	150	150	retirada	\N	\N	\N	\N	\N	2026-12-15 09:13:41.561+00	2026-12-15 09:13:41.561+00	\N	\N	\N	\N	\N	0	\N	{"kit": "protetor-animal-10kg", "tipo": "kit_racao", "kitId": "protetor-animal-10kg", "valor": 150, "kit_id": "protetor-animal-10kg", "origem": "checkout-kit-solidario", "titulo": "Kit Protetor Animal 10kg", "kgRacao": 10, "kgTotal": 10, "produto": "protetor-animal-10kg", "racaoKg": 10, "kg_racao": 10, "kg_total": 10, "racao_kg": 10, "categoria": "racao", "descricao": "Apoio maior para protetores e ações de cuidado animal.", "produtoId": "protetor-animal-10kg", "produto_id": "protetor-animal-10kg", "quantidade": 1, "valorTotal": 150, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 150, "valor_total": 150, "alimentos_kg": 0, "kgPorUnidade": 10, "kg_alimentos": 0, "valorUnitario": 150, "kg_por_unidade": 10, "valor_unitario": 150, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-protetor-animal-10kg-1797326021448", "external_reference": "racao-protetor-animal-10kg-1797326021448", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-b20e0c47-f29a-4557-8fc2-d146ec4cde61	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-b20e0c47-f29a-4557-8fc2-d146ec4cde61	\N	\N	150.00	\N	f	\N	\N	\N
045e8cc4-c7c0-4a2f-9182-195ac228b9b7	kit-alimento-cesta-basica-14kg-1797326021242	\N	\N	aguardando_pagamento	kit-alimento	Kit Cesta Básica 14kg	kit-alimentacao	\N	\N	\N	\N	1	150	0	150	150	retirada	\N	\N	\N	\N	\N	2026-12-15 09:13:41.365+00	2026-12-15 09:13:41.365+00	\N	\N	\N	\N	\N	0	\N	{"kg": 14, "kit": "cesta-basica-14kg", "tipo": "kit-alimento", "admin": false, "kitId": "cesta-basica-14kg", "teste": false, "valor": 150, "kit_id": "cesta-basica-14kg", "origem": "checkout-kit-solidario", "titulo": "Kit Cesta Básica 14kg", "kgRacao": 0, "kgTotal": 14, "produto": "cesta-basica-14kg", "racaoKg": 0, "kgPorKit": 14, "kg_racao": 0, "kg_total": 14, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit cesta básica 14kg", "produtoId": "cesta-basica-14kg", "kg_por_kit": 14, "produto_id": "cesta-basica-14kg", "quantidade": 1, "valorTotal": 150, "alimentosKg": 14, "kgAlimentos": 14, "totalPedido": 150, "valor_total": 150, "alimentos_kg": 14, "kgPorUnidade": 14, "kg_alimentos": 14, "valorUnitario": 150, "kg_por_unidade": 14, "valor_unitario": 150, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-cesta-basica-14kg-1797326021242", "external_reference": "kit-alimento-cesta-basica-14kg-1797326021242", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-8c626893-6e05-43c4-bde5-02c63b3100cd	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-8c626893-6e05-43c4-bde5-02c63b3100cd	\N	\N	150.00	\N	f	\N	\N	\N
b41c9479-52c6-44c7-9b2a-e2622aad048b	racao-patinhas-felizes-5kg-1797326021361	\N	\N	aguardando_pagamento	kit_racao	Kit Patinhas Felizes 5kg	racao	\N	\N	\N	\N	1	75	0	75	75	retirada	\N	\N	\N	\N	\N	2026-12-15 09:13:41.477+00	2026-12-15 09:13:41.477+00	\N	\N	\N	\N	\N	0	\N	{"kit": "patinhas-felizes-5kg", "tipo": "kit_racao", "kitId": "patinhas-felizes-5kg", "valor": 75, "kit_id": "patinhas-felizes-5kg", "origem": "checkout-kit-solidario", "titulo": "Kit Patinhas Felizes 5kg", "kgRacao": 5, "kgTotal": 5, "produto": "patinhas-felizes-5kg", "racaoKg": 5, "kg_racao": 5, "kg_total": 5, "racao_kg": 5, "categoria": "racao", "descricao": "Contribuição para compra, transporte e entrega de ração.", "produtoId": "patinhas-felizes-5kg", "produto_id": "patinhas-felizes-5kg", "quantidade": 1, "valorTotal": 75, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 75, "valor_total": 75, "alimentos_kg": 0, "kgPorUnidade": 5, "kg_alimentos": 0, "valorUnitario": 75, "kg_por_unidade": 5, "valor_unitario": 75, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-patinhas-felizes-5kg-1797326021361", "external_reference": "racao-patinhas-felizes-5kg-1797326021361", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-547d2c78-ff1b-4c14-a2cf-cba283033473	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-547d2c78-ff1b-4c14-a2cf-cba283033473	\N	\N	75.00	\N	f	\N	\N	\N
d9b4b934-1e99-4f04-ab15-3be7a6432084	racao-racao-solidaria-1kg-1797326021273	\N	\N	aguardando_pagamento	kit_racao	Kit Ração Solidária 1kg	racao	\N	\N	\N	\N	1	20	0	20	20	retirada	\N	\N	\N	\N	\N	2026-12-15 09:13:41.414+00	2026-12-15 09:13:41.414+00	\N	\N	\N	\N	\N	0	\N	{"kit": "racao-solidaria-1kg", "tipo": "kit_racao", "kitId": "racao-solidaria-1kg", "valor": 20, "kit_id": "racao-solidaria-1kg", "origem": "checkout-kit-solidario", "titulo": "Kit Ração Solidária 1kg", "kgRacao": 1, "kgTotal": 1, "produto": "racao-solidaria-1kg", "racaoKg": 1, "kg_racao": 1, "kg_total": 1, "racao_kg": 1, "categoria": "racao", "descricao": "Ajuda na compra de ração para cães e gatos em situação de abandono.", "produtoId": "racao-solidaria-1kg", "produto_id": "racao-solidaria-1kg", "quantidade": 1, "valorTotal": 20, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 20, "valor_total": 20, "alimentos_kg": 0, "kgPorUnidade": 1, "kg_alimentos": 0, "valorUnitario": 20, "kg_por_unidade": 1, "valor_unitario": 20, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-racao-solidaria-1kg-1797326021273", "external_reference": "racao-racao-solidaria-1kg-1797326021273", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-734bd48d-4c63-4794-96f4-70ea2898d1c8	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-734bd48d-4c63-4794-96f4-70ea2898d1c8	\N	\N	20.00	\N	f	\N	\N	\N
8445401f-f12b-4fb2-bf2f-1990e816e97c	racao-ong-20kg-1797326021434	\N	\N	aguardando_pagamento	kit_racao	Kit ONG 20kg	racao	\N	\N	\N	\N	1	285	0	285	285	retirada	\N	\N	\N	\N	\N	2026-12-15 09:13:41.543+00	2026-12-15 09:13:41.543+00	\N	\N	\N	\N	\N	0	\N	{"kit": "ong-20kg", "tipo": "kit_racao", "kitId": "ong-20kg", "valor": 285, "kit_id": "ong-20kg", "origem": "checkout-kit-solidario", "titulo": "Kit ONG 20kg", "kgRacao": 20, "kgTotal": 20, "produto": "ong-20kg", "racaoKg": 20, "kg_racao": 20, "kg_total": 20, "racao_kg": 20, "categoria": "racao", "descricao": "Apoio maior para protetores e ações de cuidado animal.", "produtoId": "ong-20kg", "produto_id": "ong-20kg", "quantidade": 1, "valorTotal": 285, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 285, "valor_total": 285, "alimentos_kg": 0, "kgPorUnidade": 20, "kg_alimentos": 0, "valorUnitario": 285, "kg_por_unidade": 20, "valor_unitario": 285, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-ong-20kg-1797326021434", "external_reference": "racao-ong-20kg-1797326021434", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-d4b878cc-8da6-446e-8878-8116c477f3ab	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-d4b878cc-8da6-446e-8878-8116c477f3ab	\N	\N	285.00	\N	f	\N	\N	\N
6a92de79-59cd-484f-aa1a-90d773ab68bd	kit-alimento-cesta-basica-14kg-1797445330080	\N	\N	aguardando_pagamento	kit-alimento	Kit Cesta Básica 14kg	kit-alimentacao	\N	\N	\N	\N	1	150	0	150	150	retirada	\N	\N	\N	\N	\N	2026-12-16 18:22:10.373+00	2026-12-16 18:22:10.373+00	\N	\N	\N	\N	\N	0	\N	{"kg": 14, "kit": "cesta-basica-14kg", "tipo": "kit-alimento", "admin": false, "kitId": "cesta-basica-14kg", "teste": false, "valor": 150, "kit_id": "cesta-basica-14kg", "origem": "checkout-kit-solidario", "titulo": "Kit Cesta Básica 14kg", "kgRacao": 0, "kgTotal": 14, "produto": "cesta-basica-14kg", "racaoKg": 0, "kgPorKit": 14, "kg_racao": 0, "kg_total": 14, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit cesta básica 14kg", "produtoId": "cesta-basica-14kg", "kg_por_kit": 14, "produto_id": "cesta-basica-14kg", "quantidade": 1, "valorTotal": 150, "alimentosKg": 14, "kgAlimentos": 14, "totalPedido": 150, "valor_total": 150, "alimentos_kg": 14, "kgPorUnidade": 14, "kg_alimentos": 14, "valorUnitario": 150, "kg_por_unidade": 14, "valor_unitario": 150, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-cesta-basica-14kg-1797445330080", "external_reference": "kit-alimento-cesta-basica-14kg-1797445330080", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-e776c213-8247-477c-a04a-4c673e3c79e4	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-e776c213-8247-477c-a04a-4c673e3c79e4	\N	\N	150.00	\N	f	\N	\N	\N
ed26197a-b44e-4a95-9bd7-636a3ea2bdcc	kit-alimento-cesta-solidaria-5kg-1797462609535	\N	\N	aguardando_pagamento	kit-alimento	Kit Cesta Solidária 5kg	kit-alimentacao	\N	\N	\N	\N	1	55	0	55	55	retirada	\N	\N	\N	\N	\N	2026-12-16 23:10:09.831+00	2026-12-16 23:10:09.831+00	\N	\N	\N	\N	\N	0	\N	{"kg": 5, "kit": "cesta-solidaria-5kg", "tipo": "kit-alimento", "admin": false, "kitId": "cesta-solidaria-5kg", "teste": false, "valor": 55, "kit_id": "cesta-solidaria-5kg", "origem": "checkout-kit-solidario", "titulo": "Kit Cesta Solidária 5kg", "kgRacao": 0, "kgTotal": 5, "produto": "cesta-solidaria-5kg", "racaoKg": 0, "kgPorKit": 5, "kg_racao": 0, "kg_total": 5, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit cesta solidária 5kg", "produtoId": "cesta-solidaria-5kg", "kg_por_kit": 5, "produto_id": "cesta-solidaria-5kg", "quantidade": 1, "valorTotal": 55, "alimentosKg": 5, "kgAlimentos": 5, "totalPedido": 55, "valor_total": 55, "alimentos_kg": 5, "kgPorUnidade": 5, "kg_alimentos": 5, "valorUnitario": 55, "kg_por_unidade": 5, "valor_unitario": 55, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-cesta-solidaria-5kg-1797462609535", "external_reference": "kit-alimento-cesta-solidaria-5kg-1797462609535", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-efb3e05e-d34a-4a76-bcf1-0e03c71a963e	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-efb3e05e-d34a-4a76-bcf1-0e03c71a963e	\N	\N	55.00	\N	f	\N	\N	\N
62eb016a-1611-48ba-a654-58938b4a5068	kit-alimento-alimento-essencial-2kg-1797511984196	\N	\N	aguardando_pagamento	kit-alimento	Kit Alimento Essencial 2kg	kit-alimentacao	\N	\N	\N	\N	1	22	0	22	22	retirada	\N	\N	\N	\N	\N	2026-12-17 12:53:04.478+00	2026-12-17 12:53:04.478+00	\N	\N	\N	\N	\N	0	\N	{"kg": 2, "kit": "alimento-essencial-2kg", "tipo": "kit-alimento", "admin": false, "kitId": "alimento-essencial-2kg", "teste": false, "valor": 22, "kit_id": "alimento-essencial-2kg", "origem": "checkout-kit-solidario", "titulo": "Kit Alimento Essencial 2kg", "kgRacao": 0, "kgTotal": 2, "produto": "alimento-essencial-2kg", "racaoKg": 0, "kgPorKit": 2, "kg_racao": 0, "kg_total": 2, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit alimento essencial 2kg", "produtoId": "alimento-essencial-2kg", "kg_por_kit": 2, "produto_id": "alimento-essencial-2kg", "quantidade": 1, "valorTotal": 22, "alimentosKg": 2, "kgAlimentos": 2, "totalPedido": 22, "valor_total": 22, "alimentos_kg": 2, "kgPorUnidade": 2, "kg_alimentos": 2, "valorUnitario": 22, "kg_por_unidade": 2, "valor_unitario": 22, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-alimento-essencial-2kg-1797511984196", "external_reference": "kit-alimento-alimento-essencial-2kg-1797511984196", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-1ab0700a-dc8a-443f-ac6d-cd469c7e742c	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-1ab0700a-dc8a-443f-ac6d-cd469c7e742c	\N	\N	22.00	\N	f	\N	\N	\N
8da941da-1608-47d5-9bc5-ddd2e518ea78	kit-alimento-cesta-solidaria-5kg-1797542644533	\N	\N	aguardando_pagamento	kit-alimento	Kit Cesta Solidária 5kg	kit-alimentacao	\N	\N	\N	\N	1	55	0	55	55	retirada	\N	\N	\N	\N	\N	2026-12-17 21:24:04.768+00	2026-12-17 21:24:04.768+00	\N	\N	\N	\N	\N	0	\N	{"kg": 5, "kit": "cesta-solidaria-5kg", "tipo": "kit-alimento", "admin": false, "kitId": "cesta-solidaria-5kg", "teste": false, "valor": 55, "kit_id": "cesta-solidaria-5kg", "origem": "checkout-kit-solidario", "titulo": "Kit Cesta Solidária 5kg", "kgRacao": 0, "kgTotal": 5, "produto": "cesta-solidaria-5kg", "racaoKg": 0, "kgPorKit": 5, "kg_racao": 0, "kg_total": 5, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit cesta solidária 5kg", "produtoId": "cesta-solidaria-5kg", "kg_por_kit": 5, "produto_id": "cesta-solidaria-5kg", "quantidade": 1, "valorTotal": 55, "alimentosKg": 5, "kgAlimentos": 5, "totalPedido": 55, "valor_total": 55, "alimentos_kg": 5, "kgPorUnidade": 5, "kg_alimentos": 5, "valorUnitario": 55, "kg_por_unidade": 5, "valor_unitario": 55, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-cesta-solidaria-5kg-1797542644533", "external_reference": "kit-alimento-cesta-solidaria-5kg-1797542644533", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-65500e94-ad56-43b8-8e02-f04c3e5b4c6a	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-65500e94-ad56-43b8-8e02-f04c3e5b4c6a	\N	\N	55.00	\N	f	\N	\N	\N
1430c45f-da3a-4e89-8a2a-3d81f100b8fb	racao-protetor-animal-10kg-1797542646820	\N	\N	aguardando_pagamento	kit_racao	Kit Protetor Animal 10kg	racao	\N	\N	\N	\N	1	150	0	150	150	retirada	\N	\N	\N	\N	\N	2026-12-17 21:24:06.957+00	2026-12-17 21:24:06.957+00	\N	\N	\N	\N	\N	0	\N	{"kit": "protetor-animal-10kg", "tipo": "kit_racao", "kitId": "protetor-animal-10kg", "valor": 150, "kit_id": "protetor-animal-10kg", "origem": "checkout-kit-solidario", "titulo": "Kit Protetor Animal 10kg", "kgRacao": 10, "kgTotal": 10, "produto": "protetor-animal-10kg", "racaoKg": 10, "kg_racao": 10, "kg_total": 10, "racao_kg": 10, "categoria": "racao", "descricao": "Apoio maior para protetores e ações de cuidado animal.", "produtoId": "protetor-animal-10kg", "produto_id": "protetor-animal-10kg", "quantidade": 1, "valorTotal": 150, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 150, "valor_total": 150, "alimentos_kg": 0, "kgPorUnidade": 10, "kg_alimentos": 0, "valorUnitario": 150, "kg_por_unidade": 10, "valor_unitario": 150, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-protetor-animal-10kg-1797542646820", "external_reference": "racao-protetor-animal-10kg-1797542646820", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-783a39e1-594a-4698-9412-ac0e38a452bf	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-783a39e1-594a-4698-9412-ac0e38a452bf	\N	\N	150.00	\N	f	\N	\N	\N
94e9ffb2-9a91-42f4-86d2-ae6d55b5225c	kit-alimento-alimento-essencial-2kg-1797542644228	\N	\N	aguardando_pagamento	kit-alimento	Kit Alimento Essencial 2kg	kit-alimentacao	\N	\N	\N	\N	1	22	0	22	22	retirada	\N	\N	\N	\N	\N	2026-12-17 21:24:04.785+00	2026-12-17 21:24:04.785+00	\N	\N	\N	\N	\N	0	\N	{"kg": 2, "kit": "alimento-essencial-2kg", "tipo": "kit-alimento", "admin": false, "kitId": "alimento-essencial-2kg", "teste": false, "valor": 22, "kit_id": "alimento-essencial-2kg", "origem": "checkout-kit-solidario", "titulo": "Kit Alimento Essencial 2kg", "kgRacao": 0, "kgTotal": 2, "produto": "alimento-essencial-2kg", "racaoKg": 0, "kgPorKit": 2, "kg_racao": 0, "kg_total": 2, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit alimento essencial 2kg", "produtoId": "alimento-essencial-2kg", "kg_por_kit": 2, "produto_id": "alimento-essencial-2kg", "quantidade": 1, "valorTotal": 22, "alimentosKg": 2, "kgAlimentos": 2, "totalPedido": 22, "valor_total": 22, "alimentos_kg": 2, "kgPorUnidade": 2, "kg_alimentos": 2, "valorUnitario": 22, "kg_por_unidade": 2, "valor_unitario": 22, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-alimento-essencial-2kg-1797542644228", "external_reference": "kit-alimento-alimento-essencial-2kg-1797542644228", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-ad920515-9b9a-47d0-a413-3be26c30c956	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-ad920515-9b9a-47d0-a413-3be26c30c956	\N	\N	22.00	\N	f	\N	\N	\N
cfaad426-7977-4347-a64e-888d1edc1b16	kit-alimento-cesta-basica-14kg-1797542645591	\N	\N	aguardando_pagamento	kit-alimento	Kit Cesta Básica 14kg	kit-alimentacao	\N	\N	\N	\N	1	150	0	150	150	retirada	\N	\N	\N	\N	\N	2026-12-17 21:24:05.719+00	2026-12-17 21:24:05.719+00	\N	\N	\N	\N	\N	0	\N	{"kg": 14, "kit": "cesta-basica-14kg", "tipo": "kit-alimento", "admin": false, "kitId": "cesta-basica-14kg", "teste": false, "valor": 150, "kit_id": "cesta-basica-14kg", "origem": "checkout-kit-solidario", "titulo": "Kit Cesta Básica 14kg", "kgRacao": 0, "kgTotal": 14, "produto": "cesta-basica-14kg", "racaoKg": 0, "kgPorKit": 14, "kg_racao": 0, "kg_total": 14, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit cesta básica 14kg", "produtoId": "cesta-basica-14kg", "kg_por_kit": 14, "produto_id": "cesta-basica-14kg", "quantidade": 1, "valorTotal": 150, "alimentosKg": 14, "kgAlimentos": 14, "totalPedido": 150, "valor_total": 150, "alimentos_kg": 14, "kgPorUnidade": 14, "kg_alimentos": 14, "valorUnitario": 150, "kg_por_unidade": 14, "valor_unitario": 150, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-cesta-basica-14kg-1797542645591", "external_reference": "kit-alimento-cesta-basica-14kg-1797542645591", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-109880ce-b4be-49ea-9679-810a5344f050	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-109880ce-b4be-49ea-9679-810a5344f050	\N	\N	150.00	\N	f	\N	\N	\N
7ad22458-d610-47d8-84de-dd62c7764824	racao-patinhas-felizes-5kg-1797542646654	\N	\N	aguardando_pagamento	kit_racao	Kit Patinhas Felizes 5kg	racao	\N	\N	\N	\N	1	75	0	75	75	retirada	\N	\N	\N	\N	\N	2026-12-17 21:24:07.009+00	2026-12-17 21:24:07.009+00	\N	\N	\N	\N	\N	0	\N	{"kit": "patinhas-felizes-5kg", "tipo": "kit_racao", "kitId": "patinhas-felizes-5kg", "valor": 75, "kit_id": "patinhas-felizes-5kg", "origem": "checkout-kit-solidario", "titulo": "Kit Patinhas Felizes 5kg", "kgRacao": 5, "kgTotal": 5, "produto": "patinhas-felizes-5kg", "racaoKg": 5, "kg_racao": 5, "kg_total": 5, "racao_kg": 5, "categoria": "racao", "descricao": "Contribuição para compra, transporte e entrega de ração.", "produtoId": "patinhas-felizes-5kg", "produto_id": "patinhas-felizes-5kg", "quantidade": 1, "valorTotal": 75, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 75, "valor_total": 75, "alimentos_kg": 0, "kgPorUnidade": 5, "kg_alimentos": 0, "valorUnitario": 75, "kg_por_unidade": 5, "valor_unitario": 75, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-patinhas-felizes-5kg-1797542646654", "external_reference": "racao-patinhas-felizes-5kg-1797542646654", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-76724ef8-2377-4a2d-a50f-e2e8d855cbe4	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-76724ef8-2377-4a2d-a50f-e2e8d855cbe4	\N	\N	75.00	\N	f	\N	\N	\N
ff7eec93-7efa-404d-b0c6-8fa05ddf3de6	kit-alimento-alimento-essencial-2kg-1797543029441	\N	\N	aguardando_pagamento	kit-alimento	Kit Alimento Essencial 2kg	kit-alimentacao	\N	\N	\N	\N	1	22	0	22	22	retirada	\N	\N	\N	\N	\N	2026-12-17 21:30:29.679+00	2026-12-17 21:30:29.679+00	\N	\N	\N	\N	\N	0	\N	{"kg": 2, "kit": "alimento-essencial-2kg", "tipo": "kit-alimento", "admin": false, "kitId": "alimento-essencial-2kg", "teste": false, "valor": 22, "kit_id": "alimento-essencial-2kg", "origem": "checkout-kit-solidario", "titulo": "Kit Alimento Essencial 2kg", "kgRacao": 0, "kgTotal": 2, "produto": "alimento-essencial-2kg", "racaoKg": 0, "kgPorKit": 2, "kg_racao": 0, "kg_total": 2, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit alimento essencial 2kg", "produtoId": "alimento-essencial-2kg", "kg_por_kit": 2, "produto_id": "alimento-essencial-2kg", "quantidade": 1, "valorTotal": 22, "alimentosKg": 2, "kgAlimentos": 2, "totalPedido": 22, "valor_total": 22, "alimentos_kg": 2, "kgPorUnidade": 2, "kg_alimentos": 2, "valorUnitario": 22, "kg_por_unidade": 2, "valor_unitario": 22, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-alimento-essencial-2kg-1797543029441", "external_reference": "kit-alimento-alimento-essencial-2kg-1797543029441", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-97280f88-4d27-47d8-bb63-68e0d4a32fd7	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-97280f88-4d27-47d8-bb63-68e0d4a32fd7	\N	\N	22.00	\N	f	\N	\N	\N
8ea66e39-e50e-46de-a1a0-295129423c6c	kit-alimento-cesta-basica-14kg-1797543031227	\N	\N	aguardando_pagamento	kit-alimento	Kit Cesta Básica 14kg	kit-alimentacao	\N	\N	\N	\N	1	150	0	150	150	retirada	\N	\N	\N	\N	\N	2026-12-17 21:30:31.342+00	2026-12-17 21:30:31.342+00	\N	\N	\N	\N	\N	0	\N	{"kg": 14, "kit": "cesta-basica-14kg", "tipo": "kit-alimento", "admin": false, "kitId": "cesta-basica-14kg", "teste": false, "valor": 150, "kit_id": "cesta-basica-14kg", "origem": "checkout-kit-solidario", "titulo": "Kit Cesta Básica 14kg", "kgRacao": 0, "kgTotal": 14, "produto": "cesta-basica-14kg", "racaoKg": 0, "kgPorKit": 14, "kg_racao": 0, "kg_total": 14, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit cesta básica 14kg", "produtoId": "cesta-basica-14kg", "kg_por_kit": 14, "produto_id": "cesta-basica-14kg", "quantidade": 1, "valorTotal": 150, "alimentosKg": 14, "kgAlimentos": 14, "totalPedido": 150, "valor_total": 150, "alimentos_kg": 14, "kgPorUnidade": 14, "kg_alimentos": 14, "valorUnitario": 150, "kg_por_unidade": 14, "valor_unitario": 150, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-cesta-basica-14kg-1797543031227", "external_reference": "kit-alimento-cesta-basica-14kg-1797543031227", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-fa5cb0f9-7dd1-4bdf-bdaa-a029539f0f35	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-fa5cb0f9-7dd1-4bdf-bdaa-a029539f0f35	\N	\N	150.00	\N	f	\N	\N	\N
d3c5803c-0d49-4ad7-aa6b-49cf7ba6166c	kit-alimento-familia-protegida-10kg-1797543031166	\N	\N	aguardando_pagamento	kit-alimento	Kit Família Protegida 10kg	kit-alimentacao	\N	\N	\N	\N	1	120	0	120	120	retirada	\N	\N	\N	\N	\N	2026-12-17 21:30:31.351+00	2026-12-17 21:30:31.351+00	\N	\N	\N	\N	\N	0	\N	{"kg": 10, "kit": "familia-protegida-10kg", "tipo": "kit-alimento", "admin": false, "kitId": "familia-protegida-10kg", "teste": false, "valor": 120, "kit_id": "familia-protegida-10kg", "origem": "checkout-kit-solidario", "titulo": "Kit Família Protegida 10kg", "kgRacao": 0, "kgTotal": 10, "produto": "familia-protegida-10kg", "racaoKg": 0, "kgPorKit": 10, "kg_racao": 0, "kg_total": 10, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit família protegida 10kg", "produtoId": "familia-protegida-10kg", "kg_por_kit": 10, "produto_id": "familia-protegida-10kg", "quantidade": 1, "valorTotal": 120, "alimentosKg": 10, "kgAlimentos": 10, "totalPedido": 120, "valor_total": 120, "alimentos_kg": 10, "kgPorUnidade": 10, "kg_alimentos": 10, "valorUnitario": 120, "kg_por_unidade": 10, "valor_unitario": 120, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-familia-protegida-10kg-1797543031166", "external_reference": "kit-alimento-familia-protegida-10kg-1797543031166", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-708a0387-548b-47b9-b998-75718972f336	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-708a0387-548b-47b9-b998-75718972f336	\N	\N	120.00	\N	f	\N	\N	\N
e64b7e6b-563d-47b5-905d-2f83e20a9be4	racao-patinhas-felizes-5kg-1797543032179	\N	\N	aguardando_pagamento	kit_racao	Kit Patinhas Felizes 5kg	racao	\N	\N	\N	\N	1	75	0	75	75	retirada	\N	\N	\N	\N	\N	2026-12-17 21:30:32.336+00	2026-12-17 21:30:32.336+00	\N	\N	\N	\N	\N	0	\N	{"kit": "patinhas-felizes-5kg", "tipo": "kit_racao", "kitId": "patinhas-felizes-5kg", "valor": 75, "kit_id": "patinhas-felizes-5kg", "origem": "checkout-kit-solidario", "titulo": "Kit Patinhas Felizes 5kg", "kgRacao": 5, "kgTotal": 5, "produto": "patinhas-felizes-5kg", "racaoKg": 5, "kg_racao": 5, "kg_total": 5, "racao_kg": 5, "categoria": "racao", "descricao": "Contribuição para compra, transporte e entrega de ração.", "produtoId": "patinhas-felizes-5kg", "produto_id": "patinhas-felizes-5kg", "quantidade": 1, "valorTotal": 75, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 75, "valor_total": 75, "alimentos_kg": 0, "kgPorUnidade": 5, "kg_alimentos": 0, "valorUnitario": 75, "kg_por_unidade": 5, "valor_unitario": 75, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-patinhas-felizes-5kg-1797543032179", "external_reference": "racao-patinhas-felizes-5kg-1797543032179", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-c3b658e4-514d-4a49-8fb7-683769ad2ca6	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-c3b658e4-514d-4a49-8fb7-683769ad2ca6	\N	\N	75.00	\N	f	\N	\N	\N
372a180e-6eee-4a48-ad2c-bfab0dae1a3f	racao-protetor-animal-10kg-1797543032537	\N	\N	aguardando_pagamento	kit_racao	Kit Protetor Animal 10kg	racao	\N	\N	\N	\N	1	150	0	150	150	retirada	\N	\N	\N	\N	\N	2026-12-17 21:30:32.666+00	2026-12-17 21:30:32.666+00	\N	\N	\N	\N	\N	0	\N	{"kit": "protetor-animal-10kg", "tipo": "kit_racao", "kitId": "protetor-animal-10kg", "valor": 150, "kit_id": "protetor-animal-10kg", "origem": "checkout-kit-solidario", "titulo": "Kit Protetor Animal 10kg", "kgRacao": 10, "kgTotal": 10, "produto": "protetor-animal-10kg", "racaoKg": 10, "kg_racao": 10, "kg_total": 10, "racao_kg": 10, "categoria": "racao", "descricao": "Apoio maior para protetores e ações de cuidado animal.", "produtoId": "protetor-animal-10kg", "produto_id": "protetor-animal-10kg", "quantidade": 1, "valorTotal": 150, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 150, "valor_total": 150, "alimentos_kg": 0, "kgPorUnidade": 10, "kg_alimentos": 0, "valorUnitario": 150, "kg_por_unidade": 10, "valor_unitario": 150, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-protetor-animal-10kg-1797543032537", "external_reference": "racao-protetor-animal-10kg-1797543032537", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-dd6c834f-f518-418c-86b2-9772754a02fc	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-dd6c834f-f518-418c-86b2-9772754a02fc	\N	\N	150.00	\N	f	\N	\N	\N
ab52e47b-a1db-468a-bf42-0d77cd3519a2	kit-alimento-familia-protegida-10kg-1797542645011	\N	\N	aguardando_pagamento	kit-alimento	Kit Família Protegida 10kg	kit-alimentacao	\N	\N	\N	\N	1	120	0	120	120	retirada	\N	\N	\N	\N	\N	2026-12-17 21:24:05.144+00	2026-12-17 21:24:05.144+00	\N	\N	\N	\N	\N	0	\N	{"kg": 10, "kit": "familia-protegida-10kg", "tipo": "kit-alimento", "admin": false, "kitId": "familia-protegida-10kg", "teste": false, "valor": 120, "kit_id": "familia-protegida-10kg", "origem": "checkout-kit-solidario", "titulo": "Kit Família Protegida 10kg", "kgRacao": 0, "kgTotal": 10, "produto": "familia-protegida-10kg", "racaoKg": 0, "kgPorKit": 10, "kg_racao": 0, "kg_total": 10, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit família protegida 10kg", "produtoId": "familia-protegida-10kg", "kg_por_kit": 10, "produto_id": "familia-protegida-10kg", "quantidade": 1, "valorTotal": 120, "alimentosKg": 10, "kgAlimentos": 10, "totalPedido": 120, "valor_total": 120, "alimentos_kg": 10, "kgPorUnidade": 10, "kg_alimentos": 10, "valorUnitario": 120, "kg_por_unidade": 10, "valor_unitario": 120, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-familia-protegida-10kg-1797542645011", "external_reference": "kit-alimento-familia-protegida-10kg-1797542645011", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-9fd789ac-7ed3-4f52-b114-8feaf446bfec	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-9fd789ac-7ed3-4f52-b114-8feaf446bfec	\N	\N	120.00	\N	f	\N	\N	\N
9f3a19bc-4ae8-41fd-b92c-20b2492a79f4	racao-racao-solidaria-1kg-1797542646605	\N	\N	aguardando_pagamento	kit_racao	Kit Ração Solidária 1kg	racao	\N	\N	\N	\N	1	20	0	20	20	retirada	\N	\N	\N	\N	\N	2026-12-17 21:24:06.741+00	2026-12-17 21:24:06.741+00	\N	\N	\N	\N	\N	0	\N	{"kit": "racao-solidaria-1kg", "tipo": "kit_racao", "kitId": "racao-solidaria-1kg", "valor": 20, "kit_id": "racao-solidaria-1kg", "origem": "checkout-kit-solidario", "titulo": "Kit Ração Solidária 1kg", "kgRacao": 1, "kgTotal": 1, "produto": "racao-solidaria-1kg", "racaoKg": 1, "kg_racao": 1, "kg_total": 1, "racao_kg": 1, "categoria": "racao", "descricao": "Ajuda na compra de ração para cães e gatos em situação de abandono.", "produtoId": "racao-solidaria-1kg", "produto_id": "racao-solidaria-1kg", "quantidade": 1, "valorTotal": 20, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 20, "valor_total": 20, "alimentos_kg": 0, "kgPorUnidade": 1, "kg_alimentos": 0, "valorUnitario": 20, "kg_por_unidade": 1, "valor_unitario": 20, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-racao-solidaria-1kg-1797542646605", "external_reference": "racao-racao-solidaria-1kg-1797542646605", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-ec857ba3-4454-4288-9d6d-42c36d2e7845	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-ec857ba3-4454-4288-9d6d-42c36d2e7845	\N	\N	20.00	\N	f	\N	\N	\N
4dbc07d7-1076-4652-93cb-ebc7d7c17b52	racao-ong-20kg-1797542647267	\N	\N	aguardando_pagamento	kit_racao	Kit ONG 20kg	racao	\N	\N	\N	\N	1	285	0	285	285	retirada	\N	\N	\N	\N	\N	2026-12-17 21:24:07.379+00	2026-12-17 21:24:07.379+00	\N	\N	\N	\N	\N	0	\N	{"kit": "ong-20kg", "tipo": "kit_racao", "kitId": "ong-20kg", "valor": 285, "kit_id": "ong-20kg", "origem": "checkout-kit-solidario", "titulo": "Kit ONG 20kg", "kgRacao": 20, "kgTotal": 20, "produto": "ong-20kg", "racaoKg": 20, "kg_racao": 20, "kg_total": 20, "racao_kg": 20, "categoria": "racao", "descricao": "Apoio maior para protetores e ações de cuidado animal.", "produtoId": "ong-20kg", "produto_id": "ong-20kg", "quantidade": 1, "valorTotal": 285, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 285, "valor_total": 285, "alimentos_kg": 0, "kgPorUnidade": 20, "kg_alimentos": 0, "valorUnitario": 285, "kg_por_unidade": 20, "valor_unitario": 285, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-ong-20kg-1797542647267", "external_reference": "racao-ong-20kg-1797542647267", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-0e314bf2-d016-4c17-8a3f-4b4160992145	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-0e314bf2-d016-4c17-8a3f-4b4160992145	\N	\N	285.00	\N	f	\N	\N	\N
630025de-e2d8-45dc-becc-76a0d71bba43	kit-alimento-cesta-solidaria-5kg-1797543030396	\N	\N	aguardando_pagamento	kit-alimento	Kit Cesta Solidária 5kg	kit-alimentacao	\N	\N	\N	\N	1	55	0	55	55	retirada	\N	\N	\N	\N	\N	2026-12-17 21:30:30.506+00	2026-12-17 21:30:30.506+00	\N	\N	\N	\N	\N	0	\N	{"kg": 5, "kit": "cesta-solidaria-5kg", "tipo": "kit-alimento", "admin": false, "kitId": "cesta-solidaria-5kg", "teste": false, "valor": 55, "kit_id": "cesta-solidaria-5kg", "origem": "checkout-kit-solidario", "titulo": "Kit Cesta Solidária 5kg", "kgRacao": 0, "kgTotal": 5, "produto": "cesta-solidaria-5kg", "racaoKg": 0, "kgPorKit": 5, "kg_racao": 0, "kg_total": 5, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit cesta solidária 5kg", "produtoId": "cesta-solidaria-5kg", "kg_por_kit": 5, "produto_id": "cesta-solidaria-5kg", "quantidade": 1, "valorTotal": 55, "alimentosKg": 5, "kgAlimentos": 5, "totalPedido": 55, "valor_total": 55, "alimentos_kg": 5, "kgPorUnidade": 5, "kg_alimentos": 5, "valorUnitario": 55, "kg_por_unidade": 5, "valor_unitario": 55, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-cesta-solidaria-5kg-1797543030396", "external_reference": "kit-alimento-cesta-solidaria-5kg-1797543030396", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-6e737e59-fa80-4fd9-bc4b-1c1e80af2483	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-6e737e59-fa80-4fd9-bc4b-1c1e80af2483	\N	\N	55.00	\N	f	\N	\N	\N
20327cd4-9ba3-4880-95ee-970b682206a5	racao-racao-solidaria-1kg-1797543031394	\N	\N	aguardando_pagamento	kit_racao	Kit Ração Solidária 1kg	racao	\N	\N	\N	\N	1	20	0	20	20	retirada	\N	\N	\N	\N	\N	2026-12-17 21:30:31.53+00	2026-12-17 21:30:31.53+00	\N	\N	\N	\N	\N	0	\N	{"kit": "racao-solidaria-1kg", "tipo": "kit_racao", "kitId": "racao-solidaria-1kg", "valor": 20, "kit_id": "racao-solidaria-1kg", "origem": "checkout-kit-solidario", "titulo": "Kit Ração Solidária 1kg", "kgRacao": 1, "kgTotal": 1, "produto": "racao-solidaria-1kg", "racaoKg": 1, "kg_racao": 1, "kg_total": 1, "racao_kg": 1, "categoria": "racao", "descricao": "Ajuda na compra de ração para cães e gatos em situação de abandono.", "produtoId": "racao-solidaria-1kg", "produto_id": "racao-solidaria-1kg", "quantidade": 1, "valorTotal": 20, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 20, "valor_total": 20, "alimentos_kg": 0, "kgPorUnidade": 1, "kg_alimentos": 0, "valorUnitario": 20, "kg_por_unidade": 1, "valor_unitario": 20, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-racao-solidaria-1kg-1797543031394", "external_reference": "racao-racao-solidaria-1kg-1797543031394", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-7b7bfeff-4835-4718-ae74-3efdee9970cc	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-7b7bfeff-4835-4718-ae74-3efdee9970cc	\N	\N	20.00	\N	f	\N	\N	\N
9ad7f699-0ebb-4c31-9c2a-339f07759c7c	racao-ong-20kg-1797543033369	\N	\N	aguardando_pagamento	kit_racao	Kit ONG 20kg	racao	\N	\N	\N	\N	1	285	0	285	285	retirada	\N	\N	\N	\N	\N	2026-12-17 21:30:33.492+00	2026-12-17 21:30:33.492+00	\N	\N	\N	\N	\N	0	\N	{"kit": "ong-20kg", "tipo": "kit_racao", "kitId": "ong-20kg", "valor": 285, "kit_id": "ong-20kg", "origem": "checkout-kit-solidario", "titulo": "Kit ONG 20kg", "kgRacao": 20, "kgTotal": 20, "produto": "ong-20kg", "racaoKg": 20, "kg_racao": 20, "kg_total": 20, "racao_kg": 20, "categoria": "racao", "descricao": "Apoio maior para protetores e ações de cuidado animal.", "produtoId": "ong-20kg", "produto_id": "ong-20kg", "quantidade": 1, "valorTotal": 285, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 285, "valor_total": 285, "alimentos_kg": 0, "kgPorUnidade": 20, "kg_alimentos": 0, "valorUnitario": 285, "kg_por_unidade": 20, "valor_unitario": 285, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-ong-20kg-1797543033369", "external_reference": "racao-ong-20kg-1797543033369", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-0b808e56-41ea-4305-8c66-b6d2513968bb	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-0b808e56-41ea-4305-8c66-b6d2513968bb	\N	\N	285.00	\N	f	\N	\N	\N
baf513fb-538f-4c49-8e4f-4336cdec0c87	kit-alimento-cesta-solidaria-5kg-1797561995018	\N	\N	aguardando_pagamento	kit-alimento	Kit Cesta Solidária 5kg	kit-alimentacao	\N	\N	\N	\N	1	55	0	55	55	retirada	\N	\N	\N	\N	\N	2026-12-18 02:46:35.308+00	2026-12-18 02:46:35.308+00	\N	\N	\N	\N	\N	0	\N	{"kg": 5, "kit": "cesta-solidaria-5kg", "tipo": "kit-alimento", "admin": false, "kitId": "cesta-solidaria-5kg", "teste": false, "valor": 55, "kit_id": "cesta-solidaria-5kg", "origem": "checkout-kit-solidario", "titulo": "Kit Cesta Solidária 5kg", "kgRacao": 0, "kgTotal": 5, "produto": "cesta-solidaria-5kg", "racaoKg": 0, "kgPorKit": 5, "kg_racao": 0, "kg_total": 5, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit cesta solidária 5kg", "produtoId": "cesta-solidaria-5kg", "kg_por_kit": 5, "produto_id": "cesta-solidaria-5kg", "quantidade": 1, "valorTotal": 55, "alimentosKg": 5, "kgAlimentos": 5, "totalPedido": 55, "valor_total": 55, "alimentos_kg": 5, "kgPorUnidade": 5, "kg_alimentos": 5, "valorUnitario": 55, "kg_por_unidade": 5, "valor_unitario": 55, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-cesta-solidaria-5kg-1797561995018", "external_reference": "kit-alimento-cesta-solidaria-5kg-1797561995018", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-a06d2fc0-6a78-45f8-a9ea-847cd82d79e6	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-a06d2fc0-6a78-45f8-a9ea-847cd82d79e6	\N	\N	55.00	\N	f	\N	\N	\N
da679d26-9491-4661-b3c7-e0e966549256	racao-ong-20kg-1797565161839	\N	\N	aguardando_pagamento	kit_racao	Kit ONG 20kg	racao	\N	\N	\N	\N	1	285	0	285	285	retirada	\N	\N	\N	\N	\N	2026-12-18 03:39:22.089+00	2026-12-18 03:39:22.089+00	\N	\N	\N	\N	\N	0	\N	{"kit": "ong-20kg", "tipo": "kit_racao", "kitId": "ong-20kg", "valor": 285, "kit_id": "ong-20kg", "origem": "checkout-kit-solidario", "titulo": "Kit ONG 20kg", "kgRacao": 20, "kgTotal": 20, "produto": "ong-20kg", "racaoKg": 20, "kg_racao": 20, "kg_total": 20, "racao_kg": 20, "categoria": "racao", "descricao": "Apoio maior para protetores e ações de cuidado animal.", "produtoId": "ong-20kg", "produto_id": "ong-20kg", "quantidade": 1, "valorTotal": 285, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 285, "valor_total": 285, "alimentos_kg": 0, "kgPorUnidade": 20, "kg_alimentos": 0, "valorUnitario": 285, "kg_por_unidade": 20, "valor_unitario": 285, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-ong-20kg-1797565161839", "external_reference": "racao-ong-20kg-1797565161839", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-7c788305-3a08-4655-b202-8765db54a28f	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-7c788305-3a08-4655-b202-8765db54a28f	\N	\N	285.00	\N	f	\N	\N	\N
d4b9847b-e6a6-45f4-84e0-628e158223b4	racao-protetor-animal-10kg-1797565164070	\N	\N	aguardando_pagamento	kit_racao	Kit Protetor Animal 10kg	racao	\N	\N	\N	\N	1	150	0	150	150	retirada	\N	\N	\N	\N	\N	2026-12-18 03:39:24.19+00	2026-12-18 03:39:24.19+00	\N	\N	\N	\N	\N	0	\N	{"kit": "protetor-animal-10kg", "tipo": "kit_racao", "kitId": "protetor-animal-10kg", "valor": 150, "kit_id": "protetor-animal-10kg", "origem": "checkout-kit-solidario", "titulo": "Kit Protetor Animal 10kg", "kgRacao": 10, "kgTotal": 10, "produto": "protetor-animal-10kg", "racaoKg": 10, "kg_racao": 10, "kg_total": 10, "racao_kg": 10, "categoria": "racao", "descricao": "Apoio maior para protetores e ações de cuidado animal.", "produtoId": "protetor-animal-10kg", "produto_id": "protetor-animal-10kg", "quantidade": 1, "valorTotal": 150, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 150, "valor_total": 150, "alimentos_kg": 0, "kgPorUnidade": 10, "kg_alimentos": 0, "valorUnitario": 150, "kg_por_unidade": 10, "valor_unitario": 150, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-protetor-animal-10kg-1797565164070", "external_reference": "racao-protetor-animal-10kg-1797565164070", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-529b8dbc-e6eb-4465-bfb3-274061e4ed15	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-529b8dbc-e6eb-4465-bfb3-274061e4ed15	\N	\N	150.00	\N	f	\N	\N	\N
fd420135-11c2-41bb-936c-29791bee78ef	racao-patinhas-felizes-5kg-1797565165398	\N	\N	aguardando_pagamento	kit_racao	Kit Patinhas Felizes 5kg	racao	\N	\N	\N	\N	1	75	0	75	75	retirada	\N	\N	\N	\N	\N	2026-12-18 03:39:25.509+00	2026-12-18 03:39:25.509+00	\N	\N	\N	\N	\N	0	\N	{"kit": "patinhas-felizes-5kg", "tipo": "kit_racao", "kitId": "patinhas-felizes-5kg", "valor": 75, "kit_id": "patinhas-felizes-5kg", "origem": "checkout-kit-solidario", "titulo": "Kit Patinhas Felizes 5kg", "kgRacao": 5, "kgTotal": 5, "produto": "patinhas-felizes-5kg", "racaoKg": 5, "kg_racao": 5, "kg_total": 5, "racao_kg": 5, "categoria": "racao", "descricao": "Contribuição para compra, transporte e entrega de ração.", "produtoId": "patinhas-felizes-5kg", "produto_id": "patinhas-felizes-5kg", "quantidade": 1, "valorTotal": 75, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 75, "valor_total": 75, "alimentos_kg": 0, "kgPorUnidade": 5, "kg_alimentos": 0, "valorUnitario": 75, "kg_por_unidade": 5, "valor_unitario": 75, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-patinhas-felizes-5kg-1797565165398", "external_reference": "racao-patinhas-felizes-5kg-1797565165398", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-9e64e81b-a3c0-4887-a3af-e5e62a97973e	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-9e64e81b-a3c0-4887-a3af-e5e62a97973e	\N	\N	75.00	\N	f	\N	\N	\N
56738529-74a4-4dfa-9487-b2d01c2c01bf	racao-racao-solidaria-1kg-1797565166675	\N	\N	aguardando_pagamento	kit_racao	Kit Ração Solidária 1kg	racao	\N	\N	\N	\N	1	20	0	20	20	retirada	\N	\N	\N	\N	\N	2026-12-18 03:39:26.785+00	2026-12-18 03:39:26.785+00	\N	\N	\N	\N	\N	0	\N	{"kit": "racao-solidaria-1kg", "tipo": "kit_racao", "kitId": "racao-solidaria-1kg", "valor": 20, "kit_id": "racao-solidaria-1kg", "origem": "checkout-kit-solidario", "titulo": "Kit Ração Solidária 1kg", "kgRacao": 1, "kgTotal": 1, "produto": "racao-solidaria-1kg", "racaoKg": 1, "kg_racao": 1, "kg_total": 1, "racao_kg": 1, "categoria": "racao", "descricao": "Ajuda na compra de ração para cães e gatos em situação de abandono.", "produtoId": "racao-solidaria-1kg", "produto_id": "racao-solidaria-1kg", "quantidade": 1, "valorTotal": 20, "alimentosKg": 0, "kgAlimentos": 0, "totalPedido": 20, "valor_total": 20, "alimentos_kg": 0, "kgPorUnidade": 1, "kg_alimentos": 0, "valorUnitario": 20, "kg_por_unidade": 1, "valor_unitario": 20, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "racao-racao-solidaria-1kg-1797565166675", "external_reference": "racao-racao-solidaria-1kg-1797565166675", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-15e9403c-1557-4703-9333-9fffe461a134	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-15e9403c-1557-4703-9333-9fffe461a134	\N	\N	20.00	\N	f	\N	\N	\N
fee09068-7e21-4888-ace7-25251e4ebf35	kit-alimento-cesta-basica-14kg-1797565168017	\N	\N	aguardando_pagamento	kit-alimento	Kit Cesta Básica 14kg	kit-alimentacao	\N	\N	\N	\N	1	150	0	150	150	retirada	\N	\N	\N	\N	\N	2026-12-18 03:39:28.138+00	2026-12-18 03:39:28.138+00	\N	\N	\N	\N	\N	0	\N	{"kg": 14, "kit": "cesta-basica-14kg", "tipo": "kit-alimento", "admin": false, "kitId": "cesta-basica-14kg", "teste": false, "valor": 150, "kit_id": "cesta-basica-14kg", "origem": "checkout-kit-solidario", "titulo": "Kit Cesta Básica 14kg", "kgRacao": 0, "kgTotal": 14, "produto": "cesta-basica-14kg", "racaoKg": 0, "kgPorKit": 14, "kg_racao": 0, "kg_total": 14, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit cesta básica 14kg", "produtoId": "cesta-basica-14kg", "kg_por_kit": 14, "produto_id": "cesta-basica-14kg", "quantidade": 1, "valorTotal": 150, "alimentosKg": 14, "kgAlimentos": 14, "totalPedido": 150, "valor_total": 150, "alimentos_kg": 14, "kgPorUnidade": 14, "kg_alimentos": 14, "valorUnitario": 150, "kg_por_unidade": 14, "valor_unitario": 150, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-cesta-basica-14kg-1797565168017", "external_reference": "kit-alimento-cesta-basica-14kg-1797565168017", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-05268c54-4273-44d2-adac-ac8e7eed3f18	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-05268c54-4273-44d2-adac-ac8e7eed3f18	\N	\N	150.00	\N	f	\N	\N	\N
2e6b609d-0074-466a-8256-47bee57ef6d8	kit-alimento-familia-protegida-10kg-1797565169347	\N	\N	aguardando_pagamento	kit-alimento	Kit Família Protegida 10kg	kit-alimentacao	\N	\N	\N	\N	1	120	0	120	120	retirada	\N	\N	\N	\N	\N	2026-12-18 03:39:29.476+00	2026-12-18 03:39:29.476+00	\N	\N	\N	\N	\N	0	\N	{"kg": 10, "kit": "familia-protegida-10kg", "tipo": "kit-alimento", "admin": false, "kitId": "familia-protegida-10kg", "teste": false, "valor": 120, "kit_id": "familia-protegida-10kg", "origem": "checkout-kit-solidario", "titulo": "Kit Família Protegida 10kg", "kgRacao": 0, "kgTotal": 10, "produto": "familia-protegida-10kg", "racaoKg": 0, "kgPorKit": 10, "kg_racao": 0, "kg_total": 10, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit família protegida 10kg", "produtoId": "familia-protegida-10kg", "kg_por_kit": 10, "produto_id": "familia-protegida-10kg", "quantidade": 1, "valorTotal": 120, "alimentosKg": 10, "kgAlimentos": 10, "totalPedido": 120, "valor_total": 120, "alimentos_kg": 10, "kgPorUnidade": 10, "kg_alimentos": 10, "valorUnitario": 120, "kg_por_unidade": 10, "valor_unitario": 120, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-familia-protegida-10kg-1797565169347", "external_reference": "kit-alimento-familia-protegida-10kg-1797565169347", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-f391dfef-742d-4154-bea9-3fb6dacaee09	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-f391dfef-742d-4154-bea9-3fb6dacaee09	\N	\N	120.00	\N	f	\N	\N	\N
3a72ca45-9e5f-43b7-b0ff-a81032e304d0	kit-alimento-cesta-solidaria-5kg-1797565170606	\N	\N	aguardando_pagamento	kit-alimento	Kit Cesta Solidária 5kg	kit-alimentacao	\N	\N	\N	\N	1	55	0	55	55	retirada	\N	\N	\N	\N	\N	2026-12-18 03:39:30.729+00	2026-12-18 03:39:30.729+00	\N	\N	\N	\N	\N	0	\N	{"kg": 5, "kit": "cesta-solidaria-5kg", "tipo": "kit-alimento", "admin": false, "kitId": "cesta-solidaria-5kg", "teste": false, "valor": 55, "kit_id": "cesta-solidaria-5kg", "origem": "checkout-kit-solidario", "titulo": "Kit Cesta Solidária 5kg", "kgRacao": 0, "kgTotal": 5, "produto": "cesta-solidaria-5kg", "racaoKg": 0, "kgPorKit": 5, "kg_racao": 0, "kg_total": 5, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit cesta solidária 5kg", "produtoId": "cesta-solidaria-5kg", "kg_por_kit": 5, "produto_id": "cesta-solidaria-5kg", "quantidade": 1, "valorTotal": 55, "alimentosKg": 5, "kgAlimentos": 5, "totalPedido": 55, "valor_total": 55, "alimentos_kg": 5, "kgPorUnidade": 5, "kg_alimentos": 5, "valorUnitario": 55, "kg_por_unidade": 5, "valor_unitario": 55, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-cesta-solidaria-5kg-1797565170606", "external_reference": "kit-alimento-cesta-solidaria-5kg-1797565170606", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-a9e46f20-ce9d-4562-a99a-043e2fc7dacc	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-a9e46f20-ce9d-4562-a99a-043e2fc7dacc	\N	\N	55.00	\N	f	\N	\N	\N
edae3d5c-2029-4489-9f05-4511956c1236	kit-alimento-alimento-essencial-2kg-1797565171772	\N	\N	aguardando_pagamento	kit-alimento	Kit Alimento Essencial 2kg	kit-alimentacao	\N	\N	\N	\N	1	22	0	22	22	retirada	\N	\N	\N	\N	\N	2026-12-18 03:39:31.899+00	2026-12-18 03:39:31.899+00	\N	\N	\N	\N	\N	0	\N	{"kg": 2, "kit": "alimento-essencial-2kg", "tipo": "kit-alimento", "admin": false, "kitId": "alimento-essencial-2kg", "teste": false, "valor": 22, "kit_id": "alimento-essencial-2kg", "origem": "checkout-kit-solidario", "titulo": "Kit Alimento Essencial 2kg", "kgRacao": 0, "kgTotal": 2, "produto": "alimento-essencial-2kg", "racaoKg": 0, "kgPorKit": 2, "kg_racao": 0, "kg_total": 2, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit alimento essencial 2kg", "produtoId": "alimento-essencial-2kg", "kg_por_kit": 2, "produto_id": "alimento-essencial-2kg", "quantidade": 1, "valorTotal": 22, "alimentosKg": 2, "kgAlimentos": 2, "totalPedido": 22, "valor_total": 22, "alimentos_kg": 2, "kgPorUnidade": 2, "kg_alimentos": 2, "valorUnitario": 22, "kg_por_unidade": 2, "valor_unitario": 22, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-alimento-essencial-2kg-1797565171772", "external_reference": "kit-alimento-alimento-essencial-2kg-1797565171772", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-b3bd5da1-28ad-497a-98fa-98e469aaae74	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-b3bd5da1-28ad-497a-98fa-98e469aaae74	\N	\N	22.00	\N	f	\N	\N	\N
8c6bea94-5ad6-4ece-a30d-463a8f65cc78	kit-alimento-cesta-solidaria-5kg-1797611435674	\N	\N	aguardando_pagamento	kit-alimento	Kit Cesta Solidária 5kg	kit-alimentacao	\N	\N	\N	\N	1	55	0	55	55	retirada	\N	\N	\N	\N	\N	2026-12-18 16:30:35.984+00	2026-12-18 16:30:35.984+00	\N	\N	\N	\N	\N	0	\N	{"kg": 5, "kit": "cesta-solidaria-5kg", "tipo": "kit-alimento", "admin": false, "kitId": "cesta-solidaria-5kg", "teste": false, "valor": 55, "kit_id": "cesta-solidaria-5kg", "origem": "checkout-kit-solidario", "titulo": "Kit Cesta Solidária 5kg", "kgRacao": 0, "kgTotal": 5, "produto": "cesta-solidaria-5kg", "racaoKg": 0, "kgPorKit": 5, "kg_racao": 0, "kg_total": 5, "racao_kg": 0, "categoria": "kit-alimentacao", "descricao": "Doação de kit cesta solidária 5kg", "produtoId": "cesta-solidaria-5kg", "kg_por_kit": 5, "produto_id": "cesta-solidaria-5kg", "quantidade": 1, "valorTotal": 55, "alimentosKg": 5, "kgAlimentos": 5, "totalPedido": 55, "valor_total": 55, "alimentos_kg": 5, "kgPorUnidade": 5, "kg_alimentos": 5, "valorUnitario": 55, "kg_por_unidade": 5, "valor_unitario": 55, "quantidadeTotal": 1, "quantidade_total": 1, "externalReference": "kit-alimento-cesta-solidaria-5kg-1797611435674", "external_reference": "kit-alimento-cesta-solidaria-5kg-1797611435674", "quantidadeTotalCompra": 1, "quantidade_total_compra": 1}	3109178745-57a2f5eb-b8e0-4f01-b364-2fd261f1aa21	https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=3109178745-57a2f5eb-b8e0-4f01-b364-2fd261f1aa21	\N	\N	55.00	\N	f	\N	\N	\N
\.


--
-- Data for Name: pedidos_camisa; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.pedidos_camisa (id, usuario_id, camisa_id, tamanho, quantidade, valor_unitario, valor_total, status, payment_id, payment_method, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: pedidos_clube; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.pedidos_clube (id, membro_id, cpf, nome, email, status, quantidade_comum, incluir_especial, quantidade_total, valor_total, alimento_total_kg, criado_em) FROM stdin;
\.


--
-- Data for Name: pedidos_kit_alimentacao; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.pedidos_kit_alimentacao (id, usuario_id, kit_id, quantidade, valor_unitario, valor_total, status, payment_id, payment_method, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: pedidos_livro; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.pedidos_livro (id, usuario_id, livro_id, quantidade, era_membro, valor_unitario, valor_total, status, payment_id, payment_method, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: pessoas; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.pessoas (id, nome, email, whatsapp, origem, created_at, updated_at) FROM stdin;
3c0bab86-7403-4036-b318-1c3365a279c1	SeuNome	seu_email_pessoal	79999999999	clube	2026-10-09 21:00:23.483272+00	2026-10-09 21:02:57.544+00
a5b1ba5b-9c56-4107-8747-3003b7584c69	TesteFabio	fabiofonsecasantos@hotmail.com	79999999999	clube	2026-10-09 21:48:42.587993+00	2026-10-09 21:48:41.294+00
ccdc0279-c50a-4ec9-bc62-5a3b9ba212c5	nauricio rafael	mauriciorafael95@gmail.com	(79) 98131-4106	clube	2026-10-14 14:37:21.871199+00	2026-10-14 14:37:20.829+00
f141fe86-f2ab-416c-ab37-e6967a9be7e2	Teste Fábio	teste.fabio@example.com	79999999999	clube	2026-10-14 17:34:53.068016+00	2026-10-14 17:34:53.068016+00
f295a90a-8120-47bd-98e2-848931d73dcc	filipe melo	oiuiuouuhihuuju@gmail.com	(79) 99812-3535	clube	2026-10-15 21:44:21.161205+00	2026-10-15 21:44:19.205+00
22db1c27-56cf-4391-bde4-99c7ed6b3b53	thaisa araujo	yyyyyy@gmail.com	(71) 99102-6423	clube	2026-11-09 20:37:49.728881+00	2026-11-09 20:37:48.936+00
c6b62121-d1d3-4583-b5cc-d9655e2c97e5	hflljhfjyfjhvjfjjhcjh	kgjdthgcd@gmail.com	(79) 98785-8988	clube	2026-11-28 00:34:57.12307+00	2026-11-28 02:15:42.389+00
44bc1842-ea7e-4266-8c4b-822fc966bfda	jdgçdhdbvçoh	ituanborh@gmail.com	(79) 99844-4789	clube	2026-11-28 02:18:01.465852+00	2026-11-28 02:18:00.783+00
2e16d107-3879-491d-afa8-5e7e24a5a715	ughvbsb usegigfyiegf	rusbsbvsi@gmail.com	(79) 98888-5888	clube	2026-11-28 02:26:15.223443+00	2026-11-28 02:26:14.832+00
2482b769-9279-46dc-be00-0c78a4d1b509	ggradgvdfvvdv	sdfesggr@gmail.com	(79) 98787-8885	clube	2026-11-28 02:48:35.147171+00	2026-11-28 02:48:34.396+00
d376a3aa-dd4f-4a44-b68d-12ab39087aef	kjglihflyffjy	jhdktdktydtky@gmail.com	(79) 99885-8752	clube	2026-11-28 03:22:17.41156+00	2026-11-28 03:22:17.016+00
85ba3217-5e1a-4114-8eb4-333cb068d229	griopegnghornvorh	jejnvgpregp@gmail.com	(79) 99585-4785	clube	2026-11-28 22:45:05.315744+00	2026-11-28 22:45:04.938+00
879f643e-69c1-4ca9-b8bc-efa834dc62c8	jdhovhrouipshvpspdvb	jhfiuihfpiu@gmail.com	(79) 98577-8962	clube	2026-11-28 22:51:37.290589+00	2026-11-28 22:51:36.881+00
14003fb1-a713-4230-bead-5613d063bbe0	JKGIVGGEOG	gfddtytefd@hotmail.com	(79) 88585-4846	clube	2026-11-28 22:56:07.681153+00	2026-11-28 22:56:06.857+00
0a8186e7-c472-4d13-a21d-e2ef54e87d3f	thaisa araujo	thayaraujo@gmail.com	(79) 99858-6874	clube	2026-11-28 22:58:50.384167+00	2026-11-29 13:51:10.638+00
68c6489e-d43d-40f1-a149-8f89a37a9d63	fabio fonseca	quemtal4@gmail.com	(79) 99855-8778	clube	2026-10-07 22:07:46.353912+00	2026-12-01 03:45:10.541+00
692fac0a-120c-4384-b295-a1eee6f7c31a	thaisa araujo	thayaraujo@hotmail.com	(79) 96585-5698	clube	2026-12-01 03:46:14.122858+00	2026-12-01 03:46:13.628+00
\.


--
-- Data for Name: planos_clube; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.planos_clube (id, nome, descricao, preco, ciclo, beneficios, ativo, created_at) FROM stdin;
313798cd-ba93-4832-852d-bc0cea91afea	Lendário	Plano mensal Lendário do Clube Hot Dogueres.	29.90	MENSAL	Doação mensal: 1 kg de alimento.	t	2026-10-06 16:59:38.760652+00
2b622805-9dd0-4f96-bc23-d50b2086dec6	Fundador	Plano mensal Fundador do Clube Hot Dogueres.	39.90	MENSAL	Doação mensal: 1 kg de alimento.	t	2026-10-06 16:59:38.760652+00
c109419c-aa8f-4204-ae84-a2ab5d326037	Colecionador	Plano mensal Colecionador do Clube Hot Dogueres.	59.90	MENSAL	Doação mensal: 1 kg de alimento.	t	2026-10-06 16:59:38.760652+00
6ee564b6-44bf-4c22-a438-03fb9b10b507	Guardião	Plano mensal Guardião do Clube Hot Dogueres.	89.90	MENSAL	Doação mensal: 3 kg de alimento.	t	2026-10-06 16:59:38.760652+00
9b3625ab-6a1d-413e-a4ef-e642c77b7451	Apoiador	Plano mensal Apoiador do Clube Hot Dogueres.	19.90	MENSAL	Doação mensal: 1 kg de alimento.	t	2026-10-06 16:59:38.760652+00
cae3311e-dfd7-4d1b-8546-ee65ca34cdeb	Eternizados	Plano anual Eternizados do Clube Hot Dogueres.	499.90	ANUAL	Doação: uma cesta básica com aproximadamente 16 itens, equivalente a cerca de 14 kg de alimentos.	t	2026-10-06 16:59:38.760652+00
\.


--
-- Data for Name: ranking_contribuicoes_empresas; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.ranking_contribuicoes_empresas (id, empresa_nome, empresa_documento, tipo_ranking, item_id, item_nome, categoria_item, quantidade, unidade, pontos_por_unidade, pontos_total, status, data_contribuicao, observacao, referencia_evento, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: ranking_itens_pontuacao; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.ranking_itens_pontuacao (id, slug, tipo_ranking, categoria_item, nome, unidade, pontos_por_unidade, sugestao_minima, ativo, observacao, created_at, updated_at) FROM stdin;
20e5f534-924b-4d04-8851-367b8decf59c	agua-copo-garrafa	cota-alimentacao	Bebidas	Água mineral	copo ou garrafa	5.00	\N	t	Pontuação por copo ou garrafa entregue, comprada ou doada.	2026-12-12 17:35:46.393212+00	2026-12-12 17:35:46.393212+00
2f43a733-c411-4943-8253-f8462fb5a06a	refrigerante-unidade	cota-alimentacao	Bebidas	Refrigerante	unidade	10.00	\N	t	Pontuação por unidade.	2026-12-12 17:35:46.393212+00	2026-12-12 17:35:46.393212+00
d61fb3d1-0d2e-45c7-a8b7-0d6d0caeea79	suco-unidade	cota-alimentacao	Bebidas	Suco	unidade	10.00	\N	t	Pontuação por unidade.	2026-12-12 17:35:46.393212+00	2026-12-12 17:35:46.393212+00
ec4007ae-4baa-430c-b485-13f777159b48	pao-kg	cota-alimentacao	Alimentos e insumos	Pão	kg	5.00	\N	t	Pontuação por kg.	2026-12-12 17:35:46.393212+00	2026-12-12 17:35:46.393212+00
87b91a25-6935-45b4-9f80-bd2ddac67797	frutas-verduras-kg	cota-alimentacao	Alimentos e insumos	Frutas e verduras	kg	5.00	\N	t	Pontuação por kg.	2026-12-12 17:35:46.393212+00	2026-12-12 17:35:46.393212+00
30cdd5e5-e946-41a0-99e4-c3ac8be020b2	gelo-pacote	cota-alimentacao	Alimentos e insumos	Gelo	pacote	30.00	\N	t	Pontuação por pacote.	2026-12-12 17:35:46.393212+00	2026-12-12 17:35:46.393212+00
0a285fe8-e238-4244-b74d-ee82272527da	lanche-unidade	cota-alimentacao	Alimentos prontos	Lanche	unidade	10.00	\N	t	Pontuação por lanche entregue.	2026-12-12 17:35:46.393212+00	2026-12-12 17:35:46.393212+00
ac381283-0add-4fd5-a4f2-0c7bfc8e6776	salsicha-kg	cota-alimentacao	Alimentos e insumos	Salsicha	kg	10.00	\N	t	Pontuação por kg.	2026-12-12 17:35:46.393212+00	2026-12-12 17:35:46.393212+00
e24163e3-61ac-47bf-967b-e3f61e19e5d0	condimentos-caixa	cota-alimentacao	Alimentos e insumos	Condimentos: catchup, maionese e mostarda	caixa	50.00	\N	t	Pontuação por caixa.	2026-12-12 17:35:46.393212+00	2026-12-12 17:35:46.393212+00
baaf266a-470b-41f4-9c76-a48a2fa6ac4c	batata-palha-kg	cota-alimentacao	Alimentos e insumos	Batata palha	kg	50.00	\N	t	Pontuação por kg.	2026-12-12 17:35:46.393212+00	2026-12-12 17:35:46.393212+00
bdc103ad-b1f6-443e-8a00-fb92fe22c5c5	almoco-unidade	cota-alimentacao	Alimentos prontos	Almoço	unidade	10.00	\N	t	Pontuação por refeição.	2026-12-12 17:35:46.393212+00	2026-12-12 17:35:46.393212+00
0b9ce1f8-799a-47a1-bc3d-94926f9a2968	embalagens-unidade	cota-alimentacao	Embalagens	Embalagens	unidade	1.00	\N	t	Pontuação por unidade de embalagem.	2026-12-12 17:35:46.393212+00	2026-12-12 17:35:46.393212+00
0bf7c6ff-daa4-4e04-98eb-3f2666d346c9	mesa-cadeira-conjunto	permuta-evento	Estrutura de evento	Aluguel de mesa com cadeira	conjunto	10.00	\N	t	Pontuação por conjunto de mesa com cadeira.	2026-12-12 17:35:46.393212+00	2026-12-12 17:35:46.393212+00
a7ee5f87-ebb6-4842-b0d2-46d062f045fa	toldo-unidade	permuta-evento	Estrutura de evento	Toldo	unidade	100.00	\N	t	Pontuação por toldo.	2026-12-12 17:35:46.393212+00	2026-12-12 17:35:46.393212+00
9590a4ca-2d5f-4d67-b4b8-c4a4636a00ac	palco-completo	permuta-evento	Estrutura de evento	Palco completo	estrutura completa	2500.00	\N	t	Pontuação sugerida para palco completo, por ser item de alto impacto no evento.	2026-12-12 17:35:46.393212+00	2026-12-12 17:35:46.393212+00
5aa7d95e-6ef2-4f3d-b3f4-07d784c6215a	sistema-som-completo	permuta-evento	Estrutura de evento	Sistema de som completo	sistema completo	1500.00	\N	t	Pontuação sugerida para som completo, considerando operação, montagem e importância no evento.	2026-12-12 17:35:46.393212+00	2026-12-12 17:35:46.393212+00
d6814794-9188-4b35-a1c5-5f5f9a12f62f	banheiro-quimico-unidade	permuta-evento	Estrutura de evento	Banheiro químico	unidade	30.00	\N	t	Pontuação por banheiro químico.	2026-12-12 17:35:46.393212+00	2026-12-12 17:35:46.393212+00
d4b0a0f5-f1c9-46fa-9ac4-1ce5008e8d3d	telao-unidade	permuta-evento	Estrutura de evento	Telão	unidade	1000.00	\N	t	Pontuação sugerida para telão, considerando impacto visual e uso durante homenagens.	2026-12-12 17:35:46.393212+00	2026-12-12 17:35:46.393212+00
d71f3b09-39bb-4e3c-85c3-fa656a28ac55	grades-protecao-unidade	permuta-evento	Estrutura de evento	Grades de proteção	unidade	10.00	\N	t	Pontuação por grade de proteção.	2026-12-12 17:35:46.393212+00	2026-12-12 17:35:46.393212+00
68e3ed1f-8eea-492d-aa61-2ad3445954c1	camisas-unidade	permuta-evento	Brindes e uniformes	Camisas	unidade	10.00	\N	t	Pontuação por camisa fornecida.	2026-12-12 17:35:46.393212+00	2026-12-12 17:35:46.393212+00
2c9c5513-ea47-44d1-a7ad-c26049625a7a	banner-unidade	permuta-evento	Comunicação visual	Banner	unidade	30.00	\N	t	Pontuação por banner.	2026-12-12 17:35:46.393212+00	2026-12-12 17:35:46.393212+00
e045c5c6-4537-4cab-91bd-917e246886ba	faixa-unidade	permuta-evento	Comunicação visual	Faixa	unidade	50.00	\N	t	Pontuação por faixa.	2026-12-12 17:35:46.393212+00	2026-12-12 17:35:46.393212+00
abfbe381-be6b-41c0-8a88-0d54e33dda39	panfletos-centena	permuta-evento	Comunicação visual	Panfletos	100 unidades	50.00	\N	t	Pontuação a cada 100 panfletos.	2026-12-12 17:35:46.393212+00	2026-12-12 17:35:46.393212+00
\.


--
-- Data for Name: ranking_pontuacoes; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.ranking_pontuacoes (id, usuario_id, participante_nome, participante_documento, participante_email, participante_telefone, categoria, origem, tipo_acao, descricao, pontos, quantidade, multiplicador, referencia_tabela, referencia_id, external_reference, payment_id, status, aprovado, validado_por, validado_em, observacao, metadata, created_at, updated_at, participante_tipo, valor, criado_em, data_pontuacao) FROM stdin;
2726ca1d-8961-440d-b95f-eb12ddc47183	5e6e0e89-2def-4076-9fa1-2aa8933e49fb	Empresa Teste Ranking LTDA	00000000000000	teste.pj.ranking@email.com	79988887777	empresa	manual	cadastro-ranking	Cadastro inicial de empresa no Ranking do Bem	0	1.00	1.00	\N	\N	teste-cadastro-ranking-pj	\N	aprovado	t	\N	\N	\N	{"teste": true, "origem": "diagnostico-cadastro-ranking", "responsavel": "Responsável Teste", "tipo_cadastro": "empresa"}	2026-12-13 21:11:39.658113+00	2026-12-14 04:42:48.248737+00	empresa	0	2026-12-14 04:32:26.655489+00	2026-12-14 04:42:09.456388+00
b35b7332-1ba6-4e07-806d-f5b59ba4310f	f2b20981-be45-4b05-90f1-e03f02138ed6	Teste Pessoa Física Ranking	00000000000	teste.pf.ranking@email.com	79999999999	pessoa-fisica	manual	cadastro-ranking	Cadastro inicial no Ranking do Bem	0	1.00	1.00	\N	\N	teste-cadastro-ranking-pf	\N	aprovado	t	\N	\N	\N	{"teste": true, "origem": "diagnostico-cadastro-ranking", "tipo_cadastro": "pessoa-fisica"}	2026-12-13 21:11:39.658113+00	2026-12-14 04:42:48.248737+00	pessoa_fisica	0	2026-12-14 04:32:26.655489+00	2026-12-14 04:42:09.456388+00
a852a8a3-b3a4-407e-a23c-591bccbca359	11111111-1111-1111-1111-111111111111	Fábio Teste	\N	\N	\N	pessoa-fisica	automatico	compra_ingresso	Pontos por compra de ingresso aprovada	100	1.00	1.00	\N	\N	\N	\N	aprovado	t	\N	\N	\N	{}	2026-12-18 15:17:04.247341+00	2026-12-18 15:17:04.247341+00	pessoa_fisica	0	2026-12-18 15:17:04.247341+00	2026-12-18 15:17:04.247341+00
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.users (id, email, name, avatar_url, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: usuario_colecao; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.usuario_colecao (id, usuario_id, evento_id, tem_modelo_1, tem_modelo_2, tem_modelo_3, tem_modelo_4, tem_modelo_5, total_ingressos, colecao_completa, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: usuarios; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.usuarios (id, auth_id, nome, email, telefone, cpf, avatar_url, tipo, created_at, updated_at, whatsapp, cnpj, documento, cidade, perfil, origem, destaque, pontos, responsavel, nome_empresa, autoriza_uso_nome_imagem, autorizacao_imagem_nome, texto_autorizacao, data_autorizacao, origem_autorizacao, atualizado_em, estado, razao_social, nome_responsavel, telefone_responsavel, tipo_pessoa, autorizou_ranking, autorizou_uso_nome, autorizou_uso_imagem, autorizacao_nome_imagem, status_ranking, origem_cadastro, metadata) FROM stdin;
c16ee84b-3435-4708-8085-1dc6814e09ad	\N	filtrose agua ltda	thayaraujo@hotmail.com	79981314109		\N	empresa-geral	2026-12-18 00:19:45.082+00	2026-12-18 00:19:46.11404+00	79981314109	22311249000150	\N	Aracaju	empresa	ranking-do-bem	\N	0	Fabio Fonseca	filtrose agua ltda	t	t	Autorização concedida para participação no Ranking do Bem e exibição pública de nome, empresa quando aplicável, cidade, imagem, identificação pública e posição no ranking.	2026-12-18 00:19:43.687+00	cadastro-ranking-do-bem	2026-12-18 00:19:45.082+00	\N	\N	\N	\N	\N	f	f	f	f	ativo	ranking_do_bem	{}
11111111-1111-1111-1111-111111111111	\N	Fábio Teste	teste@email.com	\N	\N	\N	comprador	2026-10-09 02:19:29.156179+00	2026-10-09 02:19:29.156179+00	\N	\N	\N	\N	pessoa-fisica	site	\N	0	\N	\N	f	f	\N	\N	\N	2026-10-09 02:19:29.156179+00	\N	\N	\N	\N	pessoa_fisica	f	f	f	f	ativo	ranking_do_bem	{}
5e6e0e89-2def-4076-9fa1-2aa8933e49fb	\N	Empresa Teste Ranking LTDA	teste.pj.ranking@email.com	79988887777	00000000000000	\N	empresa	2026-12-13 21:11:39.658113+00	2026-12-14 04:42:48.248737+00	79988887777	\N	00000000000000	\N	empresa	site	Empresa cadastrada no Ranking do Bem	0	\N	Empresa Teste Ranking LTDA	f	f	\N	\N	\N	2026-12-14 04:42:48.248737+00	\N	\N	\N	\N	empresa	f	f	f	f	ativo	ranking_do_bem	{}
f2b20981-be45-4b05-90f1-e03f02138ed6	\N	Teste Pessoa Física Ranking	teste.pf.ranking@email.com	79999999999	00000000000	\N	pessoa-fisica	2026-12-13 21:11:39.658113+00	2026-12-14 04:42:48.248737+00	79999999999	\N	00000000000	\N	pessoa-fisica	site	Cadastro realizado no Ranking do Bem	0	\N	\N	f	f	\N	\N	\N	2026-12-14 04:42:48.248737+00	\N	\N	\N	\N	pessoa_fisica	f	f	f	f	ativo	ranking_do_bem	{}
3a595a4e-3cc9-4cf4-9737-f3e48c97f7c0	\N	Teste Debug	teste@exemplo.com	79999999999	52998224725	\N	pessoa-fisica	2026-12-17 13:57:29.973+00	2026-12-17 13:57:29.973+00	79999999999		\N	Aracaju/SE	pessoa-fisica	ranking-do-bem	\N	0	Teste Debug	Teste Debug	t	t	Autorização concedida para participação no Ranking do Bem e exibição pública de nome, empresa quando aplicável, cidade, imagem, identificação pública e posição no ranking.	2026-12-17 13:57:29.973+00	cadastro-ranking-do-bem	2026-12-17 13:57:29.973+00	\N	\N	\N	\N	\N	f	f	f	f	ativo	ranking_do_bem	{}
3bd1f7c8-4726-40c2-b4dd-fbbd26393a12	\N	antonia maria	antonia@gmail.com	79998586894	12345678909	\N	pessoa-fisica	2026-12-17 14:12:59.9+00	2026-12-17 14:12:59.9+00	79998586894		\N	Aracaju/SE	pessoa-fisica	ranking-do-bem	\N	0	antonia maria	antonia maria	t	t	Autorização concedida para participação no Ranking do Bem e exibição pública de nome, empresa quando aplicável, cidade, imagem, identificação pública e posição no ranking.	2026-12-17 14:12:48.36+00	cadastro-ranking-do-bem	2026-12-17 14:12:59.9+00	\N	\N	\N	\N	\N	f	f	f	f	ativo	ranking_do_bem	{}
53976ed1-e523-45a8-8db6-fcb0a5506a62	\N	Fabio F Santos	quemtal4@gmail.com	79981314109	01413253563	\N	pessoa-fisica	2026-12-18 00:05:32.213+00	2026-12-18 00:05:32.499108+00	79981314109		\N	Aracaju	pessoa-fisica	ranking-do-bem	\N	0	Fabio F Santos	Fabio F Santos	t	t	Autorização concedida para participação no Ranking do Bem e exibição pública de nome, empresa quando aplicável, cidade, imagem, identificação pública e posição no ranking.	2026-12-18 00:05:31.61+00	cadastro-ranking-do-bem	2026-12-18 00:05:32.213+00	\N	\N	\N	\N	\N	f	f	f	f	ativo	ranking_do_bem	{}
\.


--
-- Data for Name: usuarios_colecao; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.usuarios_colecao (id, usuario_id, compra_id, evento_id, ingresso_id, codigo_ingresso, qr_code, usado, data_uso, created_at) FROM stdin;
\.


--
-- Data for Name: vendas; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.vendas (id, evento_id, compra_id, vendedor_id, valor_bruto, taxa_plataforma, valor_liquido, status, created_at) FROM stdin;
\.


--
-- Data for Name: schema_migrations; Type: TABLE DATA; Schema: realtime; Owner: -
--

COPY realtime.schema_migrations (version, inserted_at) FROM stdin;
20211116024918	2026-05-02 02:44:22
20211116045059	2026-05-02 02:44:23
20211116050929	2026-05-02 02:44:24
20211116051442	2026-05-02 02:44:25
20211116212300	2026-05-02 02:44:27
20211116213355	2026-05-02 02:44:28
20211116213934	2026-05-02 02:44:29
20211116214523	2026-05-02 02:44:31
20211122062447	2026-05-02 02:44:32
20211124070109	2026-05-02 02:44:33
20211202204204	2026-05-02 02:44:34
20211202204605	2026-05-02 02:44:35
20211210212804	2026-05-02 02:44:39
20211228014915	2026-05-02 02:44:40
20220107221237	2026-05-02 02:44:41
20220228202821	2026-05-02 02:44:42
20220312004840	2026-05-02 02:44:43
20220603231003	2026-05-02 02:44:45
20220603232444	2026-05-02 02:44:46
20220615214548	2026-05-02 02:44:48
20220712093339	2026-05-02 02:44:49
20220908172859	2026-05-02 02:44:50
20220916233421	2026-05-02 02:44:51
20230119133233	2026-05-02 02:44:52
20230128025114	2026-05-02 02:44:54
20230128025212	2026-05-02 02:44:55
20230227211149	2026-05-02 02:44:56
20230228184745	2026-05-02 02:44:57
20230308225145	2026-05-02 02:44:58
20230328144023	2026-05-02 02:45:00
20231018144023	2026-05-02 02:45:01
20231204144023	2026-05-02 02:45:03
20231204144024	2026-05-02 02:45:04
20231204144025	2026-05-02 02:45:05
20240108234812	2026-05-02 02:45:06
20240109165339	2026-05-02 02:45:07
20240227174441	2026-05-02 02:45:09
20240311171622	2026-05-02 02:45:11
20240321100241	2026-05-02 02:45:13
20240401105812	2026-05-02 02:45:17
20240418121054	2026-05-02 02:45:18
20240523004032	2026-05-02 02:45:22
20240618124746	2026-05-02 02:45:23
20240801235015	2026-05-02 02:45:25
20240805133720	2026-05-02 02:45:26
20240827160934	2026-05-02 02:45:27
20240919163303	2026-05-02 02:45:28
20240919163305	2026-05-02 02:45:30
20241019105805	2026-05-02 02:45:31
20241030150047	2026-05-02 02:45:35
20241108114728	2026-05-02 02:45:37
20241121104152	2026-05-02 02:45:38
20241130184212	2026-05-02 02:45:39
20241220035512	2026-05-02 02:45:40
20241220123912	2026-05-02 02:45:41
20241224161212	2026-05-02 02:45:42
20250107150512	2026-05-02 02:45:44
20250110162412	2026-05-02 02:45:45
20250123174212	2026-05-02 02:45:46
20250128220012	2026-05-02 02:45:47
20250506224012	2026-05-02 02:45:48
20250523164012	2026-05-02 02:45:49
20250714121412	2026-05-02 02:45:50
20250905041441	2026-05-02 02:45:51
20251103001201	2026-05-02 02:45:52
20251120212548	2026-05-02 02:45:54
20251120215549	2026-05-02 02:45:55
20260218120000	2026-05-02 02:45:56
20260326120000	2026-05-02 02:45:58
20260514120000	2026-07-17 16:24:35
20260527120000	2026-07-17 16:24:35
20260528120000	2026-07-17 16:24:35
20260603120000	2026-07-17 16:24:35
20260605120000	2026-07-17 16:24:36
20260606110000	2026-07-17 16:24:36
20260616120000	2026-07-17 16:24:36
20260624120000	2026-07-17 16:24:36
20260626120000	2026-07-17 16:24:36
20260706120000	2026-07-17 16:24:36
20260707120000	2026-07-17 16:24:36
20260709120000	2026-07-17 16:24:36
20260714120000	2026-09-10 18:15:08
20260827120000	2026-09-19 21:37:06
20260914120000	2026-10-20 17:59:14
20260916120000	2026-10-20 17:59:14
20260922120000	2026-10-20 17:59:14
20260925120000	2026-10-20 17:59:14
20260928120000	2026-10-20 17:59:14
20261002120000	2026-10-20 17:59:14
20261008120000	2026-10-20 17:59:14
20261009120000	2026-10-20 17:59:14
20261007120000	2026-11-17 21:55:29
20261022120000	2026-11-17 21:55:29
20261027120000	2026-11-17 21:55:29
20261029120000	2026-11-17 21:55:29
20261103130000	2026-11-17 21:55:29
20261111120000	2026-11-17 21:55:29
20261107120000	2026-12-05 22:22:35
20261203120000	2026-12-16 18:04:57
20261207120000	2026-12-16 18:04:57
20261208120000	2026-12-16 18:04:57
\.


--
-- Data for Name: subscription; Type: TABLE DATA; Schema: realtime; Owner: -
--

COPY realtime.subscription (id, subscription_id, entity, filters, claims, created_at, action_filter, selected_columns) FROM stdin;
\.


--
-- Data for Name: bucket_lifecycle_states; Type: TABLE DATA; Schema: storage; Owner: -
--

COPY storage.bucket_lifecycle_states (bucket_id, generation, next_run_at, claim_id, claim_until, continuation, last_started_at, last_completed_at, last_success_at, last_result, failure_count, last_error, updated_at) FROM stdin;
\.


--
-- Data for Name: buckets; Type: TABLE DATA; Schema: storage; Owner: -
--

COPY storage.buckets (id, name, owner, created_at, updated_at, public, avif_autodetection, file_size_limit, allowed_mime_types, owner_id, type, versioning_status, lifecycle_configuration, lifecycle_configuration_generation) FROM stdin;
\.


--
-- Data for Name: buckets_analytics; Type: TABLE DATA; Schema: storage; Owner: -
--

COPY storage.buckets_analytics (name, type, format, created_at, updated_at, id, deleted_at) FROM stdin;
\.


--
-- Data for Name: buckets_vectors; Type: TABLE DATA; Schema: storage; Owner: -
--

COPY storage.buckets_vectors (id, type, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: lifecycle_abandoned_artifacts; Type: TABLE DATA; Schema: storage; Owner: -
--

COPY storage.lifecycle_abandoned_artifacts (bucket_id, key, name, version, attempted_at) FROM stdin;
\.


--
-- Data for Name: migrations; Type: TABLE DATA; Schema: storage; Owner: -
--

COPY storage.migrations (id, name, hash, executed_at) FROM stdin;
0	create-migrations-table	e18db593bcde2aca2a408c4d1100f6abba2195df	2026-05-02 02:42:29.67578
1	initialmigration	6ab16121fbaa08bbd11b712d05f358f9b555d777	2026-05-02 02:42:29.709152
3	pathtoken-column	2cb1b0004b817b29d5b0a971af16bafeede4b70d	2026-05-02 02:42:29.732043
4	add-migrations-rls	427c5b63fe1c5937495d9c635c263ee7a5905058	2026-05-02 02:42:29.741183
5	add-size-functions	79e081a1455b63666c1294a440f8ad4b1e6a7f84	2026-05-02 02:42:29.74352
6	change-column-name-in-get-size	ded78e2f1b5d7e616117897e6443a925965b30d2	2026-05-02 02:42:29.749352
7	add-rls-to-buckets	e7e7f86adbc51049f341dfe8d30256c1abca17aa	2026-05-02 02:42:29.751634
8	add-public-to-buckets	fd670db39ed65f9d08b01db09d6202503ca2bab3	2026-05-02 02:42:29.753752
9	fix-search-function	af597a1b590c70519b464a4ab3be54490712796b	2026-05-02 02:42:29.75581
10	search-files-search-function	b595f05e92f7e91211af1bbfe9c6a13bb3391e16	2026-05-02 02:42:29.757826
11	add-trigger-to-auto-update-updated_at-column	7425bdb14366d1739fa8a18c83100636d74dcaa2	2026-05-02 02:42:29.760143
12	add-automatic-avif-detection-flag	8e92e1266eb29518b6a4c5313ab8f29dd0d08df9	2026-05-02 02:42:29.76254
13	add-bucket-custom-limits	cce962054138135cd9a8c4bcd531598684b25e7d	2026-05-02 02:42:29.764627
14	use-bytes-for-max-size	941c41b346f9802b411f06f30e972ad4744dad27	2026-05-02 02:42:29.766945
15	add-can-insert-object-function	934146bc38ead475f4ef4b555c524ee5d66799e5	2026-05-02 02:42:29.791234
16	add-version	76debf38d3fd07dcfc747ca49096457d95b1221b	2026-05-02 02:42:29.793301
17	drop-owner-foreign-key	f1cbb288f1b7a4c1eb8c38504b80ae2a0153d101	2026-05-02 02:42:29.795333
18	add_owner_id_column_deprecate_owner	e7a511b379110b08e2f214be852c35414749fe66	2026-05-02 02:42:29.798043
19	alter-default-value-objects-id	02e5e22a78626187e00d173dc45f58fa66a4f043	2026-05-02 02:42:29.802598
20	list-objects-with-delimiter	cd694ae708e51ba82bf012bba00caf4f3b6393b7	2026-05-02 02:42:29.805825
21	s3-multipart-uploads	8c804d4a566c40cd1e4cc5b3725a664a9303657f	2026-05-02 02:42:29.811086
22	s3-multipart-uploads-big-ints	9737dc258d2397953c9953d9b86920b8be0cdb73	2026-05-02 02:42:29.825818
23	optimize-search-function	9d7e604cddc4b56a5422dc68c9313f4a1b6f132c	2026-05-02 02:42:29.833142
24	operation-function	8312e37c2bf9e76bbe841aa5fda889206d2bf8aa	2026-05-02 02:42:29.835579
25	custom-metadata	d974c6057c3db1c1f847afa0e291e6165693b990	2026-05-02 02:42:29.838876
26	objects-prefixes	215cabcb7f78121892a5a2037a09fedf9a1ae322	2026-05-02 02:42:29.84112
27	search-v2	859ba38092ac96eb3964d83bf53ccc0b141663a6	2026-05-02 02:42:29.842826
28	object-bucket-name-sorting	c73a2b5b5d4041e39705814fd3a1b95502d38ce4	2026-05-02 02:42:29.844542
29	create-prefixes	ad2c1207f76703d11a9f9007f821620017a66c21	2026-05-02 02:42:29.846197
30	update-object-levels	2be814ff05c8252fdfdc7cfb4b7f5c7e17f0bed6	2026-05-02 02:42:29.847779
31	objects-level-index	b40367c14c3440ec75f19bbce2d71e914ddd3da0	2026-05-02 02:42:29.84946
32	backward-compatible-index-on-objects	e0c37182b0f7aee3efd823298fb3c76f1042c0f7	2026-05-02 02:42:29.851148
33	backward-compatible-index-on-prefixes	b480e99ed951e0900f033ec4eb34b5bdcb4e3d49	2026-05-02 02:42:29.853141
34	optimize-search-function-v1	ca80a3dc7bfef894df17108785ce29a7fc8ee456	2026-05-02 02:42:29.855186
35	add-insert-trigger-prefixes	458fe0ffd07ec53f5e3ce9df51bfdf4861929ccc	2026-05-02 02:42:29.856867
36	optimise-existing-functions	6ae5fca6af5c55abe95369cd4f93985d1814ca8f	2026-05-02 02:42:29.858514
37	add-bucket-name-length-trigger	3944135b4e3e8b22d6d4cbb568fe3b0b51df15c1	2026-05-02 02:42:29.86014
38	iceberg-catalog-flag-on-buckets	02716b81ceec9705aed84aa1501657095b32e5c5	2026-05-02 02:42:29.862599
39	add-search-v2-sort-support	6706c5f2928846abee18461279799ad12b279b78	2026-05-02 02:42:29.870734
40	fix-prefix-race-conditions-optimized	7ad69982ae2d372b21f48fc4829ae9752c518f6b	2026-05-02 02:42:29.872491
41	add-object-level-update-trigger	07fcf1a22165849b7a029deed059ffcde08d1ae0	2026-05-02 02:42:29.874167
42	rollback-prefix-triggers	771479077764adc09e2ea2043eb627503c034cd4	2026-05-02 02:42:29.8758
43	fix-object-level	84b35d6caca9d937478ad8a797491f38b8c2979f	2026-05-02 02:42:29.877404
44	vector-bucket-type	99c20c0ffd52bb1ff1f32fb992f3b351e3ef8fb3	2026-05-02 02:42:29.879011
45	vector-buckets	049e27196d77a7cb76497a85afae669d8b230953	2026-05-02 02:42:29.881263
46	buckets-objects-grants	fedeb96d60fefd8e02ab3ded9fbde05632f84aed	2026-05-02 02:42:29.888551
47	iceberg-table-metadata	649df56855c24d8b36dd4cc1aeb8251aa9ad42c2	2026-05-02 02:42:29.891118
48	iceberg-catalog-ids	e0e8b460c609b9999ccd0df9ad14294613eed939	2026-05-02 02:42:29.893003
49	buckets-objects-grants-postgres	072b1195d0d5a2f888af6b2302a1938dd94b8b3d	2026-05-02 02:42:29.906399
50	search-v2-optimised	6323ac4f850aa14e7387eb32102869578b5bd478	2026-05-02 02:42:29.909467
51	index-backward-compatible-search	2ee395d433f76e38bcd3856debaf6e0e5b674011	2026-05-02 02:42:30.776716
52	drop-not-used-indexes-and-functions	5cc44c8696749ac11dd0dc37f2a3802075f3a171	2026-05-02 02:42:30.778159
53	drop-index-lower-name	d0cb18777d9e2a98ebe0bc5cc7a42e57ebe41854	2026-05-02 02:42:30.784473
54	drop-index-object-level	6289e048b1472da17c31a7eba1ded625a6457e67	2026-05-02 02:42:30.786757
55	prevent-direct-deletes	262a4798d5e0f2e7c8970232e03ce8be695d5819	2026-05-02 02:42:30.788005
57	s3-multipart-uploads-metadata	f127886e00d1b374fadbc7c6b31e09336aad5287	2026-05-02 02:42:30.794115
58	operation-ergonomics	00ca5d483b3fe0d522133d9002ccc5df98365120	2026-05-02 02:42:30.796413
56	fix-optimized-search-function	b823ed1e418101032fa01374edc9a436e54e3ed4	2026-05-02 02:42:30.790997
59	drop-unused-functions	38456f13e39691c2bbb4b5151d0d1cdbabd4a8c4	2026-05-07 17:42:57.992392
60	optimize-existing-functions-again	db35e1c91a9201e59f4fef8d972c2f277d68b157	2026-05-07 17:42:58.02839
61	mark-filename-immutable	fe0096517ae9d60aaec1d110172ba9036dc66bb7	2026-09-10 15:23:01.919147
63	fix-search-name-relative-to-prefix	c7485e417624f795ce8bb2da21927f48e088904d	2026-09-10 15:23:01.982906
64	fix-search-by-timestamp-sqli	0af424ecd388a39bb1645184b222185a12149675	2026-09-10 15:23:02.000358
66	objects-current-version-index	191466c93aa2c46a00e36505577c5fcab8d7cb4b	2026-09-10 15:23:02.036453
67	objects-null-version-index	15bfe8c35b66642b6c78ba60060fa8793bd2207a	2026-09-10 15:23:02.047233
65	objects-key-version-index	da319c4b89ba800ce795d1b699f3a70675138058	2026-09-10 15:23:02.025418
68	bucket-lifecycle-configuration	3c08f6f889922f399519722a932b51007c11bebc	2026-10-20 17:59:19.349246
69	validate-bucket-lifecycle-constraints	4febacaaaa0e61e2b783bef081fe03a287e65eb3	2026-10-20 17:59:19.380183
70	list-objects-with-versions	5c17c3777616cd8d7b18b82835525fa3205af57b	2026-10-20 17:59:19.384558
71	objects-delete-marker-index	6d14858e66c66f8d6accf8a2630aefd1527fddba	2026-10-20 17:59:19.5605
2	storage-schema	cdc19a79b298ce37cc730487821a1a7b06b98105	2026-05-02 02:42:29.710966
62	object-versioning-core	c6567e688f8c4a76887e7c1b117b2d58f4feccba	2026-09-10 15:23:01.944884
72	drop-bucketid-objname-index	302beb09e1b469d7d4db19566f2389d280b64aa3	2026-10-20 17:59:19.667156
73	revoke-grants-to-unused-operations	ba9244051be09f22f714fc0170a2539f8b5f0e68	2026-10-20 17:59:19.674443
74	unlock-object-versioning	dacb58ecb37678de855505b3e1c5aec0d5df7894	2026-11-03 17:51:51.063174
75	enforce-bucket-lifecycle-update-role	8454a556116c985db857d3b99de94a31a68ad273	2026-11-03 17:51:51.114535
76	noncurrent-lifecycle	052cbe11956fd14b85861fc19537c0303b73010e	2026-11-03 17:51:51.128968
77	noncurrent-lifecycle-archived-order-index	d68b03438a987aa1324a0fca68f7078cb2ffb849	2026-11-03 17:51:51.213903
78	noncurrent-lifecycle-archived-due-index	c82ba0e577ec5c3496b1077ff385ce4645497698	2026-11-03 17:51:51.229688
79	lifecycle-writer-coordination	3b38458424d2099e6b2e3cb4233590060f527fe1	2026-11-03 17:51:51.233317
80	revoke-extra-lifecycle-postgres-grants	18cfbf5c5b356469e1e95f3aa1b59ba111d82a06	2026-11-17 21:55:35.303919
81	s3-multipart-uploads-parts-index	ffc7c8ec576435de8231e5d2f5b3f76679fde502	2026-12-05 22:22:41.270182
82	inline-path-helper-functions	f008446378decc202729c220a9f5dec8405732a6	2026-12-16 18:05:03.24935
83	restore-storage-rls	75e8edeb01ff0b52926f1388f7f947ee6c55428c	2026-12-16 22:51:15.186437
\.


--
-- Data for Name: objects; Type: TABLE DATA; Schema: storage; Owner: -
--

COPY storage.objects (id, bucket_id, name, owner, created_at, updated_at, last_accessed_at, metadata, version, owner_id, user_metadata, archived_at, is_delete_marker, is_versioned) FROM stdin;
\.


--
-- Data for Name: s3_multipart_uploads; Type: TABLE DATA; Schema: storage; Owner: -
--

COPY storage.s3_multipart_uploads (id, in_progress_size, upload_signature, bucket_id, key, version, owner_id, created_at, user_metadata, metadata) FROM stdin;
\.


--
-- Data for Name: s3_multipart_uploads_parts; Type: TABLE DATA; Schema: storage; Owner: -
--

COPY storage.s3_multipart_uploads_parts (id, upload_id, size, part_number, bucket_id, key, etag, owner_id, version, created_at) FROM stdin;
\.


--
-- Data for Name: vector_indexes; Type: TABLE DATA; Schema: storage; Owner: -
--

COPY storage.vector_indexes (id, name, bucket_id, data_type, dimension, distance_metric, metadata_configuration, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: secrets; Type: TABLE DATA; Schema: vault; Owner: -
--

COPY vault.secrets (id, name, description, secret, key_id, nonce, created_at, updated_at) FROM stdin;
\.


--
-- Name: refresh_tokens_id_seq; Type: SEQUENCE SET; Schema: auth; Owner: -
--

SELECT pg_catalog.setval('auth.refresh_tokens_id_seq', 138, true);


--
-- Name: subscription_id_seq; Type: SEQUENCE SET; Schema: realtime; Owner: -
--

SELECT pg_catalog.setval('realtime.subscription_id_seq', 1, false);


--
-- Name: mfa_amr_claims amr_id_pk; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.mfa_amr_claims
    ADD CONSTRAINT amr_id_pk PRIMARY KEY (id);


--
-- Name: audit_log_entries audit_log_entries_pkey; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.audit_log_entries
    ADD CONSTRAINT audit_log_entries_pkey PRIMARY KEY (id);


--
-- Name: custom_oauth_providers custom_oauth_providers_identifier_key; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.custom_oauth_providers
    ADD CONSTRAINT custom_oauth_providers_identifier_key UNIQUE (identifier);


--
-- Name: custom_oauth_providers custom_oauth_providers_pkey; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.custom_oauth_providers
    ADD CONSTRAINT custom_oauth_providers_pkey PRIMARY KEY (id);


--
-- Name: flow_state flow_state_pkey; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.flow_state
    ADD CONSTRAINT flow_state_pkey PRIMARY KEY (id);


--
-- Name: identities identities_pkey; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.identities
    ADD CONSTRAINT identities_pkey PRIMARY KEY (id);


--
-- Name: identities identities_provider_id_provider_unique; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.identities
    ADD CONSTRAINT identities_provider_id_provider_unique UNIQUE (provider_id, provider);


--
-- Name: instances instances_pkey; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.instances
    ADD CONSTRAINT instances_pkey PRIMARY KEY (id);


--
-- Name: mfa_amr_claims mfa_amr_claims_session_id_authentication_method_pkey; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.mfa_amr_claims
    ADD CONSTRAINT mfa_amr_claims_session_id_authentication_method_pkey UNIQUE (session_id, authentication_method);


--
-- Name: mfa_challenges mfa_challenges_pkey; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.mfa_challenges
    ADD CONSTRAINT mfa_challenges_pkey PRIMARY KEY (id);


--
-- Name: mfa_factors mfa_factors_last_challenged_at_key; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.mfa_factors
    ADD CONSTRAINT mfa_factors_last_challenged_at_key UNIQUE (last_challenged_at);


--
-- Name: mfa_factors mfa_factors_pkey; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.mfa_factors
    ADD CONSTRAINT mfa_factors_pkey PRIMARY KEY (id);


--
-- Name: mfa_recovery_code_sets mfa_recovery_code_sets_mfa_factor_id_key; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.mfa_recovery_code_sets
    ADD CONSTRAINT mfa_recovery_code_sets_mfa_factor_id_key UNIQUE (mfa_factor_id);


--
-- Name: mfa_recovery_code_sets mfa_recovery_code_sets_pkey; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.mfa_recovery_code_sets
    ADD CONSTRAINT mfa_recovery_code_sets_pkey PRIMARY KEY (id);


--
-- Name: mfa_recovery_code_sets mfa_recovery_code_sets_user_id_key; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.mfa_recovery_code_sets
    ADD CONSTRAINT mfa_recovery_code_sets_user_id_key UNIQUE (user_id);


--
-- Name: mfa_recovery_codes mfa_recovery_codes_pkey; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.mfa_recovery_codes
    ADD CONSTRAINT mfa_recovery_codes_pkey PRIMARY KEY (id);


--
-- Name: oauth_authorizations oauth_authorizations_authorization_code_key; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.oauth_authorizations
    ADD CONSTRAINT oauth_authorizations_authorization_code_key UNIQUE (authorization_code);


--
-- Name: oauth_authorizations oauth_authorizations_authorization_id_key; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.oauth_authorizations
    ADD CONSTRAINT oauth_authorizations_authorization_id_key UNIQUE (authorization_id);


--
-- Name: oauth_authorizations oauth_authorizations_pkey; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.oauth_authorizations
    ADD CONSTRAINT oauth_authorizations_pkey PRIMARY KEY (id);


--
-- Name: oauth_client_states oauth_client_states_pkey; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.oauth_client_states
    ADD CONSTRAINT oauth_client_states_pkey PRIMARY KEY (id);


--
-- Name: oauth_clients oauth_clients_pkey; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.oauth_clients
    ADD CONSTRAINT oauth_clients_pkey PRIMARY KEY (id);


--
-- Name: oauth_consents oauth_consents_pkey; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.oauth_consents
    ADD CONSTRAINT oauth_consents_pkey PRIMARY KEY (id);


--
-- Name: oauth_consents oauth_consents_user_client_unique; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.oauth_consents
    ADD CONSTRAINT oauth_consents_user_client_unique UNIQUE (user_id, client_id);


--
-- Name: one_time_tokens one_time_tokens_pkey; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.one_time_tokens
    ADD CONSTRAINT one_time_tokens_pkey PRIMARY KEY (id);


--
-- Name: refresh_tokens refresh_tokens_pkey; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.refresh_tokens
    ADD CONSTRAINT refresh_tokens_pkey PRIMARY KEY (id);


--
-- Name: refresh_tokens refresh_tokens_token_unique; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.refresh_tokens
    ADD CONSTRAINT refresh_tokens_token_unique UNIQUE (token);


--
-- Name: saml_providers saml_providers_entity_id_key; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.saml_providers
    ADD CONSTRAINT saml_providers_entity_id_key UNIQUE (entity_id);


--
-- Name: saml_providers saml_providers_pkey; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.saml_providers
    ADD CONSTRAINT saml_providers_pkey PRIMARY KEY (id);


--
-- Name: saml_relay_states saml_relay_states_pkey; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.saml_relay_states
    ADD CONSTRAINT saml_relay_states_pkey PRIMARY KEY (id);


--
-- Name: schema_migrations schema_migrations_pkey; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.schema_migrations
    ADD CONSTRAINT schema_migrations_pkey PRIMARY KEY (version);


--
-- Name: scim_tokens scim_tokens_pkey; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.scim_tokens
    ADD CONSTRAINT scim_tokens_pkey PRIMARY KEY (id);


--
-- Name: scim_users scim_users_pkey; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.scim_users
    ADD CONSTRAINT scim_users_pkey PRIMARY KEY (id);


--
-- Name: sessions sessions_pkey; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.sessions
    ADD CONSTRAINT sessions_pkey PRIMARY KEY (id);


--
-- Name: sso_domains sso_domains_pkey; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.sso_domains
    ADD CONSTRAINT sso_domains_pkey PRIMARY KEY (id);


--
-- Name: sso_providers sso_providers_pkey; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.sso_providers
    ADD CONSTRAINT sso_providers_pkey PRIMARY KEY (id);


--
-- Name: users users_phone_key; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.users
    ADD CONSTRAINT users_phone_key UNIQUE (phone);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- Name: webauthn_challenges webauthn_challenges_pkey; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.webauthn_challenges
    ADD CONSTRAINT webauthn_challenges_pkey PRIMARY KEY (id);


--
-- Name: webauthn_credentials webauthn_credentials_pkey; Type: CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.webauthn_credentials
    ADD CONSTRAINT webauthn_credentials_pkey PRIMARY KEY (id);


--
-- Name: _prisma_migrations _prisma_migrations_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._prisma_migrations
    ADD CONSTRAINT _prisma_migrations_pkey PRIMARY KEY (id);


--
-- Name: camisa_tamanhos camisa_tamanhos_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.camisa_tamanhos
    ADD CONSTRAINT camisa_tamanhos_pkey PRIMARY KEY (id);


--
-- Name: camisas camisas_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.camisas
    ADD CONSTRAINT camisas_pkey PRIMARY KEY (id);


--
-- Name: clube_compras_processadas clube_compras_processadas_external_reference_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.clube_compras_processadas
    ADD CONSTRAINT clube_compras_processadas_external_reference_key UNIQUE (external_reference);


--
-- Name: clube_compras_processadas clube_compras_processadas_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.clube_compras_processadas
    ADD CONSTRAINT clube_compras_processadas_pkey PRIMARY KEY (id);


--
-- Name: clube_membros_pedidos clube_membros_pedidos_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.clube_membros_pedidos
    ADD CONSTRAINT clube_membros_pedidos_pkey PRIMARY KEY (id);


--
-- Name: clube_membros clube_membros_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.clube_membros
    ADD CONSTRAINT clube_membros_pkey PRIMARY KEY (id);


--
-- Name: colecao_usuario colecao_usuario_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.colecao_usuario
    ADD CONSTRAINT colecao_usuario_pkey PRIMARY KEY (id);


--
-- Name: colecionador_ingressos colecionador_ingressos_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.colecionador_ingressos
    ADD CONSTRAINT colecionador_ingressos_pkey PRIMARY KEY (id);


--
-- Name: colecionador_ingressos colecionador_ingressos_unico_por_compra; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.colecionador_ingressos
    ADD CONSTRAINT colecionador_ingressos_unico_por_compra UNIQUE (pasta_id, external_reference, ingresso_id);


--
-- Name: colecionador_pastas colecionador_pastas_cpf_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.colecionador_pastas
    ADD CONSTRAINT colecionador_pastas_cpf_key UNIQUE (cpf);


--
-- Name: colecionador_pastas colecionador_pastas_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.colecionador_pastas
    ADD CONSTRAINT colecionador_pastas_pkey PRIMARY KEY (id);


--
-- Name: compras_clube compras_clube_external_reference_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.compras_clube
    ADD CONSTRAINT compras_clube_external_reference_key UNIQUE (external_reference);


--
-- Name: compras_clube compras_clube_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.compras_clube
    ADD CONSTRAINT compras_clube_pkey PRIMARY KEY (id);


--
-- Name: compras_ingressos compras_ingressos_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.compras_ingressos
    ADD CONSTRAINT compras_ingressos_pkey PRIMARY KEY (id);


--
-- Name: compras compras_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.compras
    ADD CONSTRAINT compras_pkey PRIMARY KEY (id);


--
-- Name: contador_paginas contador_paginas_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.contador_paginas
    ADD CONSTRAINT contador_paginas_pkey PRIMARY KEY (path);


--
-- Name: contador_paginas_visitantes contador_paginas_visitantes_path_visitante_unique; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.contador_paginas_visitantes
    ADD CONSTRAINT contador_paginas_visitantes_path_visitante_unique UNIQUE (path, visitante_id);


--
-- Name: contador_paginas_visitantes contador_paginas_visitantes_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.contador_paginas_visitantes
    ADD CONSTRAINT contador_paginas_visitantes_pkey PRIMARY KEY (id);


--
-- Name: eventos eventos_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.eventos
    ADD CONSTRAINT eventos_pkey PRIMARY KEY (id);


--
-- Name: ingressos_estoque ingressos_estoque_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ingressos_estoque
    ADD CONSTRAINT ingressos_estoque_pkey PRIMARY KEY (numero);


--
-- Name: ingressos ingressos_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ingressos
    ADD CONSTRAINT ingressos_pkey PRIMARY KEY (id);


--
-- Name: kits_alimentacao kits_alimentacao_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.kits_alimentacao
    ADD CONSTRAINT kits_alimentacao_pkey PRIMARY KEY (id);


--
-- Name: livros livros_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.livros
    ADD CONSTRAINT livros_pkey PRIMARY KEY (id);


--
-- Name: lotes lotes_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.lotes
    ADD CONSTRAINT lotes_pkey PRIMARY KEY (id);


--
-- Name: membros_clube membros_clube_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.membros_clube
    ADD CONSTRAINT membros_clube_pkey PRIMARY KEY (id);


--
-- Name: modelos_ingresso modelos_ingresso_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.modelos_ingresso
    ADD CONSTRAINT modelos_ingresso_pkey PRIMARY KEY (id);


--
-- Name: notificacoes notificacoes_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.notificacoes
    ADD CONSTRAINT notificacoes_pkey PRIMARY KEY (id);


--
-- Name: pagamentos pagamentos_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pagamentos
    ADD CONSTRAINT pagamentos_pkey PRIMARY KEY (id);


--
-- Name: parceiros_empresas parceiros_empresas_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.parceiros_empresas
    ADD CONSTRAINT parceiros_empresas_pkey PRIMARY KEY (id);


--
-- Name: pedido_itens_clube pedido_itens_clube_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pedido_itens_clube
    ADD CONSTRAINT pedido_itens_clube_pkey PRIMARY KEY (id);


--
-- Name: pedidos_camisa pedidos_camisa_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pedidos_camisa
    ADD CONSTRAINT pedidos_camisa_pkey PRIMARY KEY (id);


--
-- Name: pedidos_clube pedidos_clube_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pedidos_clube
    ADD CONSTRAINT pedidos_clube_pkey PRIMARY KEY (id);


--
-- Name: pedidos_kit_alimentacao pedidos_kit_alimentacao_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pedidos_kit_alimentacao
    ADD CONSTRAINT pedidos_kit_alimentacao_pkey PRIMARY KEY (id);


--
-- Name: pedidos_livro pedidos_livro_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pedidos_livro
    ADD CONSTRAINT pedidos_livro_pkey PRIMARY KEY (id);


--
-- Name: pedidos pedidos_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pedidos
    ADD CONSTRAINT pedidos_pkey PRIMARY KEY (id);


--
-- Name: pessoas pessoas_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pessoas
    ADD CONSTRAINT pessoas_pkey PRIMARY KEY (id);


--
-- Name: planos_clube planos_clube_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.planos_clube
    ADD CONSTRAINT planos_clube_pkey PRIMARY KEY (id);


--
-- Name: ranking_contribuicoes_empresas ranking_contribuicoes_empresas_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ranking_contribuicoes_empresas
    ADD CONSTRAINT ranking_contribuicoes_empresas_pkey PRIMARY KEY (id);


--
-- Name: ranking_itens_pontuacao ranking_itens_pontuacao_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ranking_itens_pontuacao
    ADD CONSTRAINT ranking_itens_pontuacao_pkey PRIMARY KEY (id);


--
-- Name: ranking_itens_pontuacao ranking_itens_pontuacao_slug_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ranking_itens_pontuacao
    ADD CONSTRAINT ranking_itens_pontuacao_slug_key UNIQUE (slug);


--
-- Name: ranking_pontuacoes ranking_pontuacoes_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ranking_pontuacoes
    ADD CONSTRAINT ranking_pontuacoes_pkey PRIMARY KEY (id);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- Name: usuario_colecao usuario_colecao_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.usuario_colecao
    ADD CONSTRAINT usuario_colecao_pkey PRIMARY KEY (id);


--
-- Name: usuarios_colecao usuarios_colecao_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.usuarios_colecao
    ADD CONSTRAINT usuarios_colecao_pkey PRIMARY KEY (id);


--
-- Name: usuarios usuarios_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.usuarios
    ADD CONSTRAINT usuarios_pkey PRIMARY KEY (id);


--
-- Name: vendas vendas_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.vendas
    ADD CONSTRAINT vendas_pkey PRIMARY KEY (id);


--
-- Name: messages messages_payload_exclusive; Type: CHECK CONSTRAINT; Schema: realtime; Owner: -
--

ALTER TABLE realtime.messages
    ADD CONSTRAINT messages_payload_exclusive CHECK (((payload IS NULL) OR (binary_payload IS NULL))) NOT VALID;


--
-- Name: messages messages_pkey; Type: CONSTRAINT; Schema: realtime; Owner: -
--

ALTER TABLE ONLY realtime.messages
    ADD CONSTRAINT messages_pkey PRIMARY KEY (id, inserted_at);


--
-- Name: subscription pk_subscription; Type: CONSTRAINT; Schema: realtime; Owner: -
--

ALTER TABLE ONLY realtime.subscription
    ADD CONSTRAINT pk_subscription PRIMARY KEY (id);


--
-- Name: schema_migrations schema_migrations_pkey; Type: CONSTRAINT; Schema: realtime; Owner: -
--

ALTER TABLE ONLY realtime.schema_migrations
    ADD CONSTRAINT schema_migrations_pkey PRIMARY KEY (version);


--
-- Name: bucket_lifecycle_states bucket_lifecycle_states_pkey; Type: CONSTRAINT; Schema: storage; Owner: -
--

ALTER TABLE ONLY storage.bucket_lifecycle_states
    ADD CONSTRAINT bucket_lifecycle_states_pkey PRIMARY KEY (bucket_id);


--
-- Name: buckets_analytics buckets_analytics_pkey; Type: CONSTRAINT; Schema: storage; Owner: -
--

ALTER TABLE ONLY storage.buckets_analytics
    ADD CONSTRAINT buckets_analytics_pkey PRIMARY KEY (id);


--
-- Name: buckets buckets_pkey; Type: CONSTRAINT; Schema: storage; Owner: -
--

ALTER TABLE ONLY storage.buckets
    ADD CONSTRAINT buckets_pkey PRIMARY KEY (id);


--
-- Name: buckets_vectors buckets_vectors_pkey; Type: CONSTRAINT; Schema: storage; Owner: -
--

ALTER TABLE ONLY storage.buckets_vectors
    ADD CONSTRAINT buckets_vectors_pkey PRIMARY KEY (id);


--
-- Name: lifecycle_abandoned_artifacts lifecycle_abandoned_artifacts_pkey; Type: CONSTRAINT; Schema: storage; Owner: -
--

ALTER TABLE ONLY storage.lifecycle_abandoned_artifacts
    ADD CONSTRAINT lifecycle_abandoned_artifacts_pkey PRIMARY KEY (bucket_id, key);


--
-- Name: migrations migrations_name_key; Type: CONSTRAINT; Schema: storage; Owner: -
--

ALTER TABLE ONLY storage.migrations
    ADD CONSTRAINT migrations_name_key UNIQUE (name);


--
-- Name: migrations migrations_pkey; Type: CONSTRAINT; Schema: storage; Owner: -
--

ALTER TABLE ONLY storage.migrations
    ADD CONSTRAINT migrations_pkey PRIMARY KEY (id);


--
-- Name: objects objects_pkey; Type: CONSTRAINT; Schema: storage; Owner: -
--

ALTER TABLE ONLY storage.objects
    ADD CONSTRAINT objects_pkey PRIMARY KEY (id);


--
-- Name: s3_multipart_uploads_parts s3_multipart_uploads_parts_pkey; Type: CONSTRAINT; Schema: storage; Owner: -
--

ALTER TABLE ONLY storage.s3_multipart_uploads_parts
    ADD CONSTRAINT s3_multipart_uploads_parts_pkey PRIMARY KEY (id);


--
-- Name: s3_multipart_uploads s3_multipart_uploads_pkey; Type: CONSTRAINT; Schema: storage; Owner: -
--

ALTER TABLE ONLY storage.s3_multipart_uploads
    ADD CONSTRAINT s3_multipart_uploads_pkey PRIMARY KEY (id);


--
-- Name: vector_indexes vector_indexes_pkey; Type: CONSTRAINT; Schema: storage; Owner: -
--

ALTER TABLE ONLY storage.vector_indexes
    ADD CONSTRAINT vector_indexes_pkey PRIMARY KEY (id);


--
-- Name: audit_logs_instance_id_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX audit_logs_instance_id_idx ON auth.audit_log_entries USING btree (instance_id);


--
-- Name: confirmation_token_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE UNIQUE INDEX confirmation_token_idx ON auth.users USING btree (confirmation_token) WHERE ((confirmation_token)::text !~ '^[0-9 ]*$'::text);


--
-- Name: custom_oauth_providers_created_at_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX custom_oauth_providers_created_at_idx ON auth.custom_oauth_providers USING btree (created_at);


--
-- Name: custom_oauth_providers_enabled_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX custom_oauth_providers_enabled_idx ON auth.custom_oauth_providers USING btree (enabled);


--
-- Name: custom_oauth_providers_identifier_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX custom_oauth_providers_identifier_idx ON auth.custom_oauth_providers USING btree (identifier);


--
-- Name: custom_oauth_providers_provider_type_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX custom_oauth_providers_provider_type_idx ON auth.custom_oauth_providers USING btree (provider_type);


--
-- Name: email_change_token_current_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE UNIQUE INDEX email_change_token_current_idx ON auth.users USING btree (email_change_token_current) WHERE ((email_change_token_current)::text !~ '^[0-9 ]*$'::text);


--
-- Name: email_change_token_new_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE UNIQUE INDEX email_change_token_new_idx ON auth.users USING btree (email_change_token_new) WHERE ((email_change_token_new)::text !~ '^[0-9 ]*$'::text);


--
-- Name: factor_id_created_at_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX factor_id_created_at_idx ON auth.mfa_factors USING btree (user_id, created_at);


--
-- Name: flow_state_created_at_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX flow_state_created_at_idx ON auth.flow_state USING btree (created_at DESC);


--
-- Name: identities_email_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX identities_email_idx ON auth.identities USING btree (email text_pattern_ops);


--
-- Name: INDEX identities_email_idx; Type: COMMENT; Schema: auth; Owner: -
--

COMMENT ON INDEX auth.identities_email_idx IS 'Auth: Ensures indexed queries on the email column';


--
-- Name: identities_user_id_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX identities_user_id_idx ON auth.identities USING btree (user_id);


--
-- Name: idx_auth_code; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX idx_auth_code ON auth.flow_state USING btree (auth_code);


--
-- Name: idx_oauth_client_states_created_at; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX idx_oauth_client_states_created_at ON auth.oauth_client_states USING btree (created_at);


--
-- Name: idx_user_id_auth_method; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX idx_user_id_auth_method ON auth.flow_state USING btree (user_id, authentication_method);


--
-- Name: idx_users_created_at_desc; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX idx_users_created_at_desc ON auth.users USING btree (created_at DESC);


--
-- Name: idx_users_email; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX idx_users_email ON auth.users USING btree (email);


--
-- Name: idx_users_last_sign_in_at_desc; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX idx_users_last_sign_in_at_desc ON auth.users USING btree (last_sign_in_at DESC);


--
-- Name: idx_users_name; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX idx_users_name ON auth.users USING btree (((raw_user_meta_data ->> 'name'::text))) WHERE ((raw_user_meta_data ->> 'name'::text) IS NOT NULL);


--
-- Name: mfa_challenge_created_at_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX mfa_challenge_created_at_idx ON auth.mfa_challenges USING btree (created_at DESC);


--
-- Name: mfa_factors_user_friendly_name_unique; Type: INDEX; Schema: auth; Owner: -
--

CREATE UNIQUE INDEX mfa_factors_user_friendly_name_unique ON auth.mfa_factors USING btree (friendly_name, user_id) WHERE (TRIM(BOTH FROM friendly_name) <> ''::text);


--
-- Name: mfa_factors_user_id_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX mfa_factors_user_id_idx ON auth.mfa_factors USING btree (user_id);


--
-- Name: mfa_recovery_codes_set_id_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX mfa_recovery_codes_set_id_idx ON auth.mfa_recovery_codes USING btree (mfa_recovery_code_set_id);


--
-- Name: oauth_auth_pending_exp_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX oauth_auth_pending_exp_idx ON auth.oauth_authorizations USING btree (expires_at) WHERE (status = 'pending'::auth.oauth_authorization_status);


--
-- Name: oauth_clients_deleted_at_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX oauth_clients_deleted_at_idx ON auth.oauth_clients USING btree (deleted_at);


--
-- Name: oauth_consents_active_client_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX oauth_consents_active_client_idx ON auth.oauth_consents USING btree (client_id) WHERE (revoked_at IS NULL);


--
-- Name: oauth_consents_active_user_client_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX oauth_consents_active_user_client_idx ON auth.oauth_consents USING btree (user_id, client_id) WHERE (revoked_at IS NULL);


--
-- Name: oauth_consents_user_order_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX oauth_consents_user_order_idx ON auth.oauth_consents USING btree (user_id, granted_at DESC);


--
-- Name: one_time_tokens_link_token_hash_hash_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX one_time_tokens_link_token_hash_hash_idx ON auth.one_time_tokens USING hash (link_token_hash);


--
-- Name: one_time_tokens_relates_to_hash_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX one_time_tokens_relates_to_hash_idx ON auth.one_time_tokens USING hash (relates_to);


--
-- Name: one_time_tokens_token_hash_hash_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX one_time_tokens_token_hash_hash_idx ON auth.one_time_tokens USING hash (token_hash);


--
-- Name: one_time_tokens_user_id_token_type_key; Type: INDEX; Schema: auth; Owner: -
--

CREATE UNIQUE INDEX one_time_tokens_user_id_token_type_key ON auth.one_time_tokens USING btree (user_id, token_type);


--
-- Name: reauthentication_token_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE UNIQUE INDEX reauthentication_token_idx ON auth.users USING btree (reauthentication_token) WHERE ((reauthentication_token)::text !~ '^[0-9 ]*$'::text);


--
-- Name: recovery_token_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE UNIQUE INDEX recovery_token_idx ON auth.users USING btree (recovery_token) WHERE ((recovery_token)::text !~ '^[0-9 ]*$'::text);


--
-- Name: refresh_tokens_instance_id_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX refresh_tokens_instance_id_idx ON auth.refresh_tokens USING btree (instance_id);


--
-- Name: refresh_tokens_instance_id_user_id_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX refresh_tokens_instance_id_user_id_idx ON auth.refresh_tokens USING btree (instance_id, user_id);


--
-- Name: refresh_tokens_parent_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX refresh_tokens_parent_idx ON auth.refresh_tokens USING btree (parent);


--
-- Name: refresh_tokens_session_id_revoked_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX refresh_tokens_session_id_revoked_idx ON auth.refresh_tokens USING btree (session_id, revoked);


--
-- Name: refresh_tokens_updated_at_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX refresh_tokens_updated_at_idx ON auth.refresh_tokens USING btree (updated_at DESC);


--
-- Name: saml_providers_sso_provider_id_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX saml_providers_sso_provider_id_idx ON auth.saml_providers USING btree (sso_provider_id);


--
-- Name: saml_relay_states_created_at_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX saml_relay_states_created_at_idx ON auth.saml_relay_states USING btree (created_at DESC);


--
-- Name: saml_relay_states_for_email_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX saml_relay_states_for_email_idx ON auth.saml_relay_states USING btree (for_email);


--
-- Name: saml_relay_states_sso_provider_id_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX saml_relay_states_sso_provider_id_idx ON auth.saml_relay_states USING btree (sso_provider_id);


--
-- Name: scim_tokens_expires_at_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX scim_tokens_expires_at_idx ON auth.scim_tokens USING btree (expires_at);


--
-- Name: scim_tokens_revoked_at_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX scim_tokens_revoked_at_idx ON auth.scim_tokens USING btree (revoked_at);


--
-- Name: scim_tokens_sso_provider_id_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX scim_tokens_sso_provider_id_idx ON auth.scim_tokens USING btree (sso_provider_id);


--
-- Name: scim_tokens_token_hash_key; Type: INDEX; Schema: auth; Owner: -
--

CREATE UNIQUE INDEX scim_tokens_token_hash_key ON auth.scim_tokens USING btree (token_hash);


--
-- Name: scim_users_created_at_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX scim_users_created_at_idx ON auth.scim_users USING btree (sso_provider_id, created_at, id) WHERE (deleted_at IS NULL);


--
-- Name: scim_users_deleted_at_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX scim_users_deleted_at_idx ON auth.scim_users USING btree (deleted_at);


--
-- Name: scim_users_external_id_key; Type: INDEX; Schema: auth; Owner: -
--

CREATE UNIQUE INDEX scim_users_external_id_key ON auth.scim_users USING btree (sso_provider_id, external_id) WHERE ((external_id IS NOT NULL) AND (deleted_at IS NULL));


--
-- Name: scim_users_id_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX scim_users_id_idx ON auth.scim_users USING btree (sso_provider_id, id) WHERE (deleted_at IS NULL);


--
-- Name: scim_users_sso_provider_id_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX scim_users_sso_provider_id_idx ON auth.scim_users USING btree (sso_provider_id);


--
-- Name: scim_users_updated_at_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX scim_users_updated_at_idx ON auth.scim_users USING btree (sso_provider_id, updated_at, id) WHERE (deleted_at IS NULL);


--
-- Name: scim_users_user_id_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX scim_users_user_id_idx ON auth.scim_users USING btree (user_id);


--
-- Name: scim_users_user_name_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX scim_users_user_name_idx ON auth.scim_users USING btree (sso_provider_id, user_name COLLATE "C", id) WHERE (deleted_at IS NULL);


--
-- Name: scim_users_user_name_key; Type: INDEX; Schema: auth; Owner: -
--

CREATE UNIQUE INDEX scim_users_user_name_key ON auth.scim_users USING btree (sso_provider_id, user_name) WHERE (deleted_at IS NULL);


--
-- Name: sessions_not_after_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX sessions_not_after_idx ON auth.sessions USING btree (not_after DESC);


--
-- Name: sessions_oauth_client_id_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX sessions_oauth_client_id_idx ON auth.sessions USING btree (oauth_client_id);


--
-- Name: sessions_user_id_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX sessions_user_id_idx ON auth.sessions USING btree (user_id);


--
-- Name: sso_domains_domain_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE UNIQUE INDEX sso_domains_domain_idx ON auth.sso_domains USING btree (lower(domain));


--
-- Name: sso_domains_sso_provider_id_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX sso_domains_sso_provider_id_idx ON auth.sso_domains USING btree (sso_provider_id);


--
-- Name: sso_providers_resource_id_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE UNIQUE INDEX sso_providers_resource_id_idx ON auth.sso_providers USING btree (lower(resource_id));


--
-- Name: sso_providers_resource_id_pattern_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX sso_providers_resource_id_pattern_idx ON auth.sso_providers USING btree (resource_id text_pattern_ops);


--
-- Name: unique_phone_factor_per_user; Type: INDEX; Schema: auth; Owner: -
--

CREATE UNIQUE INDEX unique_phone_factor_per_user ON auth.mfa_factors USING btree (user_id, phone);


--
-- Name: user_id_created_at_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX user_id_created_at_idx ON auth.sessions USING btree (user_id, created_at);


--
-- Name: users_email_partial_key; Type: INDEX; Schema: auth; Owner: -
--

CREATE UNIQUE INDEX users_email_partial_key ON auth.users USING btree (email) WHERE (is_sso_user = false);


--
-- Name: INDEX users_email_partial_key; Type: COMMENT; Schema: auth; Owner: -
--

COMMENT ON INDEX auth.users_email_partial_key IS 'Auth: A partial unique index that applies only when is_sso_user is false';


--
-- Name: users_instance_id_email_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX users_instance_id_email_idx ON auth.users USING btree (instance_id, lower((email)::text));


--
-- Name: users_instance_id_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX users_instance_id_idx ON auth.users USING btree (instance_id);


--
-- Name: users_is_anonymous_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX users_is_anonymous_idx ON auth.users USING btree (is_anonymous);


--
-- Name: webauthn_challenges_expires_at_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX webauthn_challenges_expires_at_idx ON auth.webauthn_challenges USING btree (expires_at);


--
-- Name: webauthn_challenges_user_id_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX webauthn_challenges_user_id_idx ON auth.webauthn_challenges USING btree (user_id);


--
-- Name: webauthn_credentials_credential_id_key; Type: INDEX; Schema: auth; Owner: -
--

CREATE UNIQUE INDEX webauthn_credentials_credential_id_key ON auth.webauthn_credentials USING btree (credential_id);


--
-- Name: webauthn_credentials_user_id_idx; Type: INDEX; Schema: auth; Owner: -
--

CREATE INDEX webauthn_credentials_user_id_idx ON auth.webauthn_credentials USING btree (user_id);


--
-- Name: camisa_tamanhos_camisa_id_tamanho_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX camisa_tamanhos_camisa_id_tamanho_key ON public.camisa_tamanhos USING btree (camisa_id, tamanho);


--
-- Name: clube_membros_external_reference_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX clube_membros_external_reference_key ON public.clube_membros USING btree (external_reference);


--
-- Name: clube_membros_pedidos_external_reference_unique; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX clube_membros_pedidos_external_reference_unique ON public.clube_membros_pedidos USING btree (external_reference);


--
-- Name: colecao_usuario_usuario_id_evento_id_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX colecao_usuario_usuario_id_evento_id_key ON public.colecao_usuario USING btree (usuario_id, evento_id);


--
-- Name: idx_camisas_evento; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_camisas_evento ON public.camisas USING btree (evento_id);


--
-- Name: idx_clube_membros_pessoa_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_clube_membros_pessoa_id ON public.clube_membros USING btree (pessoa_id);


--
-- Name: idx_clube_membros_plano; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_clube_membros_plano ON public.clube_membros USING btree (plano);


--
-- Name: idx_clube_membros_status; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_clube_membros_status ON public.clube_membros USING btree (status);


--
-- Name: idx_colecao_usuario; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_colecao_usuario ON public.usuarios_colecao USING btree (usuario_id);


--
-- Name: idx_colecao_usuario_evento; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_colecao_usuario_evento ON public.usuario_colecao USING btree (usuario_id, evento_id);


--
-- Name: idx_colecionador_ingressos_external_reference; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_colecionador_ingressos_external_reference ON public.colecionador_ingressos USING btree (external_reference);


--
-- Name: idx_colecionador_ingressos_pasta; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_colecionador_ingressos_pasta ON public.colecionador_ingressos USING btree (pasta_id);


--
-- Name: idx_colecionador_ingressos_pasta_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_colecionador_ingressos_pasta_id ON public.colecionador_ingressos USING btree (pasta_id);


--
-- Name: idx_colecionador_pastas_cpf; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_colecionador_pastas_cpf ON public.colecionador_pastas USING btree (cpf);


--
-- Name: idx_compras_ingressos_lote; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_compras_ingressos_lote ON public.compras_ingressos USING btree (lote_id);


--
-- Name: idx_compras_ingressos_status; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_compras_ingressos_status ON public.compras_ingressos USING btree (status);


--
-- Name: idx_compras_ingressos_usuario; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_compras_ingressos_usuario ON public.compras_ingressos USING btree (usuario_id);


--
-- Name: idx_contador_paginas_total_acessos; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_contador_paginas_total_acessos ON public.contador_paginas USING btree (total_acessos DESC);


--
-- Name: idx_eventos_data; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_eventos_data ON public.eventos USING btree (data_evento);


--
-- Name: idx_ingressos_evento; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_ingressos_evento ON public.ingressos USING btree (evento_id);


--
-- Name: idx_membros_clube_status; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_membros_clube_status ON public.membros_clube USING btree (status);


--
-- Name: idx_membros_clube_usuario; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_membros_clube_usuario ON public.membros_clube USING btree (usuario_id);


--
-- Name: idx_modelos_evento; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_modelos_evento ON public.modelos_ingresso USING btree (evento_id);


--
-- Name: idx_pagamentos_mp_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_pagamentos_mp_id ON public.pagamentos USING btree (mp_payment_id);


--
-- Name: idx_pagamentos_status; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_pagamentos_status ON public.pagamentos USING btree (status);


--
-- Name: idx_pedidos_camisa_status; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_pedidos_camisa_status ON public.pedidos_camisa USING btree (status);


--
-- Name: idx_pedidos_camisa_usuario; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_pedidos_camisa_usuario ON public.pedidos_camisa USING btree (usuario_id);


--
-- Name: idx_pedidos_categoria; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_pedidos_categoria ON public.pedidos USING btree (categoria);


--
-- Name: idx_pedidos_kit_status; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_pedidos_kit_status ON public.pedidos_kit_alimentacao USING btree (status);


--
-- Name: idx_pedidos_kit_usuario; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_pedidos_kit_usuario ON public.pedidos_kit_alimentacao USING btree (usuario_id);


--
-- Name: idx_pedidos_livro_usuario; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_pedidos_livro_usuario ON public.pedidos_livro USING btree (usuario_id);


--
-- Name: idx_pedidos_projeto; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_pedidos_projeto ON public.pedidos USING btree (projeto);


--
-- Name: idx_pedidos_projeto_revela_consulta; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_pedidos_projeto_revela_consulta ON public.pedidos USING btree (status, projeto, termometro, categoria);


--
-- Name: idx_pedidos_status; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_pedidos_status ON public.pedidos USING btree (status);


--
-- Name: idx_pedidos_termometro; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_pedidos_termometro ON public.pedidos USING btree (termometro);


--
-- Name: idx_ranking_cadastro_documento_unico; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX idx_ranking_cadastro_documento_unico ON public.ranking_pontuacoes USING btree (participante_documento) WHERE ((tipo_acao = 'cadastro-ranking'::text) AND (participante_documento IS NOT NULL) AND (participante_documento <> ''::text));


--
-- Name: idx_ranking_cadastro_email_unico; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX idx_ranking_cadastro_email_unico ON public.ranking_pontuacoes USING btree (lower(participante_email)) WHERE ((tipo_acao = 'cadastro-ranking'::text) AND (participante_email IS NOT NULL) AND (participante_email <> ''::text));


--
-- Name: idx_ranking_pontuacoes_aprovado; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_ranking_pontuacoes_aprovado ON public.ranking_pontuacoes USING btree (aprovado);


--
-- Name: idx_ranking_pontuacoes_categoria; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_ranking_pontuacoes_categoria ON public.ranking_pontuacoes USING btree (categoria);


--
-- Name: idx_ranking_pontuacoes_created_at; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_ranking_pontuacoes_created_at ON public.ranking_pontuacoes USING btree (created_at DESC);


--
-- Name: idx_ranking_pontuacoes_criado_em; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_ranking_pontuacoes_criado_em ON public.ranking_pontuacoes USING btree (criado_em);


--
-- Name: idx_ranking_pontuacoes_external_reference; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_ranking_pontuacoes_external_reference ON public.ranking_pontuacoes USING btree (external_reference);


--
-- Name: idx_ranking_pontuacoes_external_reference_unico; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX idx_ranking_pontuacoes_external_reference_unico ON public.ranking_pontuacoes USING btree (external_reference) WHERE ((external_reference IS NOT NULL) AND (external_reference <> ''::text));


--
-- Name: idx_ranking_pontuacoes_participante_documento; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_ranking_pontuacoes_participante_documento ON public.ranking_pontuacoes USING btree (participante_documento);


--
-- Name: idx_ranking_pontuacoes_participante_email; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_ranking_pontuacoes_participante_email ON public.ranking_pontuacoes USING btree (participante_email);


--
-- Name: idx_ranking_pontuacoes_payment_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_ranking_pontuacoes_payment_id ON public.ranking_pontuacoes USING btree (payment_id);


--
-- Name: idx_ranking_pontuacoes_pontos; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_ranking_pontuacoes_pontos ON public.ranking_pontuacoes USING btree (pontos DESC);


--
-- Name: idx_ranking_pontuacoes_status; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_ranking_pontuacoes_status ON public.ranking_pontuacoes USING btree (status);


--
-- Name: idx_ranking_pontuacoes_tipo_acao; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_ranking_pontuacoes_tipo_acao ON public.ranking_pontuacoes USING btree (tipo_acao);


--
-- Name: idx_ranking_pontuacoes_usuario_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_ranking_pontuacoes_usuario_id ON public.ranking_pontuacoes USING btree (usuario_id);


--
-- Name: idx_usuarios_cidade; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_usuarios_cidade ON public.usuarios USING btree (cidade);


--
-- Name: idx_usuarios_cnpj; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_usuarios_cnpj ON public.usuarios USING btree (cnpj);


--
-- Name: idx_usuarios_cnpj_unico; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX idx_usuarios_cnpj_unico ON public.usuarios USING btree (cnpj) WHERE ((cnpj IS NOT NULL) AND (cnpj <> ''::text));


--
-- Name: idx_usuarios_cpf; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_usuarios_cpf ON public.usuarios USING btree (cpf);


--
-- Name: idx_usuarios_documento; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_usuarios_documento ON public.usuarios USING btree (documento);


--
-- Name: idx_usuarios_email; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_usuarios_email ON public.usuarios USING btree (email);


--
-- Name: idx_usuarios_origem; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_usuarios_origem ON public.usuarios USING btree (origem);


--
-- Name: idx_usuarios_perfil; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_usuarios_perfil ON public.usuarios USING btree (perfil);


--
-- Name: idx_usuarios_pontos; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_usuarios_pontos ON public.usuarios USING btree (pontos DESC);


--
-- Name: idx_usuarios_tipo_pessoa; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_usuarios_tipo_pessoa ON public.usuarios USING btree (tipo_pessoa);


--
-- Name: ingressos_codigo_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX ingressos_codigo_key ON public.ingressos USING btree (codigo);


--
-- Name: membros_clube_cpf_uidx; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX membros_clube_cpf_uidx ON public.membros_clube USING btree (cpf);


--
-- Name: membros_clube_cpf_unique; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX membros_clube_cpf_unique ON public.membros_clube USING btree (cpf);


--
-- Name: parceiros_empresas_cnpj_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX parceiros_empresas_cnpj_idx ON public.parceiros_empresas USING btree (cnpj);


--
-- Name: parceiros_empresas_created_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX parceiros_empresas_created_at_idx ON public.parceiros_empresas USING btree (created_at DESC);


--
-- Name: parceiros_empresas_email_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX parceiros_empresas_email_idx ON public.parceiros_empresas USING btree (email);


--
-- Name: parceiros_empresas_modalidade_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX parceiros_empresas_modalidade_idx ON public.parceiros_empresas USING btree (modalidade);


--
-- Name: parceiros_empresas_status_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX parceiros_empresas_status_idx ON public.parceiros_empresas USING btree (status);


--
-- Name: pedidos_created_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pedidos_created_at_idx ON public.pedidos USING btree (created_at DESC);


--
-- Name: pedidos_external_reference_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pedidos_external_reference_idx ON public.pedidos USING btree (external_reference);


--
-- Name: pedidos_external_reference_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX pedidos_external_reference_key ON public.pedidos USING btree (external_reference);


--
-- Name: pedidos_external_reference_unique; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX pedidos_external_reference_unique ON public.pedidos USING btree (external_reference);


--
-- Name: pedidos_mercado_pago_preference_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pedidos_mercado_pago_preference_id_idx ON public.pedidos USING btree (mercado_pago_preference_id);


--
-- Name: pedidos_status_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pedidos_status_idx ON public.pedidos USING btree (status);


--
-- Name: pessoas_email_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX pessoas_email_key ON public.pessoas USING btree (email);


--
-- Name: ranking_pontuacoes_categoria_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX ranking_pontuacoes_categoria_idx ON public.ranking_pontuacoes USING btree (categoria);


--
-- Name: ranking_pontuacoes_created_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX ranking_pontuacoes_created_at_idx ON public.ranking_pontuacoes USING btree (created_at DESC);


--
-- Name: ranking_pontuacoes_documento_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX ranking_pontuacoes_documento_idx ON public.ranking_pontuacoes USING btree (participante_documento);


--
-- Name: ranking_pontuacoes_external_reference_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX ranking_pontuacoes_external_reference_idx ON public.ranking_pontuacoes USING btree (external_reference);


--
-- Name: ranking_pontuacoes_origem_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX ranking_pontuacoes_origem_idx ON public.ranking_pontuacoes USING btree (origem);


--
-- Name: ranking_pontuacoes_status_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX ranking_pontuacoes_status_idx ON public.ranking_pontuacoes USING btree (status);


--
-- Name: ranking_pontuacoes_tipo_acao_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX ranking_pontuacoes_tipo_acao_idx ON public.ranking_pontuacoes USING btree (tipo_acao);


--
-- Name: ranking_pontuacoes_unica_automatica_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX ranking_pontuacoes_unica_automatica_idx ON public.ranking_pontuacoes USING btree (origem, tipo_acao, referencia_tabela, referencia_id) WHERE ((origem = 'automatico'::text) AND (referencia_tabela IS NOT NULL) AND (referencia_id IS NOT NULL));


--
-- Name: ranking_pontuacoes_usuario_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX ranking_pontuacoes_usuario_id_idx ON public.ranking_pontuacoes USING btree (usuario_id);


--
-- Name: users_email_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX users_email_key ON public.users USING btree (email);


--
-- Name: usuario_colecao_usuario_id_evento_id_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX usuario_colecao_usuario_id_evento_id_key ON public.usuario_colecao USING btree (usuario_id, evento_id);


--
-- Name: usuarios_auth_id_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX usuarios_auth_id_key ON public.usuarios USING btree (auth_id);


--
-- Name: usuarios_colecao_codigo_ingresso_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX usuarios_colecao_codigo_ingresso_key ON public.usuarios_colecao USING btree (codigo_ingresso);


--
-- Name: usuarios_cpf_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX usuarios_cpf_key ON public.usuarios USING btree (cpf);


--
-- Name: usuarios_email_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX usuarios_email_key ON public.usuarios USING btree (email);


--
-- Name: ix_realtime_subscription_entity; Type: INDEX; Schema: realtime; Owner: -
--

CREATE INDEX ix_realtime_subscription_entity ON realtime.subscription USING btree (entity);


--
-- Name: messages_replay_index; Type: INDEX; Schema: realtime; Owner: -
--

CREATE INDEX messages_replay_index ON ONLY realtime.messages USING btree (topic, inserted_at DESC, COALESCE(expires_at, 'infinity'::timestamp without time zone)) WHERE ((extension = 'broadcast'::text) AND (private = true));


--
-- Name: subscription_subscription_id_entity_filters_hash_key; Type: INDEX; Schema: realtime; Owner: -
--

CREATE UNIQUE INDEX subscription_subscription_id_entity_filters_hash_key ON realtime.subscription USING btree (subscription_id, entity, realtime.filters_hash(filters), action_filter, COALESCE(selected_columns, '{}'::text[]));


--
-- Name: bname; Type: INDEX; Schema: storage; Owner: -
--

CREATE UNIQUE INDEX bname ON storage.buckets USING btree (name);


--
-- Name: bucket_lifecycle_states_due_idx; Type: INDEX; Schema: storage; Owner: -
--

CREATE INDEX bucket_lifecycle_states_due_idx ON storage.bucket_lifecycle_states USING btree (next_run_at, bucket_id) WHERE (next_run_at IS NOT NULL);


--
-- Name: buckets_analytics_unique_name_idx; Type: INDEX; Schema: storage; Owner: -
--

CREATE UNIQUE INDEX buckets_analytics_unique_name_idx ON storage.buckets_analytics USING btree (name) WHERE (deleted_at IS NULL);


--
-- Name: idx_multipart_uploads_list; Type: INDEX; Schema: storage; Owner: -
--

CREATE INDEX idx_multipart_uploads_list ON storage.s3_multipart_uploads USING btree (bucket_id, key, created_at);


--
-- Name: idx_multipart_uploads_parts_upload_part; Type: INDEX; Schema: storage; Owner: -
--

CREATE INDEX idx_multipart_uploads_parts_upload_part ON storage.s3_multipart_uploads_parts USING btree (upload_id, part_number);


--
-- Name: idx_objects_bucket_id_name; Type: INDEX; Schema: storage; Owner: -
--

CREATE INDEX idx_objects_bucket_id_name ON storage.objects USING btree (bucket_id, name COLLATE "C");


--
-- Name: idx_objects_bucket_id_name_lower; Type: INDEX; Schema: storage; Owner: -
--

CREATE INDEX idx_objects_bucket_id_name_lower ON storage.objects USING btree (bucket_id, lower(name) COLLATE "C");


--
-- Name: idx_objects_current_version; Type: INDEX; Schema: storage; Owner: -
--

CREATE UNIQUE INDEX idx_objects_current_version ON storage.objects USING btree (bucket_id, name COLLATE "C") WHERE (archived_at IS NULL);


--
-- Name: idx_objects_delete_markers; Type: INDEX; Schema: storage; Owner: -
--

CREATE INDEX idx_objects_delete_markers ON storage.objects USING btree (bucket_id, name COLLATE "C") WHERE is_delete_marker;


--
-- Name: idx_objects_null_version; Type: INDEX; Schema: storage; Owner: -
--

CREATE UNIQUE INDEX idx_objects_null_version ON storage.objects USING btree (bucket_id, name COLLATE "C") WHERE (NOT is_versioned);


--
-- Name: lifecycle_abandoned_artifacts_attempted_at_idx; Type: INDEX; Schema: storage; Owner: -
--

CREATE INDEX lifecycle_abandoned_artifacts_attempted_at_idx ON storage.lifecycle_abandoned_artifacts USING btree (attempted_at);


--
-- Name: name_prefix_search; Type: INDEX; Schema: storage; Owner: -
--

CREATE INDEX name_prefix_search ON storage.objects USING btree (name text_pattern_ops);


--
-- Name: objects_archived_due_idx; Type: INDEX; Schema: storage; Owner: -
--

CREATE INDEX objects_archived_due_idx ON storage.objects USING btree (bucket_id, archived_at, name COLLATE "C") INCLUDE (id, version, is_delete_marker) WHERE (archived_at IS NOT NULL);


--
-- Name: objects_archived_order_uq; Type: INDEX; Schema: storage; Owner: -
--

CREATE UNIQUE INDEX objects_archived_order_uq ON storage.objects USING btree (bucket_id, name COLLATE "C", archived_at) WHERE (archived_at IS NOT NULL);


--
-- Name: objects_bucket_id_name_version_key; Type: INDEX; Schema: storage; Owner: -
--

CREATE UNIQUE INDEX objects_bucket_id_name_version_key ON storage.objects USING btree (bucket_id, name COLLATE "C", version) NULLS NOT DISTINCT;


--
-- Name: vector_indexes_name_bucket_id_idx; Type: INDEX; Schema: storage; Owner: -
--

CREATE UNIQUE INDEX vector_indexes_name_bucket_id_idx ON storage.vector_indexes USING btree (name, bucket_id);


--
-- Name: ranking_pontuacoes set_updated_at_ranking_pontuacoes; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER set_updated_at_ranking_pontuacoes BEFORE UPDATE ON public.ranking_pontuacoes FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();


--
-- Name: usuarios set_updated_at_usuarios; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER set_updated_at_usuarios BEFORE UPDATE ON public.usuarios FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();


--
-- Name: contador_paginas trg_atualizar_updated_at_contador_paginas; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER trg_atualizar_updated_at_contador_paginas BEFORE UPDATE ON public.contador_paginas FOR EACH ROW EXECUTE FUNCTION public.atualizar_updated_at_contador_paginas();


--
-- Name: ranking_contribuicoes_empresas trg_calcular_pontos_contribuicao_empresa; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER trg_calcular_pontos_contribuicao_empresa BEFORE INSERT OR UPDATE OF item_id, quantidade ON public.ranking_contribuicoes_empresas FOR EACH ROW EXECUTE FUNCTION public.calcular_pontos_contribuicao_empresa();


--
-- Name: pagamentos trg_pagamento_aprovado; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER trg_pagamento_aprovado AFTER UPDATE ON public.pagamentos FOR EACH ROW EXECUTE FUNCTION public.processa_pagamento_aprovado();


--
-- Name: ranking_contribuicoes_empresas trg_ranking_contribuicoes_empresas_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER trg_ranking_contribuicoes_empresas_updated_at BEFORE UPDATE ON public.ranking_contribuicoes_empresas FOR EACH ROW EXECUTE FUNCTION public.atualizar_updated_at();


--
-- Name: ranking_itens_pontuacao trg_ranking_itens_pontuacao_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER trg_ranking_itens_pontuacao_updated_at BEFORE UPDATE ON public.ranking_itens_pontuacao FOR EACH ROW EXECUTE FUNCTION public.atualizar_updated_at();


--
-- Name: parceiros_empresas trg_set_updated_at_parceiros_empresas; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER trg_set_updated_at_parceiros_empresas BEFORE UPDATE ON public.parceiros_empresas FOR EACH ROW EXECUTE FUNCTION public.set_updated_at_parceiros_empresas();


--
-- Name: ranking_pontuacoes trg_set_updated_at_ranking_pontuacoes; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER trg_set_updated_at_ranking_pontuacoes BEFORE UPDATE ON public.ranking_pontuacoes FOR EACH ROW EXECUTE FUNCTION public.set_updated_at_ranking_pontuacoes();


--
-- Name: parceiros_empresas trigger_atualizar_updated_at_parceiros_empresas; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER trigger_atualizar_updated_at_parceiros_empresas BEFORE UPDATE ON public.parceiros_empresas FOR EACH ROW EXECUTE FUNCTION public.atualizar_updated_at_parceiros_empresas();


--
-- Name: subscription tr_check_filters; Type: TRIGGER; Schema: realtime; Owner: -
--

CREATE TRIGGER tr_check_filters BEFORE INSERT OR UPDATE ON realtime.subscription FOR EACH ROW EXECUTE FUNCTION realtime.subscription_check_filters();


--
-- Name: buckets enforce_bucket_name_length_trigger; Type: TRIGGER; Schema: storage; Owner: -
--

CREATE TRIGGER enforce_bucket_name_length_trigger BEFORE INSERT OR UPDATE OF name ON storage.buckets FOR EACH ROW EXECUTE FUNCTION storage.enforce_bucket_name_length();


--
-- Name: buckets enforce_versioning_status_transition; Type: TRIGGER; Schema: storage; Owner: -
--

CREATE TRIGGER enforce_versioning_status_transition BEFORE UPDATE OF versioning_status ON storage.buckets FOR EACH ROW EXECUTE FUNCTION storage.enforce_versioning_status_transition();


--
-- Name: buckets protect_active_lifecycle_states; Type: TRIGGER; Schema: storage; Owner: -
--

CREATE TRIGGER protect_active_lifecycle_states BEFORE DELETE ON storage.buckets FOR EACH ROW EXECUTE FUNCTION storage.protect_active_lifecycle_states();


--
-- Name: buckets protect_bucket_control_insert; Type: TRIGGER; Schema: storage; Owner: -
--

CREATE TRIGGER protect_bucket_control_insert BEFORE INSERT ON storage.buckets FOR EACH ROW EXECUTE FUNCTION storage.protect_bucket_control_columns('service_role');


--
-- Name: buckets protect_bucket_control_update; Type: TRIGGER; Schema: storage; Owner: -
--

CREATE TRIGGER protect_bucket_control_update BEFORE UPDATE OF lifecycle_configuration, lifecycle_configuration_generation ON storage.buckets FOR EACH ROW EXECUTE FUNCTION storage.protect_bucket_control_columns();


--
-- Name: buckets protect_bucket_control_update_role; Type: TRIGGER; Schema: storage; Owner: -
--

CREATE TRIGGER protect_bucket_control_update_role AFTER UPDATE OF lifecycle_configuration, lifecycle_configuration_generation ON storage.buckets FOR EACH ROW EXECUTE FUNCTION storage.enforce_bucket_lifecycle_service_role('service_role');


--
-- Name: buckets protect_buckets_delete; Type: TRIGGER; Schema: storage; Owner: -
--

CREATE TRIGGER protect_buckets_delete BEFORE DELETE ON storage.buckets FOR EACH STATEMENT EXECUTE FUNCTION storage.protect_delete();


--
-- Name: objects protect_objects_delete; Type: TRIGGER; Schema: storage; Owner: -
--

CREATE TRIGGER protect_objects_delete BEFORE DELETE ON storage.objects FOR EACH STATEMENT EXECUTE FUNCTION storage.protect_delete();


--
-- Name: objects update_objects_updated_at; Type: TRIGGER; Schema: storage; Owner: -
--

CREATE TRIGGER update_objects_updated_at BEFORE UPDATE ON storage.objects FOR EACH ROW EXECUTE FUNCTION storage.update_updated_at_column();


--
-- Name: buckets wake_lifecycle_on_policy_write; Type: TRIGGER; Schema: storage; Owner: -
--

CREATE TRIGGER wake_lifecycle_on_policy_write AFTER INSERT OR UPDATE OF lifecycle_configuration_generation ON storage.buckets FOR EACH ROW EXECUTE FUNCTION storage.wake_lifecycle_state();


--
-- Name: buckets wake_lifecycle_on_versioning_enable; Type: TRIGGER; Schema: storage; Owner: -
--

CREATE TRIGGER wake_lifecycle_on_versioning_enable AFTER UPDATE OF versioning_status ON storage.buckets FOR EACH ROW WHEN ((new.lifecycle_configuration IS NOT NULL)) EXECUTE FUNCTION storage.wake_lifecycle_state();


--
-- Name: identities identities_user_id_fkey; Type: FK CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.identities
    ADD CONSTRAINT identities_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: mfa_amr_claims mfa_amr_claims_session_id_fkey; Type: FK CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.mfa_amr_claims
    ADD CONSTRAINT mfa_amr_claims_session_id_fkey FOREIGN KEY (session_id) REFERENCES auth.sessions(id) ON DELETE CASCADE;


--
-- Name: mfa_challenges mfa_challenges_auth_factor_id_fkey; Type: FK CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.mfa_challenges
    ADD CONSTRAINT mfa_challenges_auth_factor_id_fkey FOREIGN KEY (factor_id) REFERENCES auth.mfa_factors(id) ON DELETE CASCADE;


--
-- Name: mfa_factors mfa_factors_user_id_fkey; Type: FK CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.mfa_factors
    ADD CONSTRAINT mfa_factors_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: mfa_recovery_code_sets mfa_recovery_code_sets_mfa_factor_id_fkey; Type: FK CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.mfa_recovery_code_sets
    ADD CONSTRAINT mfa_recovery_code_sets_mfa_factor_id_fkey FOREIGN KEY (mfa_factor_id) REFERENCES auth.mfa_factors(id) ON DELETE CASCADE;


--
-- Name: mfa_recovery_code_sets mfa_recovery_code_sets_user_id_fkey; Type: FK CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.mfa_recovery_code_sets
    ADD CONSTRAINT mfa_recovery_code_sets_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: mfa_recovery_codes mfa_recovery_codes_mfa_recovery_code_set_id_fkey; Type: FK CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.mfa_recovery_codes
    ADD CONSTRAINT mfa_recovery_codes_mfa_recovery_code_set_id_fkey FOREIGN KEY (mfa_recovery_code_set_id) REFERENCES auth.mfa_recovery_code_sets(id) ON DELETE CASCADE;


--
-- Name: oauth_authorizations oauth_authorizations_client_id_fkey; Type: FK CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.oauth_authorizations
    ADD CONSTRAINT oauth_authorizations_client_id_fkey FOREIGN KEY (client_id) REFERENCES auth.oauth_clients(id) ON DELETE CASCADE;


--
-- Name: oauth_authorizations oauth_authorizations_user_id_fkey; Type: FK CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.oauth_authorizations
    ADD CONSTRAINT oauth_authorizations_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: oauth_consents oauth_consents_client_id_fkey; Type: FK CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.oauth_consents
    ADD CONSTRAINT oauth_consents_client_id_fkey FOREIGN KEY (client_id) REFERENCES auth.oauth_clients(id) ON DELETE CASCADE;


--
-- Name: oauth_consents oauth_consents_user_id_fkey; Type: FK CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.oauth_consents
    ADD CONSTRAINT oauth_consents_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: one_time_tokens one_time_tokens_user_id_fkey; Type: FK CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.one_time_tokens
    ADD CONSTRAINT one_time_tokens_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: refresh_tokens refresh_tokens_session_id_fkey; Type: FK CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.refresh_tokens
    ADD CONSTRAINT refresh_tokens_session_id_fkey FOREIGN KEY (session_id) REFERENCES auth.sessions(id) ON DELETE CASCADE;


--
-- Name: saml_providers saml_providers_sso_provider_id_fkey; Type: FK CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.saml_providers
    ADD CONSTRAINT saml_providers_sso_provider_id_fkey FOREIGN KEY (sso_provider_id) REFERENCES auth.sso_providers(id) ON DELETE CASCADE;


--
-- Name: saml_relay_states saml_relay_states_flow_state_id_fkey; Type: FK CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.saml_relay_states
    ADD CONSTRAINT saml_relay_states_flow_state_id_fkey FOREIGN KEY (flow_state_id) REFERENCES auth.flow_state(id) ON DELETE CASCADE;


--
-- Name: saml_relay_states saml_relay_states_sso_provider_id_fkey; Type: FK CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.saml_relay_states
    ADD CONSTRAINT saml_relay_states_sso_provider_id_fkey FOREIGN KEY (sso_provider_id) REFERENCES auth.sso_providers(id) ON DELETE CASCADE;


--
-- Name: scim_tokens scim_tokens_sso_provider_id_fkey; Type: FK CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.scim_tokens
    ADD CONSTRAINT scim_tokens_sso_provider_id_fkey FOREIGN KEY (sso_provider_id) REFERENCES auth.sso_providers(id) ON DELETE CASCADE;


--
-- Name: scim_users scim_users_sso_provider_id_fkey; Type: FK CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.scim_users
    ADD CONSTRAINT scim_users_sso_provider_id_fkey FOREIGN KEY (sso_provider_id) REFERENCES auth.sso_providers(id) ON DELETE CASCADE;


--
-- Name: scim_users scim_users_user_id_fkey; Type: FK CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.scim_users
    ADD CONSTRAINT scim_users_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE SET NULL;


--
-- Name: sessions sessions_oauth_client_id_fkey; Type: FK CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.sessions
    ADD CONSTRAINT sessions_oauth_client_id_fkey FOREIGN KEY (oauth_client_id) REFERENCES auth.oauth_clients(id) ON DELETE CASCADE;


--
-- Name: sessions sessions_user_id_fkey; Type: FK CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.sessions
    ADD CONSTRAINT sessions_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: sso_domains sso_domains_sso_provider_id_fkey; Type: FK CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.sso_domains
    ADD CONSTRAINT sso_domains_sso_provider_id_fkey FOREIGN KEY (sso_provider_id) REFERENCES auth.sso_providers(id) ON DELETE CASCADE;


--
-- Name: webauthn_challenges webauthn_challenges_user_id_fkey; Type: FK CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.webauthn_challenges
    ADD CONSTRAINT webauthn_challenges_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: webauthn_credentials webauthn_credentials_user_id_fkey; Type: FK CONSTRAINT; Schema: auth; Owner: -
--

ALTER TABLE ONLY auth.webauthn_credentials
    ADD CONSTRAINT webauthn_credentials_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: camisa_tamanhos camisa_tamanhos_camisa_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.camisa_tamanhos
    ADD CONSTRAINT camisa_tamanhos_camisa_id_fkey FOREIGN KEY (camisa_id) REFERENCES public.camisas(id) ON DELETE CASCADE;


--
-- Name: camisas camisas_evento_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.camisas
    ADD CONSTRAINT camisas_evento_id_fkey FOREIGN KEY (evento_id) REFERENCES public.eventos(id) ON DELETE SET NULL;


--
-- Name: clube_membros_pedidos clube_membros_pedidos_membro_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.clube_membros_pedidos
    ADD CONSTRAINT clube_membros_pedidos_membro_id_fkey FOREIGN KEY (membro_id) REFERENCES public.membros_clube(id);


--
-- Name: clube_membros clube_membros_pessoa_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.clube_membros
    ADD CONSTRAINT clube_membros_pessoa_id_fkey FOREIGN KEY (pessoa_id) REFERENCES public.pessoas(id) ON DELETE CASCADE;


--
-- Name: colecao_usuario colecao_usuario_evento_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.colecao_usuario
    ADD CONSTRAINT colecao_usuario_evento_id_fkey FOREIGN KEY (evento_id) REFERENCES public.eventos(id);


--
-- Name: colecao_usuario colecao_usuario_usuario_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.colecao_usuario
    ADD CONSTRAINT colecao_usuario_usuario_id_fkey FOREIGN KEY (usuario_id) REFERENCES public.usuarios(id);


--
-- Name: colecionador_ingressos colecionador_ingressos_pasta_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.colecionador_ingressos
    ADD CONSTRAINT colecionador_ingressos_pasta_id_fkey FOREIGN KEY (pasta_id) REFERENCES public.colecionador_pastas(id) ON DELETE CASCADE;


--
-- Name: compras_clube compras_clube_membro_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.compras_clube
    ADD CONSTRAINT compras_clube_membro_id_fkey FOREIGN KEY (membro_id) REFERENCES public.membros_clube(id) ON DELETE CASCADE;


--
-- Name: compras_ingressos compras_ingressos_lote_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.compras_ingressos
    ADD CONSTRAINT compras_ingressos_lote_id_fkey FOREIGN KEY (lote_id) REFERENCES public.lotes(id) ON DELETE RESTRICT;


--
-- Name: compras_ingressos compras_ingressos_usuario_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.compras_ingressos
    ADD CONSTRAINT compras_ingressos_usuario_id_fkey FOREIGN KEY (usuario_id) REFERENCES public.usuarios(id) ON DELETE CASCADE;


--
-- Name: contador_paginas_visitantes contador_paginas_visitantes_path_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.contador_paginas_visitantes
    ADD CONSTRAINT contador_paginas_visitantes_path_fkey FOREIGN KEY (path) REFERENCES public.contador_paginas(path) ON DELETE CASCADE;


--
-- Name: eventos eventos_organizador_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.eventos
    ADD CONSTRAINT eventos_organizador_id_fkey FOREIGN KEY (organizador_id) REFERENCES public.usuarios(id);


--
-- Name: ingressos ingressos_evento_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ingressos
    ADD CONSTRAINT ingressos_evento_id_fkey FOREIGN KEY (evento_id) REFERENCES public.eventos(id) ON DELETE CASCADE;


--
-- Name: ingressos ingressos_lote_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ingressos
    ADD CONSTRAINT ingressos_lote_id_fkey FOREIGN KEY (lote_id) REFERENCES public.lotes(id);


--
-- Name: ingressos ingressos_modelo_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ingressos
    ADD CONSTRAINT ingressos_modelo_id_fkey FOREIGN KEY (modelo_id) REFERENCES public.modelos_ingresso(id);


--
-- Name: lotes lotes_evento_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.lotes
    ADD CONSTRAINT lotes_evento_id_fkey FOREIGN KEY (evento_id) REFERENCES public.eventos(id) ON DELETE CASCADE;


--
-- Name: membros_clube membros_clube_plano_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.membros_clube
    ADD CONSTRAINT membros_clube_plano_id_fkey FOREIGN KEY (plano_id) REFERENCES public.planos_clube(id);


--
-- Name: membros_clube membros_clube_usuario_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.membros_clube
    ADD CONSTRAINT membros_clube_usuario_id_fkey FOREIGN KEY (usuario_id) REFERENCES public.usuarios(id) ON DELETE CASCADE;


--
-- Name: pagamentos pagamentos_ingresso_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pagamentos
    ADD CONSTRAINT pagamentos_ingresso_id_fkey FOREIGN KEY (ingresso_id) REFERENCES public.ingressos(id);


--
-- Name: pagamentos pagamentos_usuario_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pagamentos
    ADD CONSTRAINT pagamentos_usuario_id_fkey FOREIGN KEY (usuario_id) REFERENCES public.usuarios(id);


--
-- Name: pedido_itens_clube pedido_itens_clube_pedido_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pedido_itens_clube
    ADD CONSTRAINT pedido_itens_clube_pedido_id_fkey FOREIGN KEY (pedido_id) REFERENCES public.pedidos_clube(id) ON DELETE CASCADE;


--
-- Name: pedidos_camisa pedidos_camisa_camisa_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pedidos_camisa
    ADD CONSTRAINT pedidos_camisa_camisa_id_fkey FOREIGN KEY (camisa_id) REFERENCES public.camisas(id);


--
-- Name: pedidos_camisa pedidos_camisa_usuario_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pedidos_camisa
    ADD CONSTRAINT pedidos_camisa_usuario_id_fkey FOREIGN KEY (usuario_id) REFERENCES public.usuarios(id) ON DELETE CASCADE;


--
-- Name: pedidos_clube pedidos_clube_membro_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pedidos_clube
    ADD CONSTRAINT pedidos_clube_membro_id_fkey FOREIGN KEY (membro_id) REFERENCES public.membros_clube(id);


--
-- Name: pedidos_kit_alimentacao pedidos_kit_alimentacao_kit_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pedidos_kit_alimentacao
    ADD CONSTRAINT pedidos_kit_alimentacao_kit_id_fkey FOREIGN KEY (kit_id) REFERENCES public.kits_alimentacao(id);


--
-- Name: pedidos_kit_alimentacao pedidos_kit_alimentacao_usuario_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pedidos_kit_alimentacao
    ADD CONSTRAINT pedidos_kit_alimentacao_usuario_id_fkey FOREIGN KEY (usuario_id) REFERENCES public.usuarios(id) ON DELETE CASCADE;


--
-- Name: pedidos_livro pedidos_livro_livro_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pedidos_livro
    ADD CONSTRAINT pedidos_livro_livro_id_fkey FOREIGN KEY (livro_id) REFERENCES public.livros(id);


--
-- Name: pedidos_livro pedidos_livro_usuario_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pedidos_livro
    ADD CONSTRAINT pedidos_livro_usuario_id_fkey FOREIGN KEY (usuario_id) REFERENCES public.usuarios(id) ON DELETE CASCADE;


--
-- Name: ranking_contribuicoes_empresas ranking_contribuicoes_empresas_item_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ranking_contribuicoes_empresas
    ADD CONSTRAINT ranking_contribuicoes_empresas_item_id_fkey FOREIGN KEY (item_id) REFERENCES public.ranking_itens_pontuacao(id);


--
-- Name: ranking_pontuacoes ranking_pontuacoes_usuario_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ranking_pontuacoes
    ADD CONSTRAINT ranking_pontuacoes_usuario_id_fkey FOREIGN KEY (usuario_id) REFERENCES public.usuarios(id) ON DELETE SET NULL;


--
-- Name: usuarios_colecao usuarios_colecao_evento_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.usuarios_colecao
    ADD CONSTRAINT usuarios_colecao_evento_id_fkey FOREIGN KEY (evento_id) REFERENCES public.eventos(id);


--
-- Name: usuarios_colecao usuarios_colecao_ingresso_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.usuarios_colecao
    ADD CONSTRAINT usuarios_colecao_ingresso_id_fkey FOREIGN KEY (ingresso_id) REFERENCES public.ingressos(id);


--
-- Name: usuarios_colecao usuarios_colecao_usuario_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.usuarios_colecao
    ADD CONSTRAINT usuarios_colecao_usuario_id_fkey FOREIGN KEY (usuario_id) REFERENCES public.usuarios(id) ON DELETE CASCADE;


--
-- Name: vendas vendas_evento_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.vendas
    ADD CONSTRAINT vendas_evento_id_fkey FOREIGN KEY (evento_id) REFERENCES public.eventos(id) ON DELETE CASCADE;


--
-- Name: vendas vendas_vendedor_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.vendas
    ADD CONSTRAINT vendas_vendedor_id_fkey FOREIGN KEY (vendedor_id) REFERENCES public.usuarios(id);


--
-- Name: bucket_lifecycle_states bucket_lifecycle_states_bucket_id_fkey; Type: FK CONSTRAINT; Schema: storage; Owner: -
--

ALTER TABLE ONLY storage.bucket_lifecycle_states
    ADD CONSTRAINT bucket_lifecycle_states_bucket_id_fkey FOREIGN KEY (bucket_id) REFERENCES storage.buckets(id) ON DELETE CASCADE;


--
-- Name: objects objects_bucketId_fkey; Type: FK CONSTRAINT; Schema: storage; Owner: -
--

ALTER TABLE ONLY storage.objects
    ADD CONSTRAINT "objects_bucketId_fkey" FOREIGN KEY (bucket_id) REFERENCES storage.buckets(id);


--
-- Name: s3_multipart_uploads s3_multipart_uploads_bucket_id_fkey; Type: FK CONSTRAINT; Schema: storage; Owner: -
--

ALTER TABLE ONLY storage.s3_multipart_uploads
    ADD CONSTRAINT s3_multipart_uploads_bucket_id_fkey FOREIGN KEY (bucket_id) REFERENCES storage.buckets(id);


--
-- Name: s3_multipart_uploads_parts s3_multipart_uploads_parts_bucket_id_fkey; Type: FK CONSTRAINT; Schema: storage; Owner: -
--

ALTER TABLE ONLY storage.s3_multipart_uploads_parts
    ADD CONSTRAINT s3_multipart_uploads_parts_bucket_id_fkey FOREIGN KEY (bucket_id) REFERENCES storage.buckets(id);


--
-- Name: s3_multipart_uploads_parts s3_multipart_uploads_parts_upload_id_fkey; Type: FK CONSTRAINT; Schema: storage; Owner: -
--

ALTER TABLE ONLY storage.s3_multipart_uploads_parts
    ADD CONSTRAINT s3_multipart_uploads_parts_upload_id_fkey FOREIGN KEY (upload_id) REFERENCES storage.s3_multipart_uploads(id) ON DELETE CASCADE;


--
-- Name: vector_indexes vector_indexes_bucket_id_fkey; Type: FK CONSTRAINT; Schema: storage; Owner: -
--

ALTER TABLE ONLY storage.vector_indexes
    ADD CONSTRAINT vector_indexes_bucket_id_fkey FOREIGN KEY (bucket_id) REFERENCES storage.buckets_vectors(id);


--
-- Name: audit_log_entries; Type: ROW SECURITY; Schema: auth; Owner: -
--

ALTER TABLE auth.audit_log_entries ENABLE ROW LEVEL SECURITY;

--
-- Name: flow_state; Type: ROW SECURITY; Schema: auth; Owner: -
--

ALTER TABLE auth.flow_state ENABLE ROW LEVEL SECURITY;

--
-- Name: identities; Type: ROW SECURITY; Schema: auth; Owner: -
--

ALTER TABLE auth.identities ENABLE ROW LEVEL SECURITY;

--
-- Name: instances; Type: ROW SECURITY; Schema: auth; Owner: -
--

ALTER TABLE auth.instances ENABLE ROW LEVEL SECURITY;

--
-- Name: mfa_amr_claims; Type: ROW SECURITY; Schema: auth; Owner: -
--

ALTER TABLE auth.mfa_amr_claims ENABLE ROW LEVEL SECURITY;

--
-- Name: mfa_challenges; Type: ROW SECURITY; Schema: auth; Owner: -
--

ALTER TABLE auth.mfa_challenges ENABLE ROW LEVEL SECURITY;

--
-- Name: mfa_factors; Type: ROW SECURITY; Schema: auth; Owner: -
--

ALTER TABLE auth.mfa_factors ENABLE ROW LEVEL SECURITY;

--
-- Name: one_time_tokens; Type: ROW SECURITY; Schema: auth; Owner: -
--

ALTER TABLE auth.one_time_tokens ENABLE ROW LEVEL SECURITY;

--
-- Name: refresh_tokens; Type: ROW SECURITY; Schema: auth; Owner: -
--

ALTER TABLE auth.refresh_tokens ENABLE ROW LEVEL SECURITY;

--
-- Name: saml_providers; Type: ROW SECURITY; Schema: auth; Owner: -
--

ALTER TABLE auth.saml_providers ENABLE ROW LEVEL SECURITY;

--
-- Name: saml_relay_states; Type: ROW SECURITY; Schema: auth; Owner: -
--

ALTER TABLE auth.saml_relay_states ENABLE ROW LEVEL SECURITY;

--
-- Name: schema_migrations; Type: ROW SECURITY; Schema: auth; Owner: -
--

ALTER TABLE auth.schema_migrations ENABLE ROW LEVEL SECURITY;

--
-- Name: sessions; Type: ROW SECURITY; Schema: auth; Owner: -
--

ALTER TABLE auth.sessions ENABLE ROW LEVEL SECURITY;

--
-- Name: sso_domains; Type: ROW SECURITY; Schema: auth; Owner: -
--

ALTER TABLE auth.sso_domains ENABLE ROW LEVEL SECURITY;

--
-- Name: sso_providers; Type: ROW SECURITY; Schema: auth; Owner: -
--

ALTER TABLE auth.sso_providers ENABLE ROW LEVEL SECURITY;

--
-- Name: users; Type: ROW SECURITY; Schema: auth; Owner: -
--

ALTER TABLE auth.users ENABLE ROW LEVEL SECURITY;

--
-- Name: pedidos Allow public read; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Allow public read" ON public.pedidos FOR SELECT TO anon USING (true);


--
-- Name: parceiros_empresas Bloquear leitura publica de parceiros empresas; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Bloquear leitura publica de parceiros empresas" ON public.parceiros_empresas FOR SELECT TO anon, authenticated USING (false);


--
-- Name: contador_paginas Leitura publica contador paginas; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Leitura publica contador paginas" ON public.contador_paginas FOR SELECT TO anon, authenticated USING (true);


--
-- Name: parceiros_empresas Permitir atualizacao autenticada de parceiros; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Permitir atualizacao autenticada de parceiros" ON public.parceiros_empresas FOR UPDATE TO authenticated USING (true) WITH CHECK (true);


--
-- Name: parceiros_empresas Permitir cadastro publico de parceiros; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Permitir cadastro publico de parceiros" ON public.parceiros_empresas FOR INSERT TO anon, authenticated WITH CHECK (true);


--
-- Name: parceiros_empresas Permitir cadastro publico de parceiros empresas; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Permitir cadastro publico de parceiros empresas" ON public.parceiros_empresas FOR INSERT TO anon, authenticated WITH CHECK (true);


--
-- Name: parceiros_empresas Permitir exclusao autenticada de parceiros; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Permitir exclusao autenticada de parceiros" ON public.parceiros_empresas FOR DELETE TO authenticated USING (true);


--
-- Name: parceiros_empresas Permitir leitura autenticada de parceiros; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Permitir leitura autenticada de parceiros" ON public.parceiros_empresas FOR SELECT TO authenticated USING (true);


--
-- Name: backup_pedidos_antes_zerar_termometros_2026_12_07; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.backup_pedidos_antes_zerar_termometros_2026_12_07 ENABLE ROW LEVEL SECURITY;

--
-- Name: clube_compras_processadas; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.clube_compras_processadas ENABLE ROW LEVEL SECURITY;

--
-- Name: clube_membros_pedidos; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.clube_membros_pedidos ENABLE ROW LEVEL SECURITY;

--
-- Name: colecionador_ingressos; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.colecionador_ingressos ENABLE ROW LEVEL SECURITY;

--
-- Name: colecionador_pastas; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.colecionador_pastas ENABLE ROW LEVEL SECURITY;

--
-- Name: compras_clube; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.compras_clube ENABLE ROW LEVEL SECURITY;

--
-- Name: contador_paginas; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.contador_paginas ENABLE ROW LEVEL SECURITY;

--
-- Name: contador_paginas_visitantes; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.contador_paginas_visitantes ENABLE ROW LEVEL SECURITY;

--
-- Name: ingressos_estoque; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.ingressos_estoque ENABLE ROW LEVEL SECURITY;

--
-- Name: membros_clube; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.membros_clube ENABLE ROW LEVEL SECURITY;

--
-- Name: parceiros_empresas; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.parceiros_empresas ENABLE ROW LEVEL SECURITY;

--
-- Name: pedido_itens_clube; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.pedido_itens_clube ENABLE ROW LEVEL SECURITY;

--
-- Name: pedidos; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.pedidos ENABLE ROW LEVEL SECURITY;

--
-- Name: pedidos_clube; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.pedidos_clube ENABLE ROW LEVEL SECURITY;

--
-- Name: ranking_contribuicoes_empresas; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.ranking_contribuicoes_empresas ENABLE ROW LEVEL SECURITY;

--
-- Name: ranking_itens_pontuacao; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.ranking_itens_pontuacao ENABLE ROW LEVEL SECURITY;

--
-- Name: ranking_pontuacoes; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.ranking_pontuacoes ENABLE ROW LEVEL SECURITY;

--
-- Name: ranking_pontuacoes ranking_pontuacoes_insert_autenticado_pendente; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY ranking_pontuacoes_insert_autenticado_pendente ON public.ranking_pontuacoes FOR INSERT TO authenticated WITH CHECK (((status = 'pendente'::text) AND (aprovado = false)));


--
-- Name: ranking_pontuacoes ranking_pontuacoes_select_aprovadas_publico; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY ranking_pontuacoes_select_aprovadas_publico ON public.ranking_pontuacoes FOR SELECT USING (((status = 'aprovado'::text) AND (aprovado = true)));


--
-- Name: messages; Type: ROW SECURITY; Schema: realtime; Owner: -
--

ALTER TABLE realtime.messages ENABLE ROW LEVEL SECURITY;

--
-- Name: bucket_lifecycle_states; Type: ROW SECURITY; Schema: storage; Owner: -
--

ALTER TABLE storage.bucket_lifecycle_states ENABLE ROW LEVEL SECURITY;

--
-- Name: buckets; Type: ROW SECURITY; Schema: storage; Owner: -
--

ALTER TABLE storage.buckets ENABLE ROW LEVEL SECURITY;

--
-- Name: buckets_analytics; Type: ROW SECURITY; Schema: storage; Owner: -
--

ALTER TABLE storage.buckets_analytics ENABLE ROW LEVEL SECURITY;

--
-- Name: buckets_vectors; Type: ROW SECURITY; Schema: storage; Owner: -
--

ALTER TABLE storage.buckets_vectors ENABLE ROW LEVEL SECURITY;

--
-- Name: lifecycle_abandoned_artifacts; Type: ROW SECURITY; Schema: storage; Owner: -
--

ALTER TABLE storage.lifecycle_abandoned_artifacts ENABLE ROW LEVEL SECURITY;

--
-- Name: migrations; Type: ROW SECURITY; Schema: storage; Owner: -
--

ALTER TABLE storage.migrations ENABLE ROW LEVEL SECURITY;

--
-- Name: objects; Type: ROW SECURITY; Schema: storage; Owner: -
--

ALTER TABLE storage.objects ENABLE ROW LEVEL SECURITY;

--
-- Name: s3_multipart_uploads; Type: ROW SECURITY; Schema: storage; Owner: -
--

ALTER TABLE storage.s3_multipart_uploads ENABLE ROW LEVEL SECURITY;

--
-- Name: s3_multipart_uploads_parts; Type: ROW SECURITY; Schema: storage; Owner: -
--

ALTER TABLE storage.s3_multipart_uploads_parts ENABLE ROW LEVEL SECURITY;

--
-- Name: vector_indexes; Type: ROW SECURITY; Schema: storage; Owner: -
--

ALTER TABLE storage.vector_indexes ENABLE ROW LEVEL SECURITY;

--
-- Name: supabase_realtime; Type: PUBLICATION; Schema: -; Owner: -
--

CREATE PUBLICATION supabase_realtime WITH (publish = 'insert, update, delete, truncate');


--
-- Name: issue_graphql_placeholder; Type: EVENT TRIGGER; Schema: -; Owner: -
--

CREATE EVENT TRIGGER issue_graphql_placeholder ON sql_drop
         WHEN TAG IN ('DROP EXTENSION')
   EXECUTE FUNCTION extensions.set_graphql_placeholder();


--
-- Name: issue_pg_cron_access; Type: EVENT TRIGGER; Schema: -; Owner: -
--

CREATE EVENT TRIGGER issue_pg_cron_access ON ddl_command_end
         WHEN TAG IN ('CREATE EXTENSION')
   EXECUTE FUNCTION extensions.grant_pg_cron_access();


--
-- Name: issue_pg_graphql_access; Type: EVENT TRIGGER; Schema: -; Owner: -
--

CREATE EVENT TRIGGER issue_pg_graphql_access ON ddl_command_end
         WHEN TAG IN ('CREATE EXTENSION')
   EXECUTE FUNCTION extensions.grant_pg_graphql_access();


--
-- Name: issue_pg_net_access; Type: EVENT TRIGGER; Schema: -; Owner: -
--

CREATE EVENT TRIGGER issue_pg_net_access ON ddl_command_end
         WHEN TAG IN ('CREATE EXTENSION')
   EXECUTE FUNCTION extensions.grant_pg_net_access();


--
-- Name: pgrst_ddl_watch; Type: EVENT TRIGGER; Schema: -; Owner: -
--

CREATE EVENT TRIGGER pgrst_ddl_watch ON ddl_command_end
   EXECUTE FUNCTION extensions.pgrst_ddl_watch();


--
-- Name: pgrst_drop_watch; Type: EVENT TRIGGER; Schema: -; Owner: -
--

CREATE EVENT TRIGGER pgrst_drop_watch ON sql_drop
   EXECUTE FUNCTION extensions.pgrst_drop_watch();


--
-- PostgreSQL database dump complete
--

\unrestrict PuGuB06k5Sr5hTTTCcgXKb3KoTgugNf4gkg0uZeyOmBtSBRmpGvg1Tk0bZL6Tb3

