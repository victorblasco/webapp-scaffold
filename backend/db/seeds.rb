# Verified admin so you can log in right after `make setup`.
# Change the password from Settings after the first login.
User.find_or_create_by!(email: "admin@example.com") do |user|
  user.name = "Admin"
  user.password = "password"
  user.is_admin = true
  user.verified_at = Time.current
end
