CREATE OR REPLACE FUNCTION contributions_by_month(iid uuid, "date" date default CURRENT_DATE)
  RETURNS TABLE (contributions_number bigint, total_amount numeric, created_month timestamp with time zone)
  LANGUAGE plpgsql AS
$$
BEGIN
  RETURN QUERY
  SELECT
    count(*) AS contributions_number,
    sum(amount) AS total_amount,
    date_trunc('month', contribution.created_at) AS created_month
  FROM contribution
  WHERE initiator_id = iid
  AND date_part('year', created_at) = date_part('year', "date")
  AND confirmed = true
  GROUP BY created_month;
END
$$;
