-- LearnNexus M5.5 Public Onboarding: Self-Serve Student Workspace Creation RPC
-- Idempotently adds public.create_student_workspace without altering M2/M6/M9 migrations.

create or replace function public.create_student_workspace(
  p_course_code text,
  p_course_name text,
  p_semester text default '2026/2027 Odd',
  p_team_name text default null,
  p_project_title text default null,
  p_project_summary text default null
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user_id uuid;
  v_display_name text;
  v_is_demo boolean;
  v_led_count integer;
  v_base_code text;
  v_final_code text;
  v_attempts integer := 0;
  v_course_name text;
  v_semester text;
  v_team_name text;
  v_project_title text;
  v_project_summary text;
  v_class_id uuid;
  v_team_id uuid;
  v_project_id uuid;
begin
  v_user_id := auth.uid();
  if v_user_id is null then
    raise exception 'Authentication required to create a custom space.'
      using errcode = '42501';
  end if;

  select p.display_name, p.is_demo
  into v_display_name, v_is_demo
  from public.profiles p
  where p.id = v_user_id;

  if not found then
    raise exception 'Student profile not found for this session.'
      using errcode = '42501';
  end if;

  if v_is_demo is true then
    raise exception 'Demo profiles use fixed seeded spaces. Create a personal account to create custom spaces.'
      using errcode = '42501';
  end if;

  v_display_name := coalesce(
    nullif(trim(replace(v_display_name, chr(8212), '-')), ''),
    'Student'
  );

  select count(*)::integer
  into v_led_count
  from public.team_members tm
  where tm.user_id = v_user_id
    and tm.role = 'team_lead';

  if v_led_count >= 5 then
    raise exception 'Workspace limit reached (maximum 5 custom spaces per account).'
      using errcode = '22023';
  end if;

  v_base_code := trim(
    both '-' from upper(
      regexp_replace(trim(coalesce(p_course_code, '')), '[^A-Za-z0-9-]+', '-', 'g')
    )
  );
  if char_length(v_base_code) < 2 or char_length(v_base_code) > 16 then
    raise exception 'Course code must be 2 to 16 letters, numbers, or hyphens.'
      using errcode = '22023';
  end if;

  v_course_name := trim(replace(coalesce(p_course_name, ''), chr(8212), '-'));
  if char_length(v_course_name) < 2 or char_length(v_course_name) > 80 then
    raise exception 'Course name must be between 2 and 80 characters.'
      using errcode = '22023';
  end if;

  v_semester := coalesce(
    nullif(trim(replace(coalesce(p_semester, ''), chr(8212), '-')), ''),
    '2026/2027 Odd'
  );
  if char_length(v_semester) < 2 or char_length(v_semester) > 32 then
    raise exception 'Semester must be between 2 and 32 characters.'
      using errcode = '22023';
  end if;

  v_team_name := trim(replace(coalesce(p_team_name, ''), chr(8212), '-'));
  if char_length(v_team_name) < 2 or char_length(v_team_name) > 60 then
    raise exception 'Team name must be between 2 and 60 characters.'
      using errcode = '22023';
  end if;

  v_project_title := trim(replace(coalesce(p_project_title, ''), chr(8212), '-'));
  if char_length(v_project_title) < 2 or char_length(v_project_title) > 100 then
    raise exception 'Project title must be between 2 and 100 characters.'
      using errcode = '22023';
  end if;

  v_project_summary := coalesce(
    nullif(trim(replace(coalesce(p_project_summary, ''), chr(8212), '-')), ''),
    'Collaborative team studio workspace created on LearnNexus.'
  );
  if char_length(v_project_summary) > 600 then
    raise exception 'Project summary must be 600 characters or fewer.'
      using errcode = '22023';
  end if;

  v_final_code := v_base_code;
  while exists (
    select 1
    from public.classes c
    where lower(c.code) = lower(v_final_code)
  ) loop
    v_attempts := v_attempts + 1;
    if v_attempts > 10 then
      raise exception 'Could not allocate a unique course code. Try a different course code.'
        using errcode = '23505';
    end if;
    v_final_code := left(v_base_code, 11) || '-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 4));
  end loop;

  insert into public.classes (code, name, semester)
  values (v_final_code, v_course_name, v_semester)
  returning id into v_class_id;

  insert into public.class_members (class_id, user_id, role)
  values (v_class_id, v_user_id, 'student');

  insert into public.teams (class_id, name)
  values (v_class_id, v_team_name)
  returning id into v_team_id;

  insert into public.team_members (team_id, user_id, role)
  values (v_team_id, v_user_id, 'team_lead');

  insert into public.projects (team_id, title, description, objectives)
  values (
    v_team_id,
    v_project_title,
    v_project_summary,
    jsonb_build_array(
      'Walk the 2D studio and review your project brief.',
      'Track sprint milestones at the center meeting table.',
      'Collect verified HTTPS links and sketch ideas on the whiteboard.'
    )
  )
  returning id into v_project_id;

  insert into public.workspace_layouts (team_id, layout_key, config_json)
  values (
    v_team_id,
    'campus_studio_v1',
    '{"tileSize": 16, "zoomDesktop": 3, "zoomMobile": 2}'::jsonb
  );

  insert into public.tasks (
    project_id,
    title,
    status,
    assignee_id,
    assignee_name,
    sort_order
  )
  values (
    v_project_id,
    'Review studio workstations and add your first sprint task',
    'todo',
    v_user_id,
    v_display_name,
    1
  );

  insert into public.whiteboard_notes (
    project_id,
    author_id,
    author_name,
    content,
    color
  )
  values (
    v_project_id,
    v_user_id,
    v_display_name,
    'Welcome to ' || v_team_name || '. Pin sprint ideas or sketch architecture here.',
    'sage'
  );

  insert into public.room_messages (
    team_id,
    user_id,
    display_name,
    body
  )
  values (
    v_team_id,
    v_user_id,
    v_display_name,
    'Studio created. Use this chat to coordinate with teammates.'
  );

  return jsonb_build_object(
    'space',
    jsonb_build_object(
      'id', v_class_id,
      'code', v_final_code,
      'name', v_course_name,
      'semester', v_semester,
      'teamId', v_team_id,
      'teamName', v_team_name
    ),
    'workspace',
    jsonb_build_object(
      'teamId', v_team_id,
      'teamName', v_team_name,
      'classId', v_class_id,
      'classCode', v_final_code,
      'className', v_course_name,
      'projectId', v_project_id
    )
  );
end;
$$;

revoke all on function public.create_student_workspace(text, text, text, text, text, text) from public, anon;
grant execute on function public.create_student_workspace(text, text, text, text, text, text) to authenticated;
