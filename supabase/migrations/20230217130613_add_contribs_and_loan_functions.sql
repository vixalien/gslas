
CREATE OR REPLACE FUNCTION public.get_loans(
  uid uuid DEFAULT NULL,
  group_id int DEFAULT NULL,
  state text DEFAULT 'all'
) RETURNS TABLE (num_loans int, total_amount numeric) AS $$
DECLARE
  sql_query text;
BEGIN
  sql_query := 'SELECT COUNT(*) as num_loans, COALESCE(SUM(amount), 0) as total_amount FROM loan WHERE true';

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
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION public.get_all_loans(
  uid uuid DEFAULT NULL,
  group_id int DEFAULT NULL
) RETURNS TABLE (state text, num_loans_all int, total_amount_all numeric) AS $$
BEGIN
  RETURN QUERY 
    SELECT 'all', num_loans, total_amount FROM get_loans(uid, group_id, 'all')
    UNION ALL
    SELECT 'outstanding', num_loans, total_amount FROM get_loans(uid, group_id, 'outstanding')
    UNION ALL
    SELECT 'approved', num_loans, total_amount FROM get_loans(uid, group_id, 'approved')
    UNION ALL
    SELECT 'paid', num_loans, total_amount FROM get_loans(uid, group_id, 'paid');
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION public.get_contributions(
  uid uuid DEFAULT NULL,
  group_id int DEFAULT NULL,
  state text DEFAULT 'all'
) RETURNS TABLE (num_contributions int, total_amount numeric) AS $$
DECLARE
  sql_query text;
BEGIN
  sql_query := 'SELECT COUNT(*) as num_contributions, COALESCE(SUM(amount), 0) as total_amount FROM contribution WHERE true';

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
$$ LANGUAGE plpgsql;


CREATE OR REPLACE FUNCTION public.get_all_contributions(
  uid uuid DEFAULT NULL,
  group_id int DEFAULT NULL
) RETURNS TABLE (state text, num_contributions_all int, total_amount_all numeric) AS $$
BEGIN
  RETURN QUERY 
    SELECT 'all', num_contributions, total_amount FROM get_contributions(uid, group_id, 'all')
    UNION ALL
    SELECT 'approved', num_contributions, total_amount FROM get_contributions(uid, group_id, 'approved');
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION public.average_contributions(
  uid uuid DEFAULT NULL,
  gid int DEFAULT NULL
) RETURNS TABLE (avg_contributions_per_month numeric, num_months int, avg_number numeric) AS $$
DECLARE
  total_amount numeric;
  total_months int;
  avg_contributions_per_month numeric;
  avg_number numeric;
BEGIN
  SELECT 
    SUM(c.amount) AS total_amount, 
    (EXTRACT(MONTH FROM AGE(NOW(), MIN(c.created_at))) + EXTRACT(YEAR FROM AGE(NOW(), MIN(c.created_at))) * 12 + 1) AS total_months,
    count(*)
  INTO 
    total_amount, 
    total_months,
    avg_number
  FROM 
    contribution c
    JOIN member m ON c.initiator_id = m.id
  WHERE 
    (uid IS NULL OR c.initiator_id = uid) AND 
    (gid IS NULL OR m.group_id = gid) AND
    confirmed = true;
    
  avg_contributions_per_month := total_amount / total_months;
  
  RETURN QUERY SELECT COALESCE(avg_contributions_per_month, 0), total_months, avg_number;
END;
$$ LANGUAGE plpgsql;

