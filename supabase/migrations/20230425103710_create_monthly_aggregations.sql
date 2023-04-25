set check_function_bodies = off;

CREATE OR REPLACE FUNCTION public.get_contributions_this_month(uid uuid DEFAULT NULL::uuid, group_id integer DEFAULT NULL::integer, state text DEFAULT 'all'::text)
 RETURNS TABLE(num_contributions integer, total_amount numeric)
 LANGUAGE plpgsql
AS $function$
DECLARE
  sql_query text;
BEGIN
  sql_query := 'SELECT COUNT(*) as num_contributions, COALESCE(SUM(amount), 0) as total_amount FROM contribution WHERE extract(month from created_at) = extract(month from current_date)';

  IF state = 'approved' THEN
    sql_query := sql_query || ' AND confirmed = true';
  END IF;

  IF uid IS NOT NULL THEN
    sql_query := sql_query || COALESCE(' AND (initiator_id = ''' || uid || ''')', '');
  END IF;

  IF group_id IS NOT NULL THEN
    sql_query := sql_query || COALESCE(' AND initiator_id IN (SELECT id FROM "member" WHERE group_id = ''' || group_id || ''')', '');
  END IF;

  EXECUTE sql_query INTO num_contributions, total_amount;

  RETURN NEXT;
END;
$function$
;

CREATE OR REPLACE FUNCTION public.get_loans_this_month(uid uuid DEFAULT NULL::uuid, group_id integer DEFAULT NULL::integer, state text DEFAULT 'all'::text)
 RETURNS TABLE(num_loans integer, total_amount numeric)
 LANGUAGE plpgsql
AS $function$
DECLARE
  sql_query text;
BEGIN
  sql_query := 'SELECT COUNT(*) as num_loans, COALESCE(SUM(amount), 0) as total_amount FROM loan WHERE extract(month from created_at) = extract(month from current_date)';

  IF state = 'approved' THEN
    sql_query := sql_query || ' AND confirmed = true';
  ELSIF state = 'outstanding' THEN
    sql_query := sql_query || ' AND confirmed = true AND paid = false';
  ELSIF state = 'paid' THEN
    sql_query := sql_query || ' AND confirmed = true AND paid = true';
  END IF;

  IF uid IS NOT NULL THEN
    sql_query := sql_query || COALESCE(' AND (initiator_id = ''' || uid || ''')', '');
  END IF;

  IF group_id IS NOT NULL THEN
    sql_query := sql_query || COALESCE(' AND initiator_id IN (SELECT id FROM "member" WHERE group_id = ''' || group_id || ''')', '');
  END IF;

  EXECUTE sql_query INTO num_loans, total_amount;

  RETURN NEXT;
END;
$function$
;

CREATE OR REPLACE FUNCTION public.get_all_contributions_this_month(uid uuid DEFAULT NULL::uuid, group_id integer DEFAULT NULL::integer)
 RETURNS TABLE(state text, num_contributions_all integer, total_amount_all numeric)
 LANGUAGE plpgsql
AS $function$
BEGIN
  RETURN QUERY 
    SELECT 'all', num_contributions, total_amount FROM get_contributions_this_month(uid, group_id, 'all')
  UNION ALL
    SELECT 'approved', num_contributions, total_amount FROM get_contributions_this_month(uid, group_id, 'approved');
END;
$function$
;

CREATE OR REPLACE FUNCTION public.get_all_loans_this_month(uid uuid DEFAULT NULL::uuid, group_id integer DEFAULT NULL::integer)
 RETURNS TABLE(state text, num_loans_all integer, total_amount_all numeric)
 LANGUAGE plpgsql
AS $function$
BEGIN
  RETURN QUERY 
    SELECT 'all', num_loans, total_amount FROM get_loans_this_month(uid, group_id, 'all')
    UNION ALL
    SELECT 'outstanding', num_loans, total_amount FROM get_loans_this_month(uid, group_id, 'outstanding')
    UNION ALL
    SELECT 'approved', num_loans, total_amount FROM get_loans_this_month(uid, group_id, 'approved')
    UNION ALL
    SELECT 'paid', num_loans, total_amount FROM get_loans_this_month(uid, group_id, 'paid');
END;
$function$
;



