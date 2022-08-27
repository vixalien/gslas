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
INSERT INTO "public"."member" (
    NAMES,
    EMAIL,
    PHONE,
    IDCARD,
    GENDER,
    ACTIVE,
    GROUP_ID
  )
VALUES (
    'Test Member',
    'test@gmail.com',
    '0788666655',
    '1999980000000000',
    'male',
    true,
    1
  );
