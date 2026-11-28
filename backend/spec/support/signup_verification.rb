# Turns signup verification off for one example, as in an app where login is
# optional: `it '...', :no_signup_verification do`
RSpec.configure do |config|
  config.around(:each, :no_signup_verification) do |example|
    Rails.configuration.x.verify_signups = false
    example.run
  ensure
    Rails.configuration.x.verify_signups = true
  end
end
