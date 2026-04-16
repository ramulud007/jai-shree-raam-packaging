/*
  # Admin Setup Function

  Creates a stored function to promote a user to admin role.
  After creating a user through the Supabase Auth UI or API,
  call this function with the user's UUID to grant admin access.

  Also creates a function to auto-create admin_profiles entry
  when triggered manually.
*/

CREATE OR REPLACE FUNCTION create_admin_user(user_id uuid, admin_name text DEFAULT 'Admin')
RETURNS void AS $$
BEGIN
  INSERT INTO admin_profiles (id, full_name, role)
  VALUES (user_id, admin_name, 'admin')
  ON CONFLICT (id) DO UPDATE SET full_name = EXCLUDED.full_name, role = 'admin';
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
