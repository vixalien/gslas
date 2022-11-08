INSERT INTO "public"."group" (
    NAME,
    EMAIL,
    PHONE,
    PROVINCE,
    COUNTRY,
    DISTRICT,
    SECTOR,
    CELL,
    VILLAGE,
    CREATED_AT,
    UPDATED_AT
  )
VALUES (
    'Dukore Kigeme',
    'kigeme@gmail.com',
    '0788666655',
    'South',
    'Rwanda',
    'Nyamagabe',
    'Kitabi',
    'Mukungu',
    'Uwicurangiro',
    '2022-08-22 16:01:17.118745 +00',
    '2022-08-22 16:01:17.118745 +00'
  );

do $$
  declare
    uid uuid = gen_random_uuid();
    now timestamp = NOW();
    idata jsonb = '{"sub":"' || uid || '"}';

  begin
    insert into auth.users (
        id,
        instance_id,
        aud,
        role,
        email,
        raw_app_meta_data,
        raw_user_meta_data,
        is_super_admin,
        encrypted_password,
        created_at,
        updated_at,
        last_sign_in_at,
        email_confirmed_at,
        confirmation_token,
        recovery_token,
        email_change_token_new,
        email_change
      )
    values (
        uid,
        '00000000-0000-0000-0000-000000000000',
        'authenticated',
        'authenticated',
        'hey@vixalien.com',
        '{"provider":"email","providers":["email"]}',
        '{}',
        false,
        '$2a$10$T2JWugtZARawcot.Ik7tReGvmOOPpLDTRpiaCBlwXWZunanD3z4su',
        now,
        now,
        now,
        now,
        '',
        '',
        '',
        ''
      );
    insert into auth.identities (
        id,
        provider,
        user_id,
        identity_data,
        last_sign_in_at,
        created_at,
        updated_at
      )
    values (uid, 'email', uid, idata, now, now, now);
    INSERT INTO "public"."member" (
        id,
        NAMES,
        EMAIL,
        PHONE,
        IDCARD,
        GENDER,
        ACTIVE,
        GROUP_ID,
        LEADER
      )
    VALUES (
        uid,
        'Test Account',
        'hey@vixalien.com',
        '0788666655',
        '1999980000000000',
        'male',
        true,
        1,
        true
      );
end;
$$ language plpgsql;
